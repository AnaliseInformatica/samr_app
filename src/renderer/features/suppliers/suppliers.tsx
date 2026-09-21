import {
  ChangeEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { UUIDTypes } from "uuid";
import Pagination from "../../components/pagination";
import { useConfirmationModalContext } from "../../confirmation.modal";
import SupplierService from "../../services/supplier.service";
import { maskCnpj } from "../../types/mask";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";
import ResponseSupplierDTO from "../../types/suppliers/response-supplier.dto";
import Sidebar from "../sidebar";

const Suppliers: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const [loading, setLoading] = useState<boolean>(true);
  const [suppliers, setSuppliers] = useState<ResponseSupplierDTO[]>([]);
  const [checkboxes, setCheckboxes] = useState<string[]>([]);
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      SupplierService.searchSuppliers(pagination)
        .then((response) => {
          setSuppliers(response.data);
          setPageHeader({
            current_page: Number(response.headers["x-current-page"]),
            total_pages: /*Number(response.headers["x-total-pages"])*/ 50,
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
        ? setCheckboxes(suppliers.map((supplier) => supplier.id.toString()))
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
        await SupplierService.deleteSupplier(id)
          .then(() => {
            setSuppliers((supplier) =>
              supplier.filter((value) => value.id !== id),
            );
            setCheckboxes((checkbox) =>
              checkbox.filter((value) => value !== id),
            );
          })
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

  const handlePagination = useCallback((pagination: PaginationRequest) => {
    setPagination(pagination);
  }, []);

  return (
    <div className="w-element c1xwlf40 cxfmyo2 c17lvbd0 c1vfnlsf cnwfd0r c1clp6tj c16qm41d">
      <Sidebar />
      <div className="w-element cxfmyo2 cakzhz0 ck9e0qn c1htkds2 c1vfnlsf cnwfd0r">
        <div className="w-element cmd2wlk c1bscqbg chckrb8 csb2mrn c1o7ok59 cxfmyo2 c1w5x8nr c1hmfqf2 c17jjolh cjliif c121tlhc">
          <h1 className="w-element cjhs05i c1g8m570 crhhkps">Fornecedores</h1>
          <Link
            className="w-element c8bwdz6 cjdogvm c1qbf4nm czii5ua c12t98z9 c1fz61x2 c1b2cy0s cwxgsz c1v8z415 c142tzk3 c1xqd8vm c93bdri c1fz7jek c1t0sl0s c151znyw c1kt19v2 c1f66oib c162qxl4 c1vygtld c68zcaq c14aldb c1o1z475 c10r8p36 c1dcytgb c1p2cbhu"
            to="/suppliers/create"
          >
            Cadastrar Fornecedores
          </Link>
        </div>
        <div className="w-element cmd2wlk ck9e0qn c1htkds2 c1bscqbg chckrb8 csb2mrn c1o7ok59 cxfmyo2 cakzhz0 c1vfnlsf cnwfd0r cwmi3vi c19jdvgw c17jjolh">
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
                className="w-element c1yala3u ck9e0qn c1htkds2 c1xwlf40 c3w2heb ctl7fcp c1dousxs c1nnmki5 c1bqls29 c1ebnxwh c15glkup cb6bwi9 c142tzk3 c1xqd8vm c93bdri c1fz7jek cwxgsz chs410s cao8p9j c14qtkzg c1mmo0qh cg8aqc9"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="w-element cx3fugq c10v9x cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
              >
                <path d="m21 21-4.34-4.34" className="w-element"></path>
                <circle cx="11" cy="11" r="8" className="w-element"></circle>
              </svg>
            </div>
            <button
              type="button"
              className="w-element cwxgsz c3w2heb ctl7fcp c1dousxs c1nnmki5 c1bqls29 c1ebnxwh c15glkup cb6bwi9 cicz1xm ci5e35e c1r3ir91 c1m9b46x c1lc1c7t ctsx64m c1qj14bj c1p2fx3l"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="w-element c6nlx0z c10v9x cjbuava c16qm41d cgq12ug lucide lucide-funnel-icon lucide-funnel"
              >
                <path
                  d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"
                  className="w-element"
                ></path>
              </svg>
            </button>
          </div>
          <div className="w-element cxfmyo2 c1de3rgk c18tu9cx ck9e0qn c1htkds2 c19jdvgw cwmi3vi c1b3anbt c1oqjatu">
            {loading ? (
              <span className="w-element c1e6jxa c1i620pb c7c7ugw cwl5cql ck9e0qn c1htkds2">
                Nenhum fornecedor cadastrado
              </span>
            ) : (
              <table className="w-element ck9e0qn c1htkds2 c1lqcsbr">
                <thead className="w-element cmd2wlk c4zyb2x c1ev4an9">
                  <tr className="w-element cwxgsz">
                    <td className="w-element c1lc1c7t c1qj14bj">
                      <div className="cxfmyo2 c1hmfqf2 cjjz7rd c1up9ot0 c1qq6zm2 cwl5cql cwxgsz">
                        <input
                          id="main-checkbox"
                          type="checkbox"
                          checked={checkboxes.length === suppliers.length}
                          onChange={handleCheckbox}
                          className="w-checkbox c1hng62e cxxwom2 c1htkds2 crrvwhf c1u6gnp0 crd7t1j c13qdy0i c6nlx0z c23xeeh c1celb9b c16ns2p1 c1vfy6it clss4hi c1eszdkn cghda8d c16294q cbwj8mt c1k8evl1 c5xxbry"
                        />
                      </div>
                    </td>
                    <th className="w-element c1o1z475 cvzlb70 c1shrxhk">
                      Nome do Fornecedor
                    </th>
                    <th className="w-element c1o1z475 cvzlb70 c1shrxhk">
                      CPF / CNPJ
                    </th>
                    <td className="w-element c1lc1c7t"></td>
                    <td className="w-element c1lc1c7t"></td>
                  </tr>
                </thead>
                <tbody className="w-element">
                  {suppliers.map((supplier) => (
                    <tr className="w-element cwxgsz c1p2fx3l">
                      <td className="w-element c1lc1c7t c1qj14bj">
                        <div className="cxfmyo2 c1hmfqf2 cjjz7rd c1up9ot0 c1qq6zm2 cwl5cql cwxgsz">
                          <input
                            id={supplier.id.toString()}
                            type="checkbox"
                            checked={checkboxes.includes(
                              supplier.id.toString(),
                            )}
                            value={supplier.id.toString()}
                            onChange={handleCheckbox}
                            className="w-checkbox c1hng62e cxxwom2 c1htkds2 crrvwhf c1u6gnp0 crd7t1j c13qdy0i c6nlx0z c23xeeh c1celb9b c16ns2p1 c1vfy6it clss4hi c1eszdkn cghda8d c16294q cbwj8mt c1k8evl1 c5xxbry"
                          />
                        </div>
                      </td>
                      <td className="w-element c151fdjx c1ssudsf">
                        <div className="w-row c1ils46z c1e6jxa c1shrxhk cvzlb70">
                          {supplier.legalEntity?.businessName ??
                            supplier.naturalPerson?.businessName}
                        </div>
                      </td>
                      <td className="w-element c151fdjx c1ssudsf">
                        <div className="w-row c1ils46z c1e6jxa c1shrxhk cvzlb70">
                          {maskCnpj(supplier.legalEntity?.cnpj) ??
                            maskCpf(supplier.naturalPerson?.cpf)}
                        </div>
                      </td>
                      <td className="w-element c1qj14bj">
                        <button className="w-element cicz1xm ci5e35e c1r3ir91 c1m9b46x c1bqls29 c1ebnxwh c15glkup cb6bwi9 c3w2heb ctl7fcp c1dousxs c1nnmki5 c1lc1c7t cwxgsz ctsx64m c1qj14bj ckiopt4">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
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
                      <td className="w-element c1qj14bj">
                        <button
                          id={supplier.id.toString()}
                          type="button"
                          onClick={handleDelete}
                          className="w-element c1lc1c7t cwxgsz c3w2heb ctl7fcp c1dousxs c1nnmki5 c1bqls29 c1ebnxwh c15glkup cb6bwi9 cicz1xm ci5e35e c1r3ir91 c1m9b46x ckuxw8l ctsx64m c1qj14bj c1g20eth"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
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
                <tfoot className="w-element c4zyb2x c1t4wgng cmd2wlk">
                  <tr className="w-element cwxgsz">
                    <td className="w-element cx3fugq c1t4wgng c2ke4db c1ek0g2j c1qj14bj">
                      <div className="w-element cu4vftx c1rl33l3 ctkbepe c17t2jqj c1vfnlsf cnwfd0r c1w5x8nr cwxgsz">
                        <span className="w-element cu8nwns c16qm41d c9ft7p2 cnrqzf6 c1pro9vx c1uwkgym c1yzk093 c1e6jxa cwl5cql c1wg3my3 c1ueormn c7c7ugw">
                          Mostrando {1 + 20 * pageHeader.current_page} a{" "}
                          {20 * pageHeader.current_page + pageHeader.page_size}{" "}
                          de {pageHeader.total_elements} resultados
                        </span>
                        <div className="w-element c1esqb5i c1tvv68f c1uwkgym c1yzk093 cwl5cql">
                          <Pagination
                            currentPage={pageHeader.current_page}
                            totalPages={pageHeader.total_pages}
                            pagination={pagination}
                            setPagination={handlePagination}
                          />
                        </div>
                        <div className="w-element cxfmyo2 c1w5x8nr c1fjl8rj c12v67xp c1uwkgym c1yzk093 cu8nwni">
                          <button
                            type="button"
                            className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 c1lc1c7t cwxgsz ck9e0qn c1htkds2 cwl5cql cicz1xm ci5e35e c1r3ir91 c1m9b46x ctsx64m c16qm41d cgq12ug c1p2fx3l"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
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
                          </button>
                          <button
                            type="button"
                            className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 c1lc1c7t cwxgsz ck9e0qn c1htkds2 cwl5cql cicz1xm ci5e35e c1r3ir91 c1m9b46x ctsx64m c16qm41d c1p2fx3l cgq12ug"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              className="w-element c10v9x cjbuava lucide lucide-download-icon lucide-download"
                            >
                              <path d="M12 15V3" className="w-element"></path>
                              <path
                                d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                                className="w-element"
                              ></path>
                              <path
                                d="m7 6 5-5 5 5"
                                className="w-element"
                              ></path>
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
    </div>
  );
};

export default Suppliers;
function maskCpf(cpf: string): import("react").ReactNode {
  throw new Error("Function not implemented.");
}
