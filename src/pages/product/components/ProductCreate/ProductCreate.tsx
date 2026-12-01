import React, {useEffect, useState } from 'react';
import { RootState } from '@/redux/store';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Tab, Tabs, Tooltip, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useDispatch, useSelector } from 'react-redux';
import { AppIconButton, FormAutocompleteAsync,  FormInputImage,  FormInputNumber,  FormInputText, FormTextArea, IosSwitch } from '@/components';
import { useForm } from 'react-hook-form';
import CardForm from '../../../../components/Cards/CardForm'
import LoadMask from '@/components/LoadMask/LoadMask';
import { useFetchMarcaOptions, useFetchOptions, useFetchPublicoOptions, useFetchUnitOptions } from '@/hooks/useOption';
import { fetchProduct } from '../../services/product';
import { useNavigate, useParams } from 'react-router-dom';
import { PrivateRoutes } from '@/models';
import { openModal, clearProduct } from '@/redux/productSlice';
import Loading from '@/components/Loading';
import "./ProductCreate.css"
import { toast } from 'react-toastify';
import { ProductForm, RowErrors, VariantGroupErrors } from '../../models/product.domain.type';
import { useProductDetails, useProductVariantGroups } from '../../hooks/useProduct';
import { useSaveProduct } from '../../hooks/useSaveProduct';
import { getErrorMessage } from '@/utils/axiosClient';
import { useModuloMapa } from "@/modules/modulo/hooks/useModuloMapa";
import { MODULE_FEATURE } from "@/modules/modulo/helper/moduleGates";
import { buildPresentacionesPayload, validatePresentaciones, } from '../../schema/presentationRules';
import { validateVariantGroups } from '../../schema/variantRules';
import { PresentationsTab } from '../PresentationsTab/PresentationsTab';
import { ProductPricesTab } from '../ProductPricesTab/ProductPricesTab';
import { VariantsTab } from '../VariantsTab';

