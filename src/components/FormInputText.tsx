// src/form-component/FormInputText.tsx
import { Controller, Control, FieldValues, Path } from "react-hook-form";
import TextField from "@mui/material/TextField";
import {Box, FormHelperText, IconButton, InputAdornment, Typography } from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { useState } from "react";

import Select from "react-select";


import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import dayjs from "dayjs";
import 'dayjs/locale/es';
dayjs.locale('es');

import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Dayjs } from 'dayjs';


interface FormInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  rules?: any;
  externalOnChange?: (value: string) => void;
  disabled?: boolean;
  type?: string;
  max?: number;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  labelOutside?: boolean;
}

export const FormInputText = <T extends FieldValues>({
  name,
  control,
  label,
  rules,
  externalOnChange,
  disabled,
  type = "text",
  max,
  onKeyDown,
  labelOutside = false,
}: FormInputProps<T>) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        ...rules,
        maxLength: max
          ? {
              value: max,
              message: `Máximo ${max} caracteres`,
            }
          : undefined,
      }}
      render={({ field, fieldState: { error } }) => (
        <Box>
          {/* Label externo */}
          {labelOutside && (
            <Typography
              component="label"
              sx={{
                display: "block",
                mb: 0.5,
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "var(--text-primary)",
              }}
            >
              {label}
            </Typography>
          )}

          <TextField
            type={
              isPassword
                ? showPassword
                  ? "text"
                  : "password"
                : type
            }
            helperText={error?.message}
            size="small"
            error={!!error}
            value={field.value ?? ""}
            onChange={(e) => {
              field.onChange(e.target.value);
              externalOnChange?.(e.target.value);
            }}
            onKeyDown={onKeyDown}
            fullWidth
            label={!labelOutside ? label : undefined}
            disabled={disabled}
            inputProps={{
              maxLength: max,
            }}
            InputProps={{
              endAdornment: isPassword ? (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? (
                      <VisibilityOff />
                    ) : (
                      <Visibility />
                    )}
                  </IconButton>
                </InputAdornment>
              ) : undefined,
            }}
          />
        </Box>
      )}
    />
  );
};

{/* Text Area */}
interface TextAreaProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  rules?: any;
  externalOnChange?: (value: string) => void;
  rows?: number;
  placeholder?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

export const FormTextArea = <T extends FieldValues>({
  name,
  control,
  label,
  rules,
  externalOnChange,
  rows = 4,
  placeholder,
  fullWidth = true,
  disabled,
}: TextAreaProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          value={field.value ?? ""}
          label={label}
          variant="outlined"
          multiline
          rows={rows}
          placeholder={placeholder}
          fullWidth={fullWidth}
          disabled={disabled}
          error={!!error}
          helperText={error?.message} // 👈 SOLO RHF
          onChange={(e) => {
            field.onChange(e.target.value);
            externalOnChange?.(e.target.value);
          }}
        />
      )}
    />
  );
};

{/**Selectores */}





export interface FormAutocompleteAsyncProps<T extends FieldValues, TOption> {
  name: Path<T>;
  control: Control<T>;
  label: string;

  options: TOption[];
  isLoading?: boolean;
  rules?: any;
  disabled?: boolean;

  getOptionLabel: (option: TOption) => string;
  getOptionValue: (option: TOption) => string | number;

  onInputChange?: (value: string) => void;
  onChangeExternal?: (value: TOption | null) => void;
}

export const FormAutocompleteAsync = <
  T extends FieldValues,
  TOption extends Record<string, any>
>({
  name,
  control,
  label,
  options,            // ✅ AQUÍ FALTABA
  isLoading,
  rules,
  disabled,
  getOptionLabel,
  getOptionValue,
  onInputChange,
  onChangeExternal,
}: FormAutocompleteAsyncProps<T, TOption>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        return (
          <div>
            <label style={{ fontSize: 12, color: "#666" }}>
              {label}
            </label>

            <Select<TOption, false>
              styles={customStyles}
              isLoading={isLoading}
              isClearable
              isDisabled={disabled}
              options={options}
              menuPortalTarget={document.body}
              menuPosition="fixed"

              value={
                options.find(opt => opt.value === field.value) ?? null
              }

              onInputChange={(value) => {
                onInputChange?.(value);
                return value;
              }}

              onChange={(value) => {
                field.onChange(value?.value);
                onChangeExternal?.(value);
              }}

              getOptionLabel={getOptionLabel}
              getOptionValue={(option) => String(getOptionValue(option))}
            />

            {error && (
              <FormHelperText error sx={{ ml: 1.75, mt: 0.5 }}>
                {error.message}
              </FormHelperText>
            )}
          </div>
        );
      }}
    />
  );
};

//Form date

interface DateProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  control: Control<T>;
  rules?: any;
  disabled?: boolean;
  defaultValue?: Dayjs;
  minDate?: Dayjs;
  maxDate?: Dayjs;
}

