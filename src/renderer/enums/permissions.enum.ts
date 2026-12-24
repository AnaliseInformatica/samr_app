export enum PermissionEnum {
  PRODUCTS = "Produtos",
  QUOTES = "Cotações",
  SUPPLIERS = "Fornecedores",
  USERS = "Usuários",
  ROLES = "Funções",
}

export function parsePermissionKey(value: string): PermissionEnum {
  return Object.keys(PermissionEnum).find(
    (key) => PermissionEnum[key as keyof typeof PermissionEnum] === value,
  ) as PermissionEnum;
}

export function parsePermissionValue(key: string): string {
  return PermissionEnum[key as keyof typeof PermissionEnum];
}
