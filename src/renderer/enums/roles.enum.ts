export enum RoleEnum {
  ROLE_ADMIN = "Administrador",
  ROLE_DIRECTOR = "Diretor",
  ROLE_MANAGER = "Gerente",
  ROLE_BUYER = "Comprador",
}

export function parseRoleKey(value: string): RoleEnum {
  return Object.keys(RoleEnum).find(
    (key) => RoleEnum[key as keyof typeof RoleEnum] === value,
  ) as RoleEnum;
}

export function parseRoleValue(key: string): string {
  return RoleEnum[key as keyof typeof RoleEnum];
}