export const FormDate = <T extends FieldValues>({
  label,
  name,
  control,
  rules,
  disabled,
  defaultValue,
  minDate,
  maxDate,
}: DateProps<T>) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es">
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue as any}
        rules={rules}
        render={({ field, fieldState: { error } }) => (
          <>
            <DatePicker
              value={field.value ?? null}
              onChange={(date) => field.onChange(date)}
              label={label}
              disabled={disabled}
              minDate={minDate}
              maxDate={maxDate}
            />

            {error && (
              <FormHelperText sx={{ color: "red" }}>
                {error.message}
              </FormHelperText>
            )}
          </>
        )}
      />
    </LocalizationProvider>
  );
};
{/** Input number */}

interface FormNumberProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  rules?: any;
  disabled?: boolean;
  startAdornment?: React.ReactNode;
  maxDecimals?: number;
}

export const FormInputNumber = <T extends FieldValues>({
  name,
  control,
  label,
  rules,
  disabled,
  startAdornment,
  maxDecimals,
}: FormNumberProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          type="number"
          value={field.value ?? ""}
          helperText={error?.message}
          size="small"
          error={!!error}
          fullWidth
          label={label}
          disabled={disabled}
          onChange={(e) => {
            let value = e.target.value;
            if (value === "") {
              field.onChange("");
              return;
            }

            if (maxDecimals !== undefined && value.includes(".")) {
              const [intPart, decPart] = value.split(".");
              if (decPart !== undefined && decPart.length > maxDecimals) {
                value = `${intPart}.${decPart.slice(0, maxDecimals)}`;
                e.target.value = value;
              }
            }

            const next = value === "" ? "" : Number(value);
            // Si el valor numérico no cambia (ej. 550.50 -> 550.5) forzamos el display truncado
            if (maxDecimals !== undefined) {
              e.target.value = value;
            }
            field.onChange(next);
          }}
          inputProps={maxDecimals !== undefined ? { step: "0.01", min: 0 } : undefined}
          InputProps={
            startAdornment
              ? { startAdornment: <InputAdornment position="start">{startAdornment}</InputAdornment> }
              : undefined
          }
        />
      )}
    />
  );
};

{/** Labeled inline number (bordered style) */}
interface FormLabeledNumberProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  rules?: any;
  disabled?: boolean;
  allowEmpty?: boolean;
  emptyValue?: number | undefined;
  defaultValue?: number;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

export const FormLabeledNumber = <T extends FieldValues>({
  name,
  control,
  label,
  rules,
  disabled,
  allowEmpty = false,
  emptyValue,
  defaultValue = 0,
  inputProps,
}: FormLabeledNumberProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        const value =
          field.value === undefined || field.value === null || field.value === ""
            ? (allowEmpty ? "" : defaultValue)
            : field.value;

        return (
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                border: error ? "1px solid #d32f2f" : "1px solid #ccc",
                borderRadius: 2,
                overflow: "hidden",
                width: "fit-content",
                height: 38,
                opacity: disabled ? 0.6 : 1,
              }}
            >
              <Box sx={{ px: 1.5, fontSize: 13, color: "#666" }}>{label}</Box>
              <Box
                sx={{
                  width: "1px",
                  alignSelf: "stretch",
                  bgcolor: "divider",
                }}
              />
              <TextField
                type="number"
                variant="standard"
                value={value}
                disabled={disabled}
                onChange={(e) => {
                  const raw = e.target.value;
                  if (raw === "") {
                    field.onChange(allowEmpty ? emptyValue : defaultValue);
                    return;
                  }
                  const num = Number(raw);
                  field.onChange(Number.isNaN(num) ? (allowEmpty ? emptyValue : defaultValue) : num);
                }}
                InputProps={{ disableUnderline: true }}
                inputProps={inputProps}
                sx={{
                  width: 65,
                  "& input": {
                    textAlign: "center",
                    fontSize: 14,
                    padding: "8px 4px",
                  },
                }}
              />
            </Box>
            {error && (
              <FormHelperText sx={{ color: "red", ml: 0.5 }}>
                {error.message}
              </FormHelperText>
            )}
          </Box>
        );
      }}
    />
  );
};


{/** Image */}

interface FormImageProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
}

export const FormInputImage = <T extends FieldValues>({
  name,
  control,
}: FormImageProps<T>) => {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {

        // 👉 Determinar qué mostrar
        const currentPreview =
          preview ||
          (typeof field.value === "string" ? field.value : null);

        return (
          <Box>
            <IconButton component="label" sx={{ width: 100, height: 100 }}>
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  field.onChange(file);

                  const url = URL.createObjectURL(file);
                  setPreview(url);
                }}
              />

              {currentPreview ? (
                <img
                  src={currentPreview}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <PhotoCameraIcon />
              )}
            </IconButton>

            {error && (
              <FormHelperText sx={{ color: "red" }}>
                {error.message}
              </FormHelperText>
            )}
          </Box>
        );
      }}
    />
  );
};

const customStyles = {
  menu: (base: any) => ({
    ...base,
    backgroundColor: "#fff",
    zIndex: 9999,
    borderRadius: 8,
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  }),

  menuPortal: (base: any) => ({
    ...base,
    zIndex: 9999,
  }),

  menuList: (base: any) => ({
    ...base,
    backgroundColor: "#fff",
    maxHeight: 220,
  }),

  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isFocused ? "#f0f0f0" : "#fff",
    color: "#000",
    cursor: "pointer",
  }),

  control: (base: any) => ({
    ...base,
    backgroundColor: "#fff",
  }),
};