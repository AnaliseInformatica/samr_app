export function maskCnpj(value: string | undefined): string | undefined {
  return value?.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    "$1.$2.$3/$4-$5",
  );
}

export function maskCpf(value: string | undefined): string | undefined {
  return value?.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
}

export function maskCep(value: string | undefined): string | undefined {
  return value?.replace(/^(\d{5})(\d{3})$/, "$1-$2");
}

export function maskTelefone(value: string | undefined): string | undefined {
  return value?.replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
}
