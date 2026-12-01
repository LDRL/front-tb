import { NotFound } from "@/components";
import { useModuloMapa } from "@/modules/modulo/hooks/useModuloMapa";

interface Props {
  children: JSX.Element;
  featureKey?: string | string[] | null;
}

export const ModuleGuard = ({ children, featureKey }: Props) => {
  const { isModuleActive, loaded } = useModuloMapa();

  if (!featureKey) return children;
  if (!loaded) return children;
  if (!isModuleActive(featureKey)) return <NotFound />;

  return children;
};