const CreateProduct: React.FC = () => {

  const [subtitulo, setSubtitulo] = useState<string>("");
  const [activeTab, setActiveTab] = useState<number>(0);
  const [initialStockDialogOpen, setInitialStockDialogOpen] = useState(false);
  const [createdProductId, setCreatedProductId] = useState<string | number | null>(null);
  const [createdProductData, setCreatedProductData] = useState<any>(null);
  const navigate = useNavigate();

  const {id} = useParams<{id: string}>(); //Se captura el id de un producto
  const dispatch = useDispatch();
  const { currentProduct } = useSelector((state: RootState) => state.product);

  const { control, handleSubmit, reset, setValue, watch} = useForm<ProductForm>({
    defaultValues: { name: '', hasExpiration: false, hasVariants: false, variantes: [] },
  });


  const { isModuleActive } = useModuloMapa();
  const tallasModuleActive = isModuleActive(MODULE_FEATURE.TALLAS);
  const coloresModuleActive = isModuleActive(MODULE_FEATURE.COLORES);
  const variantsModuleEnabled = tallasModuleActive || coloresModuleActive;

  const publicoModuleActive = isModuleActive(MODULE_FEATURE.PUBLICOS);

  const hasExpiration = watch('hasExpiration');
  const hasVariants = watch('hasVariants');


  const {data: options, isLoading, isError} = useFetchOptions();
  const {data: marcaOptions, isLoading: isMarcaLoading, isError: isMarcaError} = useFetchMarcaOptions();

  const {data: unitOptions} =   useFetchUnitOptions();

  const { data: publicoOptions } = useFetchPublicoOptions(publicoModuleActive);

  const {
    rows, addEmptyRow, updateRow, deleteRow, updateRowPrecios, hydrateRows, clearRows
  } = useProductDetails();

  const {
    groups: variantGroups,
    flatRows: variantFlatRows,
    addGroup,
    updateGroup,
    setGroupTallas,
    removeGroup,
    hydrateGroups,
    clearGroups,
  } = useProductVariantGroups();

  const { saveProduct, isSaving } = useSaveProduct();
  

  const [rowErrors, setRowErrors] = useState<Record<string, RowErrors>>({});
  const [variantGroupErrors, setVariantGroupErrors] = useState<Record<string, VariantGroupErrors>>({});

  useEffect(() => {
    if (!id) {
      dispatch(clearProduct());

      reset({
        name: '',
        //price: 0,
        description: '',
        idCategory: undefined,
        idBrand: undefined,
        idPresentation: undefined,
        idPublico: null,
        hasExpiration: false,
        hasVariants: false,
        variantes: [],
      } as Partial<ProductForm>);

      clearRows();
      clearGroups();
      setRowErrors({});
      setVariantGroupErrors({});
      setActiveTab(0);
      setSubtitulo("Nuevo");
      return;
    }

    const fetchProductData = async () => {
      try {
        const [err, responseData] = await fetchProduct(id);

        if (!err && responseData) {
          dispatch(openModal(responseData));
        }
      } catch (error: unknown) {
        console.log(error);
      }
    };

    fetchProductData();
  }, [id, dispatch, reset, clearRows, clearGroups]);

  useEffect(() => {
    if (currentProduct && id) {
      reset({
        ...currentProduct,
        hasVariants: !!currentProduct.hasVariants,
        idPublico: currentProduct.idPublico ?? null,
      } as ProductForm);
      setSubtitulo("Editar");
      hydrateRows(currentProduct.presentacions || []);
      hydrateGroups(currentProduct.variantes || []);
    }
  }, [currentProduct, id, reset, hydrateRows, hydrateGroups]);

  useEffect(() => {
    if (!hasVariants && activeTab === 1) {
      setActiveTab(0);
    }
    if (!hasVariants) {
      clearGroups();
      setVariantGroupErrors({});
    }
  }, [hasVariants, activeTab, clearGroups]);

  const tabOrder = hasVariants ? [0, 1, 2, 3] : [0, 2, 3];
  const currentTabIndex = tabOrder.indexOf(activeTab);
  const isLastTab = currentTabIndex === tabOrder.length - 1;

  const goToNextTab = () => {
    if (currentTabIndex >= 0 && currentTabIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentTabIndex + 1]);
    }
  };

  const onSubmit = async (data: ProductForm) => {
    setRowErrors({});
    setVariantGroupErrors({});

    const result = validatePresentaciones(rows);

    if (!result.ok) {
      setRowErrors(result.errors);
      setActiveTab(2);
      toast.error(result.message);
      return;
    }

    const variantResult = validateVariantGroups(variantGroups, !!data.hasVariants);
    if (!variantResult.ok) {
      setVariantGroupErrors(variantResult.errors);
      setActiveTab(1);
      toast.error(variantResult.message);
      return;
    }

    const presentacions = buildPresentacionesPayload(rows);
    const variantes = data.hasVariants ? variantFlatRows : [];

    const newProduct: ProductForm = {
      ...data,
      idPresentation: presentacions[0].idPresentation,
      presentacions,
      variantes,
    };

    try {
      const result = await saveProduct({ form: newProduct, product: currentProduct });

      if (result.outcome === 'updated') {
        toast.success("Producto actualizado exitosamente");
        navigate(`/private/${PrivateRoutes.PRODUCT}`, { replace: true });
        return;
      }

      toast.success("Producto creado exitosamente");
      const createdId =
        result.createdProduct?.codigoprod ?? result.createdProduct?.productCode;

      if (createdId) {
        setCreatedProductId(createdId);
        setCreatedProductData(result.createdProduct ?? null);
        setInitialStockDialogOpen(true);
      } else {
        navigate(`/private/${PrivateRoutes.PRODUCT}`, { replace: true });
      }
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  };

  if (isLoading){
    return <p>Cargando opciones ....</p>
  }
  if(isError){
    return <p>Error al cargar las opciones, {isError}</p>
  }

  if (isMarcaLoading){
    return <p>Cargando opciones ....</p>
  }
  if(isMarcaError){
    return <p>Error al cargar las opciones</p>
  }

  const handleGoToInitialStock = () => {
    if (!createdProductId) return;
    setInitialStockDialogOpen(false);
    navigate(`/private/product/${createdProductId}/ingreso-inicial`, {
      replace: true,
      state: { createdProduct: createdProductData },
    });
  };

  const handleSkipInitialStock = () => {
    setInitialStockDialogOpen(false);
    navigate(`/private/${PrivateRoutes.PRODUCT}`, { replace: true });
  };

  return (    
    <div >
      {isSaving && (
        <Loading loading/>
      )}

      <CardForm
        titulo='Producto'
        subtitulo={subtitulo}
        leadingAction={
          <Tooltip title="Volver al listado">
            <AppIconButton
              color="primary"
              onClick={() => navigate(`/private/${PrivateRoutes.PRODUCT}`)}
            >
              <ArrowBackIcon />
            </AppIconButton>
          </Tooltip>
        }
      >
        <LoadMask
        />

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          autoComplete="off"
        >
          <Tabs
            value={activeTab}
            onChange={(_e, value: number) => setActiveTab(value)}
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            sx={{ mb: 2 }}
          >
            <Tab label="Información general" />
            <Tab label="Variantes" disabled={!hasVariants} />
            <Tab label="Presentaciones ventas" />
            <Tab label="Precios" />
            
          </Tabs>

          {/* ── Tab: Información general ── */}
          {activeTab === 0 && (
            <div>
              <div className="container_image">
                {/* Columna izquierda */}
                <div className="left">
                  <div className="section">
                    <FormInputText
                      name="name"
                      control={control}
                      label="Nombre producto"
                      rules={{ required: 'Producto es un campo requerido' }}
                    />
                  </div>

                  <div className="row">
                    <FormAutocompleteAsync
                      name="idCategory"
                      control={control}
                      label="Categoria"
                      rules={{ required: 'Categoria es un campo requerido' }}
                      options={options || []}
                      isLoading={isLoading}
                      getOptionLabel={(o: any) => o.label}
                      getOptionValue={(o: any) => o.value}
                    />

                    <FormAutocompleteAsync
                      name="idUnit"
                      control={control}
                      label="Unidad de medida"
                      rules={{ required: 'Unidad de medida es un campo requerido' }}
                      options={unitOptions || []}
                      getOptionLabel={(o: any) => o.label}
                      getOptionValue={(o: any) => o.value}
                    />

                    <FormAutocompleteAsync
                      name="idBrand"
                      control={control}
                      label="Marca"
                      rules={{ required: 'Marca es un campo requerido' }}
                      options={marcaOptions || []}
                      isLoading={isMarcaLoading}
                      getOptionLabel={(o: any) => o.label}
                      getOptionValue={(o: any) => o.value}
                    />

                    { publicoModuleActive   && (
                      <FormAutocompleteAsync
                        name="idPublico"
                        control={control}
                        label="Público objetivo"
                        options={publicoOptions || []}
                        disabled={!hasVariants}
                        getOptionLabel={(o: any) => o.label}
                        getOptionValue={(o: any) => o.value}
                      />
                      )
                    }

                    <FormInputNumber
                      name="stockMinimum"
                      label="Stock Minimo"
                      control={control}
                      rules={{ required: 'stock minimo es un campo requerido' }}
                    />
                    
                  </div>
                </div>

                {/* Imagen a la derecha */}
                <div className="image">
                  <FormInputImage
                    name="image"
                    label="imagen del producto"
                    control={control}
                  />
                </div>
              </div>

                <div className="container_selector"></div>

                <div className='section' >
                      <IosSwitch
                        name="hasExpiration"
                        size="small"
                        checked={!!hasExpiration}
                        onChange={(value) => setValue('hasExpiration', value)}
                        color="var(--color-primary)"
                        label="Controla vencimiento (requiere fecha de vencimiento en cada compra)"
                      />
                </div>

                <div className='section' >
                      <IosSwitch
                        name="hasVariants"
                        size="small"
                        checked={!!hasVariants}
                        disabled={!variantsModuleEnabled && !hasVariants}
                        onChange={(value) => {
                          if (value && !variantsModuleEnabled) return;
                          setValue('hasVariants', value);
                          if (!value) {
                            setValue('idPublico', null);
                            clearGroups();
                            setVariantGroupErrors({});
                          }
                        }}
                        color="var(--color-primary)"
                        label="Tiene variantes (habilita la pestaña de variantes)"
                      />
                      {!variantsModuleEnabled && (
                        <Typography variant="caption" color="warning.main" sx={{ display: 'block', mt: 0.5 }}>
                          Los módulos de tallas y colores están inactivos. Actívalos para gestionar variantes.
                        </Typography>
                      )}
                </div>
              

              <div className="container_selector"></div>

              {/*Descripcion */}

              <div className='section'>
                <FormTextArea
                  name="description"
                  control={control}
                  label="Descripción"
                  rules={{required: 'Descripción es un campo requerido',
                    maxLength: {
                      value: 500,
                      message: "Máximo 500 caracteres",
                    },
                  }}
                  rows={2}
                  placeholder="Escribe algo aquí..."
                />
              </div>
            </div>
          )}

          {/* ── Tab: Variantes ── */}
          {activeTab === 1 && hasVariants && (
            <VariantsTab
              groups={variantGroups}
              groupErrors={variantGroupErrors}
              addGroup={addGroup}
              updateGroup={updateGroup}
              setGroupTallas={setGroupTallas}
              removeGroup={removeGroup}
            />
          )}

          {/* ── Tab: Presentaciones ── */}
          {activeTab === 2 && (
            <PresentationsTab
              rows={rows}
              rowErrors={rowErrors}
              addEmptyRow={addEmptyRow}
              updateRow={updateRow}
              deleteRow={deleteRow}
            />
          )}

          {/* ── Tab: Precios ── */}
          {activeTab === 3 && (
            <ProductPricesTab
              rows={rows}
              updateRowPrecios={updateRowPrecios}
            />
          )}

          

          {/**Botones */}

          <div className='container_button_left'>
            {isLastTab ? (
              <Button
                key="save"
                variant="contained"
                type="submit"
                sx={{ mt: 2 }}
              >
                Guardar
              </Button>
            ) : (
              <Button
                key="next"
                variant="contained"
                type="button"
                sx={{ mt: 2 }}
                onClick={(e) => {
                  e.preventDefault();
                  goToNextTab();
                }}
              >
                Siguiente
              </Button>
            )}
            <Button
              variant="contained"
              type="button"
              sx={{ mt: 2 }}
              color='error'
              onClick={() => navigate('/private/product')}
            >
              Cancelar
            </Button>
          </div>
        </Box>
      </CardForm>

      <Dialog
        open={initialStockDialogOpen}
        onClose={handleSkipInitialStock}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Ingesar Stock Inicial</DialogTitle>
        <DialogContent>
          <DialogContentText>
            El producto se creó correctamente. ¿Desea ingresar stock inicial?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSkipInitialStock} color="inherit">
            No
          </Button>
          <Button onClick={handleGoToInitialStock} variant="contained" autoFocus>
            Sí, ingresar stock
          </Button>
        </DialogActions>
      </Dialog>
    </div>  
  );
};

export default CreateProduct;
