export function maskCnpj(value: string): string {
  return value.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    "$1.$2.$3/$4-$5",
  );
}

export function maskCep(value: string): string {
  return value.replace(/^(\d{5})(\d{3})$/, "$1-$2");
}
