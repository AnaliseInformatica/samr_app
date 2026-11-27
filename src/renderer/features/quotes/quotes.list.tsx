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
import Pagination from "../../components/pagination";
import { useConfirmationModalContext } from "../../confirmation.modal";
import ImportsService from "../../services/imports.service";
import RequestWeeklyImportDTO from "../../types/imports/request-weekly-import.dto";
import ResponseWeeklyImportDTO from "../../types/imports/response-weekly-import.dto";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";

const ListQuotes: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [importing, setImporting] = useState<boolean>(false);
  const [weeklyImport, setWeeklyImport] = useState<ResponseWeeklyImportDTO[]>([], );
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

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
            title: "Erro",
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
    const file = await e.target.files?.[0].arrayBuffer();

    if (!file) {
      setImporting(false);
      return;
    }

    const workbook = read(file);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const raw_data = utils.sheet_to_json(worksheet);

    const importForm: RequestWeeklyImportDTO[] = raw_data
      .filter((data: any) => data["NECES"] != 0)
      .map((data: any) => ({
        gixCode: Number(data["CÓDIGO"]) ?? null,
        brandId: data["Marca"]?.toString().trimEnd() ?? "",
        lineId: data["Linha"]?.toString().trimEnd() ?? "",
        familyId: data["Familia"]?.toString().trimEnd() ?? "",
        factoryCode: data["CÓDIGO  DE FÁBRICA"]?.toString().trimEnd() ?? "",
        description: data["DESCRIÇÃO"]?.toString().trimEnd() ?? "",
        priority: data["ABC"]?.toString().trimEnd() ?? "",
        storage: Number(data["ESTOQUEDISPONÍVEL"]) ?? null,
        toBuy: Number(data["NECES"]) ?? null,
        lastBought: Number(data["QTDEÚLT.COMPRA"]) ?? null,
        lastValueSpend: data["VALORÚLT.COMPRA"]?.toString().trimEnd() ?? "",
        lastBoughtAt: new Date(
          (data["DATA ÚLT.COMPRA"] - 25569) * 86400 * 1000 + 10800000,
        ),
      }));

    ImportsService.weeklyImport(importForm)
      .then(() =>
        handleConfirmation({
          title: "Importação realizada com Sucesso",
          onClick: () => navigate(0),
          onClose: () => navigate(0),
        }),
      )
      .catch((error) =>
        handleConfirmation({
          title: "Erro de Importação",
          description: `${error.response?.data?.message ?? error}`,
          onClick: () => navigate(0),
          onClose: () => navigate(0),
        }),
      )
      .finally(() => setImporting(false));
  };

  const handleDelete = async (e: MouseEvent<HTMLButtonElement>) => {
    handleConfirmation({
      title: "Excluir planilha Semanal",
      description:
        "Tem certeza de que deseja excluir a planilha semanal.\n\nCaso tenha feito algum cotação, a exclusão não será possível.",
      onClick: async () => {
        await ImportsService.deleteWeeklyImport()
          .then(() => navigate(0))
          .catch((error) =>
            handleConfirmation({
              title: "Erro",
              description: `${error.response?.data?.message ?? error}`,
              onClick: () => navigate(0),
              onClose: () => navigate(0),
            }),
          );
      },
    });
  };

  return (
    <div className="w-element w-content">
      <div className="w-element w-header cmd2wlk c121tlhc">
        <h1 className="w-element w-header-title crhhkps">Compras</h1>
        {loading ? (
          <></>
        ) : weeklyImport.length === 0 ? (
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
              onClick={() => fileRef.current?.click()}
              className="w-element w-submit"
            >
              {importing ? (
                <Ring size={20} stroke={3} color="#FFFFFF" />
              ) : (
                "Importar Planilha"
              )}
            </button>
          </>
        ) : (
          <Link
            to="../create"
            state={{ state: weeklyImport }}
            className="w-element w-link"
          >
            Solicitar Cotação
          </Link>
        )}
      </div>
      <div className="w-element w-main cmd2wlk">
        <div className="w-element cxfmyo2 c1vfnlsf cnwfd0r">
          <div className="w-element ck9e0qn c1htkds2 cxfmyo2">
            <input
              placeholder="Pesquisar"
              value={pagination.query}
              onChange={(e) =>
                setPagination({
                  ...pagination,
                  query: e.target.value,
                })
              }
              className="w-element w-input chs410s"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-element cx3fugq c10v9x cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
            >
              <path d="m21 21-4.34-4.34" className="w-element"></path>
              <circle cx="11" cy="11" r="8" className="w-element"></circle>
            </svg>
          </div>
          <button className="w-elemen w-icon c1p2fx3l">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-element c6nlx0z c10v9x cjbuava c16qm41d cgq12ug lucide lucide-funnel-icon lucide-funnel"
            >
              <path
                d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"
                className="w-element"
              ></path>
            </svg>
          </button>
        </div>
        <div className="w-element w-table">
          {loading ? (
            <span className="w-element w-table">
              <Ring color="#34C759" />
            </span>
          ) : weeklyImport.length <= 0 ? (
            <span className="w-element w-table c1i620pb c7c7ugw">
              Importe a planilha da semana
            </span>
          ) : (
            <table className="w-element">
              <thead className="w-element cmd2wlk">
                <tr className="w-element cwxgsz">
                  <th className="w-element">Produto</th>
                  <th className="w-element">Marca</th>
                  <th className="w-element">Cod. Fábrica</th>
                  <th className="w-element">Prioridade</th>
                  <th className="w-element">Estoque</th>
                  <th className="w-element">Comprar</th>
                  <th className="w-element">Cotado</th>
                </tr>
              </thead>
              <tbody className="w-element">
                {weeklyImport.map((weeklyData) => (
                  <tr
                    key={weeklyData.product.id.toString()}
                    className="w-element cwxgsz c1p2fx3l"
                  >
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {weeklyData.product.description}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {weeklyData.product.brand.name}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {weeklyData.product.factoryCode}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {weeklyData.product.productMetric?.priority}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {weeklyData.product.productMetric?.storage}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {weeklyData.product.productMetric?.toBuy}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {weeklyData.quotes?.reduce(
                          (a, c) => a + c.quantity,
                          0,
                        ) >= weeklyData.product.productMetric?.toBuy ? (
                          <div className="w-element c18gl1a0 c15p1pqu c1ppswv5 c142tzk3    c1hsujpy cao8p9j">
                            Sim
                          </div>
                        ) : weeklyData.quotes?.reduce(
                            (a, c) => a + c.quantity,
                            0,
                          ) === 0 ? (
                          <div className="w-element c18gl1a0 c5kmamr ckuxw8l c142tzk3    c1hsujpy cao8p9j">
                            Não
                          </div>
                        ) : (
                          <div className="w-element c18gl1a0 c1d45xtz c1pg04ir c142tzk3    c1hsujpy cao8p9j">
                            Parcialmente
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                <tr className="w-element"></tr>
              </tbody>
              <tfoot className="w-element cmd2wlk">
                <tr className="w-element cwxgsz">
                  <td className="w-element" colSpan={7}>
                    <div className="w-element w-tfoot">
                      <span className="w-element w-foot c1uwkgym c1yzk093 cnrqzf6 c1pro9vx">
                        Mostrando {1 + 20 * pageHeader.current_page!} a{" "}
                        {20 * pageHeader.current_page! + pageHeader.page_size!}{" "}
                        de {pageHeader.total_elements} resultados
                      </span>
                      <div className="w-element cxfmyo2 c13mh5yu c1tvv68f c1uwkgym c1yzk093 cwl5cql">
                        <Pagination
                          currentPage={pageHeader.current_page!}
                          totalPages={pageHeader.total_pages!}
                          pagination={pagination}
                          setPagination={handlePagination}
                        />
                      </div>
                      <div className="w-element cxfmyo2 cu8nwni c1fjl8rj c12v67xp c1uwkgym c1yzk093">
                        <button
                          type="button"
                          className="w-element w-icon c1p2fx3l"
                          onClick={handleDelete}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-element c10v9x cjbuava ckrawjt c16qm41d lucide lucide-square-x-icon lucide-square-x"
                          >
                            <rect
                              width="18"
                              height="18"
                              x="3"
                              y="3"
                              rx="2"
                              ry="2"
                              className="w-element"
                            ></rect>
                            <path d="m15 9-6 6" className="w-element"></path>
                            <path d="m9 9 6 6" className="w-element"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tfoot>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListQuotes;
