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
import Pagination from "../../components/pagination";
import { useConfirmationModalContext } from "../../confirmation.modal";
import ProductsService from "../../services/products.service";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";
import RequestProductDTO from "../../types/products/request-product.dto";
import ResponseProductDTO from "../../types/products/response-product.dto";

const ListProducts: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [importing, setImporting] = useState<boolean>(false);
  const [exporting, setExporting] = useState<boolean>(false);
  const [products, setProducts] = useState<ResponseProductDTO[]>([]);
  const [checkboxes, setCheckboxes] = useState<string[]>([]);
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      ProductsService.searchProducts(pagination)
        .then((response) => {
          setProducts(response.data);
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

  const handleCheckbox = (e: ChangeEvent<HTMLInputElement>) => {
    const id: string = e.target.id;
    const value: string = e.target.value;

    if (id === "main-checkbox") {
      e.target.checked
        ? setCheckboxes(products.map((product) => product.id.toString()))
        : setCheckboxes([]);
    } else {
      checkboxes.includes(value)
        ? setCheckboxes((id) => id.filter((i) => i !== value))
        : setCheckboxes([...checkboxes, value]);
    }
  };

  const handleDelete = async (e: MouseEvent<HTMLButtonElement>) => {
    const id: UUIDTypes = e.currentTarget.id;

    handleConfirmation({
      title: "Excluir",
      description: "Tem certeza de que deseja excluir?",
      onClick: async () => {
        await ProductsService.deleteProduct(id)
          .then(() => {
            setProducts((product) =>
              product.filter((value) => value.id !== id),
            );
            setCheckboxes((checkbox) =>
              checkbox.filter((value) => value !== id),
            );
          })
          .catch((error) =>
            handleConfirmation({
              title: "Erro",
              description: `${error.response?.data?.message ?? error}`,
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
    const file = await e.target.files?.[0].arrayBuffer();

    if (!file) {
      setImporting(false);
      return;
    }

    const workbook = read(file);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const raw_data = utils.sheet_to_json(worksheet);

    const importForm: RequestProductDTO[] = raw_data.map((data: any) => ({
      brandId: data["MARCA"]?.toString().trimEnd() ?? "GENÉRICO",
      lineId: data["LINHA"]?.toString().trimEnd() ?? "",
      familyId: data["FAMÍLIA"]?.toString().trimEnd() ?? "",
      gixCode: Number(data["CÓDIGO"]) ?? null,
      factoryCode: data["CÓDIGOFÁBRICA"]?.toString().trimEnd() ?? "",
      description: data["DESCRIÇÃO"]?.toString().trimEnd() ?? "",
    }));

    await ProductsService.importProduct(importForm)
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

  const handleExport = async (e: MouseEvent<HTMLButtonElement>) => {
    handleConfirmation({
      title: "Exportar",
      description: "Deseja gerar um arquivo .xlsx?",
      onClick: async () => {
        setExporting(true);
        await ProductsService.exportProducts()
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
            navigate("../list");
          })
          .catch((error) =>
            handleConfirmation({
              title: "Erro",
              description: `${error.response?.data?.message ?? error}`,
            }),
          )
          .finally(() => setExporting(false));
      },
    });
  };

  return (
    <div className="w-element w-content">
      <div className="w-element w-header cmd2wlk c121tlhc">
        <h1 className="w-element w-header-title">Produtos</h1>
        {loading ? (
          <></>
        ) : products.length === 0 ? (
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
          <></>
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
          <button className="w-element w-icon c1p2fx3l">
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
          ) : products.length <= 0 ? (
            <span className="w-element w-table c1i620pb c7c7ugw">
              Nenhum produto cadastrado
            </span>
          ) : (
            <table className="w-element">
              <thead className="w-element cmd2wlk">
                <tr className="w-element cwxgsz">
                  <td className="w-element c1lc1c7t c1qj14bj">
                    <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql cwxgsz">
                      <input
                        id="main-checkbox"
                        type="checkbox"
                        checked={checkboxes.length === products.length}
                        onChange={handleCheckbox}
                        className="w-element w-checkbox"
                      />
                    </div>
                  </td>
                  <th className="w-element">Cod. Fábrica</th>
                  <th className="w-element">Descrição</th>
                  <th className="w-element">Família</th>
                  <th className="w-element">Marca</th>
                  <td className="w-element c1lc1c7t"></td>
                  <td className="w-element c1lc1c7t"></td>
                </tr>
              </thead>
              <tbody className="w-element">
                {products.map((product) => (
                  <tr key={product.id.toString()} className="w-element cwxgsz">
                    <td className="w-element c1lc1c7t c1qj14bj">
                      <div className="w-element cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                        <input
                          id={product.id.toString()}
                          type="checkbox"
                          checked={checkboxes.includes(product.id.toString())}
                          value={product.id.toString()}
                          onChange={handleCheckbox}
                          className="w-checkbox w-checkbox"
                        />
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {product.factoryCode}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {product.description}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">
                        {product.family.name}
                      </div>
                    </td>
                    <td className="w-element c151fdjx cwpsqcj c29fjnd">
                      <div className="w-row c1ils46z">{product.brand.name}</div>
                    </td>
                    <td className="w-element c1lc1c7t c1qj14bj">
                      <button className="w-element w-icon ckiopt4">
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
                          className="w-element c10v9x cjbuava c1pg04ir c16qm41d lucide lucide-square-pen-icon lucide-square-pen"
                        >
                          <path
                            d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                            className="w-element"
                          ></path>
                          <path
                            d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
                            className="w-element"
                          ></path>
                        </svg>
                      </button>
                    </td>
                    <td className="w-element c1lc1c7t c1qj14bj">
                      <button
                        id={product.id.toString()}
                        type="button"
                        onClick={handleDelete}
                        className="w-element w-icon c1g20eth"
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
                    </td>
                  </tr>
                ))}
                <tr className="w-element"></tr>
              </tbody>
              <tfoot className="w-element cmd2wlk">
                <tr className="w-element cwxgsz">
                  <td className="w-element" colSpan={8}>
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
                          className="w-element w-icon c1p2fx3l"
                          disabled={importing}
                        >
                          {importing ? (
                            <Ring size={20} stroke={3} color="#34C759" />
                          ) : (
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
                              className="w-element c10v9x cjbuava lucide lucide-download-icon lucide-download"
                            >
                              <path d="M12 15V3" className="w-element"></path>
                              <path
                                d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                                className="w-element"
                              ></path>
                              <path
                                d="m7 10 5 5 5-5"
                                className="w-element"
                              ></path>
                            </svg>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleExport}
                          className="w-element w-icon c1p2fx3l"
                          disabled={exporting}
                        >
                          {exporting ? (
                            <Ring size={20} stroke={3} color="#34C759" />
                          ) : (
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
                              className="w-element c10v9x cjbuava lucide lucide-download-icon lucide-download"
                            >
                              <path d="M12 15V3" className="w-element"></path>
                              <path
                                d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                                className="w-element"
                              ></path>
                              <path
                                d="m7 8 5-5 5 5"
                                className="w-element"
                              ></path>
                            </svg>
                          )}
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

export default ListProducts;
