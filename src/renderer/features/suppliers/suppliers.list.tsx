import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import {
  ChangeEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { UUIDTypes } from "uuid";
import { read, utils } from "xlsx";
import Export from "../../components/export.button";
import Filter from "../../components/filter.button";
import Import from "../../components/import.button";
import Pagination from "../../components/pagination.component";
import SearchBar from "../../components/search-bar.input";
import TableDelete from "../../components/table-delete.button";
import { useConfirmationModalContext } from "../../confirmation.modal";
import { useNavbarContext } from "../../navbar";
import SupplierService from "../../services/supplier.service";
import { maskCnpj, maskCpf, maskTelefone } from "../../types/mask";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";
import RequestSupplierDTO from "../../types/suppliers/request-supplier.dto";
import ResponseSupplierDTO from "../../types/suppliers/response-supplier.dto";

const ListSuppliers: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const { setProps } = useNavbarContext();
  const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [importing, setImporting] = useState<boolean>(false);
  const [exporting, setExporting] = useState<boolean>(false);
  const [suppliers, setSuppliers] = useState<ResponseSupplierDTO[]>([]);
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

  useEffect(
    () =>
      setProps(() => ({
        title: "Fornecedores",
      })),
    [setProps],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      SupplierService.searchSuppliers(pagination)
        .then((response) => {
          setSuppliers(response.data);
          setPageHeader({
            current_page: Number(response.headers["x-current-page"]),
            total_pages: Number(response.headers["x-total-pages"]),
            page_size: Number(response.headers["x-page-size"]),
            total_elements: Number(response.headers["x-total-elements"]),
          });
        })
        .catch((error) =>
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => navigate(0),
            onClose: () => navigate(0),
          }),
        )
        .finally(() => setLoading(false));
    }, 500);
    return () => clearTimeout(timer);
  }, [pagination]);

  const handleDelete = async (e: MouseEvent<HTMLButtonElement>) => {
    const id: UUIDTypes = e.currentTarget.id;

    handleConfirmation({
      title: "EXCLUIR",
      description: "Tem certeza de que deseja excluir?",
      onClick: async () => {
        await SupplierService.deleteSupplier(id)
          .then(() =>
            setSuppliers((supplier) =>
              supplier.filter((value) => value.id !== id),
            ),
          )
          .catch((error) =>
            handleConfirmation({
              title: "ERRO",
              description: `${error.response?.data?.message ?? error}`,
              onClick: () => navigate(0),
              onClose: () => navigate(0),
            }),
          );
      },
    });
  };

  const handlePagination = useCallback((pagination: PaginationRequest) => {
    setPagination(pagination);
  }, []);

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    setImporting(true);

    try {
      const file = await e.target.files?.[0].arrayBuffer();

      if (!file) {
        setImporting(false);
        return;
      }

      const workbook = read(file);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const raw_data = utils.sheet_to_json(worksheet);

      const importForm: RequestSupplierDTO[] = raw_data.map((data: any) => ({
        legalEntity:
          data["CNPJ"]?.toString().replace(/\D/g, "").length != 11
            ? {
                businessName: data["NOME"]?.toString().trimEnd(),
                cnpj: data["CNPJ"]?.toString().replace(/\D/g, "") ?? "",
                commercialName: "",
              }
            : undefined,
        naturalPerson:
          data["CNPJ"]?.toString().replace(/\D/g, "").length === 11
            ? {
                businessName: data["NOME"]?.toString().trimEnd(),
                cpf: data["CNPJ"]?.toString().replace(/\D/g, "") ?? "",
              }
            : undefined,
        address: {
          cep: data["CEP"]?.toString().replace(/\D/g, "") ?? "",
          uf: data["UF"]?.toString().trimEnd() ?? "",
          city: data["CIDADE"]?.toString().trimEnd() ?? "",
          neighborhood: data["BAIRRO"]?.toString().trimEnd() ?? "",
          street: data["ENDEREÇO"]?.toString().trimEnd() ?? "",
        },
        gixCode: Number(data["CÓDIGO"]) ?? null,
        email: data["E-MAIL"]?.toString().trimEnd() ?? "",
        phoneNumber1:
          data["WHATSAPP"]
            ?.toString()
            .trimEnd()
            .replace(/(?=\/| {2}).*|^\D*0(?=\d{2}(?!\d)|\D*$)|\D/g, "") ?? "",
        phoneNumber2:
          data["TELEFONE"]
            ?.toString()
            .trimEnd()
            .replace(/(?=\/|  {2}).*|^\D*0(?=\d{2}(?!\d)|\D*$)|\D/g, "") ?? "",
      }));

      SupplierService.importSupplier(importForm)
        .then(() =>
          handleConfirmation({
            title: "IMPORTAR",
            description: "Importação realizada com Sucesso",
            onClick: () => navigate(0),
            onClose: () => navigate(0),
          }),
        )
        .catch((error) =>
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => navigate(0),
            onClose: () => navigate(0),
          }),
        );
    } catch (error) {
      handleConfirmation({
        title: "ERRO",
        description: String(error),
      });
    } finally {
      setImporting(false);
    }
  };

  const handleExport = async (e: MouseEvent<HTMLButtonElement>) => {
    handleConfirmation({
      title: "EXPORTAR",
      description: "Deseja gerar um arquivo .xlsx?",
      onClick: async () => {
        setExporting(true);
        await SupplierService.exportSuppliers()
          .then((response) => {
            var blob = new Blob([response.data]);
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            link.href = url;
            link.download =
              response.headers["content-disposition"].match(
                /filename="([^"]+)"/,
              )?.[1];
            link.click();
            navigate(0);
          })
          .catch((error) =>
            handleConfirmation({
              title: "ERRO",
              description: `${error.response?.data?.message ?? error}`,
            }),
          )
          .finally(() => setExporting(false));
      },
    });
  };

  const handleChangeSearchBar = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const value = e.currentTarget.value;

    setPagination({
      ...pagination,
      page: 0,
      query: value,
    });
  };

  return loading ? (
    <section className="flex grow shrink-0 items-center justify-center">
      <Ring color="#34C759" />
    </section>
  ) : (
    <section className="flex flex-col grow shrink-0 rounded-2xl border border-border bg-card shadow-card">
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        <SearchBar value={pagination.query} onChange={handleChangeSearchBar} />
        <Filter />
        <Import ref={fileRef} disabled={importing} onChange={handleImport} />
        <Export disabled={exporting} onClick={handleExport} />
      </div>
      <div className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-card">
            <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-3 font-medium">Nome do Fornecedor</th>
              <th className="px-5 py-3 font-medium">CPF / CNPJ</th>
              <th className="px-5 py-3 font-medium">Telefone</th>
              <th className="w-12"></th>
            </tr>
          </thead>
          <tbody>
            {suppliers.length <= 0 ? (
              <tr className="border-t border-border">
                <td className="text-center" colSpan={5}>
                  <span className="px-5 py-3.5 text-muted-foreground">
                    Nenhum fornecedor encontrado
                  </span>
                </td>
              </tr>
            ) : (
              suppliers.map((supplier) => (
                <tr
                  key={supplier.id.toString()}
                  className="h-px border-t border-border transition-colors hover:bg-accent/40"
                >
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {supplier.entity?.businessName}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {"cnpj" in supplier.entity
                        ? maskCnpj(supplier.entity?.cnpj)
                        : maskCpf(supplier.entity?.cpf)}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {maskTelefone(supplier.phoneNumber1) ??
                        maskTelefone(supplier.phoneNumber2)}
                    </div>
                  </td>
                  <TableDelete
                    id={supplier.id.toString()}
                    onClick={handleDelete}
                  />
                </tr>
              ))
            )}
            <tr></tr>
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground">
        <span>
          {`Mostrando ${1 + 20 * pageHeader.current_page!} a ${20 * pageHeader.current_page! + pageHeader.page_size!} de ${pageHeader.total_elements} resultados`}
        </span>
        <Pagination
          currentPage={pageHeader.current_page!}
          totalPages={pageHeader.total_pages!}
          pagination={pagination}
          setPagination={handlePagination}
        />
      </div>
    </section>
  );
};

export default ListSuppliers;
