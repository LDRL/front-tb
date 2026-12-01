type ModuleInactiveHandler = (featureKey?: string) => void;

let handler: ModuleInactiveHandler | null = null;

export const setModuleInactiveHandler = (next: ModuleInactiveHandler | null) => {
  handler = next;
};

export const notifyModuleInactive = (featureKey?: string) => {
  handler?.(featureKey);
};
