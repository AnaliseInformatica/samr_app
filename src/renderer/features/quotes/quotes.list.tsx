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
import { Link, useNavigate } from "react-router-dom";
import { read, utils } from "xlsx";
import Sheet from "../../../assets/sheet.svg";
import Delete from "../../components/delete.button";
import Filter from "../../components/filter.button";
import Pagination from "../../components/pagination.component";
import SearchBar from "../../components/search-bar.input";
import { useConfirmationModalContext } from "../../confirmation.modal";
import { useNavbarContext } from "../../navbar";
import ImportsService from "../../services/imports.service";
import RequestWeeklyImportDTO from "../../types/imports/request-weekly-import.dto";
import ResponseWeeklyImportDTO from "../../types/imports/response-weekly-import.dto";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";

const ListQuotes: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const { setProps } = useNavbarContext();
  const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [importing, setImporting] = useState<boolean>(false);
  const [weeklyImport, setWeeklyImport] = useState<ResponseWeeklyImportDTO[]>(
    [],
  );
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

  useEffect(
    () =>
      setProps(() => ({
        title: "Cotações",
        action:
          !loading && weeklyImport.length === 0 ? (
            <>
              <input
                hidden
                type="file"
                ref={fileRef}
                multiple={false}
                accept=".csv, .xlsx, .xls"
                onChange={handleImport}
              ></input>
              <button
                type="button"
                disabled={importing}
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90"
              >
                {importing ? (
                  <Ring size={20} stroke={3} color="#FFFFFF" />
                ) : (
                  <>
                    <Sheet className="h-4 w-4" />
                    Importar Planilha
                  </>
                )}
              </button>
            </>
          ) : (
            <Link
              to="quotes/create"
              state={weeklyImport}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90"
            >
              <Sheet className="h-4 w-4" />
              Solicitar Cotação
            </Link>
          ),
      })),
    [setProps, loading, importing],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      ImportsService.searchWeeklyImport(pagination)
        .then((response) => {
          setWeeklyImport(response.data);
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

      const importForm: RequestWeeklyImportDTO[] = raw_data
        .map((data: any) => ({
          gixCode: Number(String(data["CÓDIGO"] ?? "").trim()),
          brandId: data["MARCA"]?.toString().trimEnd() ?? "",
          lineId: data["LINHA"]?.toString().trimEnd() ?? "",
          familyId: data["FAMILIA"]?.toString().trimEnd() ?? "",
          factoryCode: data["CÓDIGO  DE FÁBRICA"]?.toString().trimEnd() ?? "",
          description: data["DESCRIÇÃO"]?.toString().trimEnd() ?? "",
          priority: data["ABC"]?.toString().trimEnd() ?? "",
          storage: Number(String(data["ESTOQUEDISPONÍVEL"] ?? "").trim()),
          toBuy: Number(String(data["NECES"] ?? "").trim()),
          lastBought: Number(String(data["QTDEÚLT.COMPRA"] ?? "").trim()),
          lastValueSpend: data["VALORÚLT.COMPRA"]?.toString().trimEnd() ?? "",
          lastBoughtAt: data["DATA ÚLT.COMPRA"]
            ? new Date(
                (data["DATA ÚLT.COMPRA"] - 25569) * 86400 * 1000 + 10800000,
              )
            : null,
        }))
        .filter(({ toBuy }) => Number.isFinite(toBuy) && toBuy > 0);

      ImportsService.weeklyImport(importForm)
        .then(() =>
          handleConfirmation({
            title: "IMPORTAÇÃO",
            description: "Importação realizada com Sucesso",
            onClick: () => navigate(0),
            onClose: () => navigate(0),
          }),
        )
        .catch((error) =>
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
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

  const handleDelete = async (e: MouseEvent<HTMLButtonElement>) => {
    handleConfirmation({
      title: "EXCLUIR",
      description:
        "Tem certeza de que deseja excluir a planilha semanal.\n\nCaso tenha feito algum cotação, a exclusão não será possível.",
      onClick: async () => {
        setDeleting(true);
        await ImportsService.deleteWeeklyImport()
          .then(() => navigate(0))
          .catch((error) =>
            handleConfirmation({
              title: "ERRO",
              description: `${error.response?.data?.message ?? error}`,
              onClick: () => navigate(0),
              onClose: () => navigate(0),
            }),
          )
          .finally(() => setDeleting(false));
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
        {weeklyImport.length !== 0 && (
          <Delete disabled={deleting} onClick={handleDelete} />
        )}
      </div>
      <div className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-card">
            <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-3 font-medium">Produto</th>
              <th className="px-5 py-3 font-medium">Marca</th>
              <th className="px-5 py-3 font-medium">Cod. Fábrica</th>
              <th className="px-5 py-3 font-medium">Prioridade</th>
              <th className="px-5 py-3 font-medium">Estoque</th>
              <th className="px-5 py-3 font-medium">Comprar</th>
              <th className="px-5 py-3 font-medium">Cotado</th>
            </tr>
          </thead>
          <tbody>
            {weeklyImport.length <= 0 ? (
              <tr className="border-t border-border">
                <td className="text-center" colSpan={7}>
                  <span className="px-5 py-3.5 text-muted-foreground">
                    Importe a planilha da semana
                  </span>
                </td>
              </tr>
            ) : (
              weeklyImport.map((weeklyData) => (
                <tr
                  key={weeklyData.product.id.toString()}
                  className="h-px border-t border-border transition-colors hover:bg-accent/40"
                >
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {weeklyData.product.description}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {weeklyData.product.brand.name}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {weeklyData.product.factoryCode}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {weeklyData.product.productMetric?.priority}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {weeklyData.product.productMetric?.storage}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {weeklyData.product.productMetric?.toBuy}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">
                      {weeklyData.quotes?.reduce(
                          (a, c) => a + c.quantity,
                          0,
                        ) >= weeklyData.product.productMetric?.toBuy ? (
                          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-positive-soft text-positive border-positive/25">
                            Sim
                          </div>
                        ) : weeklyData.quotes?.reduce(
                            (a, c) => a + c.quantity,
                            0,
                          ) === 0 ? (
                          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-danger-soft text-danger border-danger/25">
                            Não
                          </div>
                        ) : (
                          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium bg-warning-soft text-warning border-warning/25">
                            Parcialmente
                          </div>
                        )}
                    </div>
                  </td>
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

export default ListQuotes;
