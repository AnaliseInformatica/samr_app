import {
  Button,
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Input,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from "@headlessui/react";
import { Ring } from "ldrs/react";
import "ldrs/react/Ring.css";
import {
  ChangeEvent,
  MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import Pagination from "../../components/pagination";
import { useConfirmationModalContext } from "../../confirmation.modal";
import BrandService from "../../services/brands.service";
import FamiliesService from "../../services/families.service";
import QuotesService from "../../services/quotes.service";
import SupplierService from "../../services/supplier.service";
import ResponseBrandsDTO from "../../types/brands/response-brands.dto";
import ResponseFamilyDTO from "../../types/families/response-family.dto";
import { maskCnpj, maskCpf } from "../../types/mask";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";
import ResponseProductDTO from "../../types/products/response-product.dto";
import RequestQuoteDTO from "../../types/quotes/request-quote.dto";
import ResponseSupplierDTO from "../../types/suppliers/response-supplier.dto";
import ResponseTemplateDTO from "../../types/templates/response-template.dto";
import { getUser } from "../../user.provider";
import TemplateService from "../../services/templates.service";

const CreateQuotes: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const user = getUser();
  const [saving, setSaving] = useState<boolean>(false);
  const [filter, setFilter] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingSupplier, setLoadingSupplier] = useState<boolean>(true);
  const [loadingTemplate, setLoadingTemplate] = useState<boolean>(true);
  const [families, setFamilies] = useState<ResponseFamilyDTO[]>([]);
  const [brands, setBrands] = useState<ResponseBrandsDTO[]>([]);
  const [suppliers, setSuppliers] = useState<ResponseSupplierDTO[]>([]);
  const [templates, setTemplates] = useState<ResponseTemplateDTO[]>([]);
  const [selProducts, setSelProducts] = useState<ResponseProductDTO[]>([]);
  const [selSuppliers, setSelSuppliers] = useState<ResponseSupplierDTO[]>([]);
  const [expandable, setExpandable] = useState<string[]>([]);
  const [checkProduct, setCheckProduct] = useState<string[]>([]);
  const [checkSupplier, setCheckSupplier] = useState<string[]>([]);
  const [quoteForms, setQuoteForms] = useState<RequestQuoteDTO[]>([]);
  const [pageSupplier, setPageSupplier] = useState<PaginationRequest>({});
  const [pageSupplierH, setPageSupplierH] = useState<PaginationHeader>({});
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      filter
        ? FamiliesService.searchQuoteFamily(pagination)
            .then((response) => {
              setFamilies(response.data);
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
            .finally(() => setLoading(false))
        : BrandService.searchQuoteBrand(pagination)
            .then((response) => {
              setBrands(response.data);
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
  }, [pagination, filter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingSupplier(true);
      SupplierService.searchSuppliers(pageSupplier)
        .then((response) => {
          setSuppliers(response.data);
          setPageSupplierH({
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
        .finally(() => setLoadingSupplier(false));
    }, 500);
    return () => clearTimeout(timer);
  }, [pageSupplier]);

  useEffect(() => {
    const map = new Map(
      quoteForms
        .filter((quotation) =>
          selProducts
            .map((product) => product.productMetric.id)
            .includes(quotation.productMetricId),
        )
        .map((quotation) => [quotation.productMetricId, quotation]),
    );

    selProducts.forEach((selProduct) =>
      map.set(selProduct.productMetric.id, {
        productMetricId: selProduct.productMetric.id,
        userId: user?.id ?? "",
        suppliers: map.get(selProduct.productMetric.id)?.suppliers ?? [],
        quantity:
          map.get(selProduct.productMetric.id)?.quantity ??
          selProduct.productMetric.toBuy,
      }),
    );

    setQuoteForms([...map.values()]);
  }, [selProducts]);

  useEffect(() => {
    const map = new Map();

    quoteForms.forEach((quote) =>
      quote.suppliers.forEach((ref) => {
        const supplier =
          suppliers.find(
            (supplier) => supplier.id.toString() === ref.supplierId,
          ) ??
          selSuppliers.find(
            (supplier) => supplier.id.toString() === ref.supplierId,
          );
        if (supplier) map.set(supplier.id, supplier);
      }),
    );

    setSelSuppliers([...map.values()]);
  }, [quoteForms]);

  useEffect(() => {
    setLoadingTemplate(true);
    TemplateService.getTemplates()
      .then((response) => setTemplates(response.data))
      .catch((error) =>
        handleConfirmation({
          title: "Erro",
          description: `${error.response?.data?.message ?? error}`,
          onClick: () => navigate(0),
          onClose: () => navigate(0),
        }),
      )
      .finally(() => setLoadingTemplate(false));
  }, []);

  const handlePagination = useCallback((pagination: PaginationRequest) => {
    setPagination(pagination);
  }, []);

  const handleCheckSupplier = (e: ChangeEvent<HTMLInputElement>) => {
    const id: string = e.target.id;
    const value: string = e.target.value;

    if (id === "main-checkbox") {
      e.target.checked
        ? setCheckSupplier(
            selSuppliers.map((supplier) => supplier.id.toString()),
          )
        : setCheckSupplier([]);
    } else {
      checkSupplier.includes(value)
        ? setCheckSupplier((id) => id.filter((i) => i !== value))
        : setCheckSupplier([...checkSupplier, value]);
    }
  };

  const handleCheckProduct = (e: ChangeEvent<HTMLInputElement>) => {
    const value: string[] = e.target.value.split(",") ?? [];

    const products = filter
      ? families.flatMap((family) =>
          family.products
            .filter((product) => value.includes(product.id.toString()))
            .map((product) => product),
        )
      : brands.flatMap((brand) =>
          brand.products
            .filter((product) => value.includes(product.id.toString()))
            .map((product) => product),
        );

    const map = new Map(
      selProducts.map((selProduct) => [selProduct.id, selProduct]),
    );
    products.forEach((product) => map.set(product.id, product));

    const productsIds = products.map((product) => product.id);

    if (e.target.checked) {
      setSelProducts([...map.values()]);
      setCheckProduct([...checkProduct, ...productsIds.map(String)]);
    } else {
      setSelProducts(
        selProducts.filter((data) => !productsIds.includes(data.id)),
      );
      setCheckProduct(
        checkProduct.filter((data) => !productsIds.includes(data)),
      );
    }
  };

  const handleExpandable = (e: MouseEvent<HTMLButtonElement>) => {
    const id: string = e.currentTarget.id;

    expandable.includes(id)
      ? setExpandable((value) => value.filter((i) => i !== id))
      : setExpandable([...expandable, id]);
  };

  const handleCombobox = (id: string[], value: string[]) => {
    setQuoteForms([
      ...quoteForms.map((quotation) =>
        id.includes(quotation.productMetricId.toString())
          ? {
              ...quotation,
              suppliers: value.map((supplierId) => ({
                supplierId,
                messageModel:
                  quoteForms
                    .flatMap(({ suppliers }) => suppliers)
                    .find((supplier) => supplier.supplierId === supplierId)
                    ?.messageModel ?? "",
              })),
            }
          : quotation,
      ),
    ]);
  };

  const handleDeleteCombobox = (e: MouseEvent<HTMLButtonElement>) => {
    const id: string[] = e.currentTarget.dataset.id?.split(",") ?? [];
    const name: string = e.currentTarget.name;

    setQuoteForms([
      ...quoteForms.map((quotation) =>
        id.includes(quotation.productMetricId.toString())
          ? {
              ...quotation,
              suppliers: quotation.suppliers.filter(
                (value) => value.supplierId !== name,
              ),
            }
          : quotation,
      ),
    ]);
  };

  const handleMessageModel = (e: MouseEvent<HTMLButtonElement>) => {
    const id: string = e.currentTarget.id;

    setQuoteForms([
      ...quoteForms.map((quotation) => ({
        ...quotation,
        suppliers: quotation.suppliers.map((supplier) =>
          checkSupplier.includes(supplier.supplierId)
            ? { ...supplier, messageModel: id }
            : supplier,
        ),
      })),
    ]);
  };

  const handleForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, name, value } = e.target;

    setQuoteForms([
      ...quoteForms.map((quotation) =>
        quotation.productMetricId === id
          ? { ...quotation, [name]: value }
          : quotation,
      ),
    ]);
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (quoteForms.length == 0) {
      handleConfirmation({
        title: "Erro",
        description: "É necessário selecionar ao menos 1 produto.",
      });
      return;
    }

    setSaving(true);
    await QuotesService.createQuote(quoteForms)
      .then(() =>
        handleConfirmation({
          title: "Cotação realizada com Sucesso",
          onClick: () => navigate("../list"),
          onClose: () => navigate("../list"),
        }),
      )
      .catch((error) => {
        if (error.status == 502) {
          handleConfirmation({
            title: "Cotação enviada com erros.",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => navigate("../list"),
            onClose: () => navigate("../list"),
          });
        } else {
          handleConfirmation({
            title: "Erro",
            description: `${error.response?.data?.message ?? error}`,
          });
        }
      })
      .finally(() => setSaving(false));
  };

  return (
    <div className="w-element w-content">
      <div className="w-element w-header cmd2wlk c121tlhc">
        <div className="w-element w-header-title">
          <Link className="w-element c8bwdz6 c1wslxy7" to="/quotes">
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
              className="w-element ccqbcuh c187tycp c1k0v7s lucide lucide-arrow-left-icon lucide-arrow-left"
            >
              <path d="m12 19-7-7 7-7" className="w-element"></path>
              <path d="M19 12H5" className="w-element"></path>
            </svg>
          </Link>
          <h1 className="w-element crhhkps">Cotação</h1>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="w-element w-form">
        <TabGroup className="w-element w-tabgroup">
          <TabList className="w-element w-tablist cmd2wlk">
            <Tab className="w-element w-tab ctsx64m c12q5bo6">
              <div className="w-element w-tab c1t5xoz8">
                <span className="w-element czii5ua c1k0v7s">1</span>
              </div>
              <span className="w-element c1i620pb c1k0v7s">
                Selecione os Produtos
              </span>
            </Tab>
            <Tab className="w-element w-tab ctsx64m c12q5bo6">
              <div className="w-element w-tab c1t5xoz8">
                <span className="w-element czii5ua c1k0v7s">2</span>
              </div>
              <span className="w-element c1i620pb c1k0v7s">
                Defina a quantidade de Produtos
              </span>
            </Tab>
            <Tab className="w-element w-tab ctsx64m c12q5bo6">
              <div className="w-element w-tab c1t5xoz8">
                <span className="w-element czii5ua c1k0v7s">3</span>
              </div>
              <span className="w-element c1i620pb c1k0v7s">
                Selecione os Fornecedores
              </span>
            </Tab>
            <Tab className="w-element w-tab ctsx64m c12q5bo6">
              <div className="w-element w-tab c1t5xoz8">
                <span className="w-element czii5ua c1k0v7s">4</span>
              </div>
              <span className="w-element c1i620pb c1k0v7s">
                Selecione o Modelo de Mensagem
              </span>
            </Tab>
          </TabList>
          <TabPanels className="w-element w-tabpanels">
            <TabPanel className="w-element w-main cmd2wlk">
              <div className="w-element cxfmyo2 c1vfnlsf cnwfd0r">
                <div className="w-element ck9e0qn c1htkds2 cxfmyo2">
                  <input
                    placeholder="Pesquisar"
                    value={pagination.query}
                    onChange={(e) =>
                      setPagination({
                        ...pagination,
                        page: 0,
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
                    <circle
                      cx="11"
                      cy="11"
                      r="8"
                      className="w-element"
                    ></circle>
                  </svg>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    setFilter(!filter);
                    setPagination({ ...pagination, page: 0 });
                  }}
                  className="w-elemen w-icon c1p2fx3l"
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
                ) : (
                  <>
                    {filter ? (
                      <table className="w-element">
                        <thead className="w-element cmd2wlk">
                          <tr className="w-element cwxgsz">
                            <td className="w-element c1lc1c7t c1qj14bj">
                              <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                <input
                                  type="checkbox"
                                  checked={families
                                    .flatMap((family) => family.products)
                                    .every((product) =>
                                      checkProduct.includes(
                                        product.id.toString(),
                                      ),
                                    )}
                                  value={families.flatMap((family) =>
                                    family.products.map((product) =>
                                      product.id.toString(),
                                    ),
                                  )}
                                  onChange={handleCheckProduct}
                                  className="w-element w-checkbox"
                                />
                              </div>
                            </td>
                            <th className="w-element">Produto</th>
                            <th className="w-element">Estoque</th>
                            <th className="w-element">Comprar</th>
                            <th className="w-element">Qtd. últ. compra</th>
                            <th className="w-element">Vlr. últ. compra</th>
                          </tr>
                        </thead>
                        <tbody className="w-element">
                          {families.map((family) => (
                            <>
                              <tr
                                key={family.id.toString()}
                                className="w-element cwxgsz c1p2fx3l"
                              >
                                <td className="w-element c1lc1c7t c1qj14bj">
                                  <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                    <input
                                      type="checkbox"
                                      checked={family.products.some((product) =>
                                        checkProduct.includes(
                                          product.id.toString(),
                                        ),
                                      )}
                                      value={family.products.map((product) =>
                                        product.id.toString(),
                                      )}
                                      onChange={handleCheckProduct}
                                      className="w-element w-checkbox"
                                    />
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <button
                                    type="button"
                                    id={family.id.toString()}
                                    onClick={handleExpandable}
                                    className="w-element w-row"
                                  >
                                    <svg
                                      aria-hidden="true"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                    >
                                      <path
                                        d="m6 9 6 6 6-6"
                                        className="w-element"
                                      ></path>
                                    </svg>
                                    <span className="w-element w-row c1ils46z">
                                      {family.name}
                                    </span>
                                  </button>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {family.products
                                      .map(
                                        (product) =>
                                          product.productMetric.storage,
                                      )
                                      .reduce((a, b) => a + b)}
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {family.products
                                      .map(
                                        (product) =>
                                          product.productMetric.toBuy,
                                      )
                                      .reduce((a, b) => a + b)}
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {family.products
                                      .map(
                                        (product) =>
                                          product.productMetric.lastBought,
                                      )
                                      .reduce((a, b) => a + b)}
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {family.products
                                      .map(
                                        (product) =>
                                          product.productMetric.lastValueSpend,
                                      )
                                      .reduce((a, b) =>
                                        (parseFloat(a) + parseFloat(b)).toFixed(
                                          2,
                                        ),
                                      )}
                                  </div>
                                </td>
                              </tr>
                              {expandable.includes(family.id.toString()) ? (
                                <tr className="w-element">
                                  <td
                                    className="w-element c6pnu6h c1xwlf40 cs16dhe"
                                    colSpan={6}
                                  >
                                    <div className="w-element w-expandable-table">
                                      <table className="w-element">
                                        <thead>
                                          <tr className="w-element cwxgsz">
                                            <td className="w-element c1lc1c7t c1qj14bj">
                                              <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                <input
                                                  type="checkbox"
                                                  checked={family.products.every(
                                                    (product) =>
                                                      checkProduct.includes(
                                                        product.id.toString(),
                                                      ),
                                                  )}
                                                  onChange={handleCheckProduct}
                                                  value={family.products.map(
                                                    (product) =>
                                                      product.id.toString(),
                                                  )}
                                                  className="w-element w-checkbox"
                                                />
                                              </div>
                                            </td>
                                            <th className="w-element">Marca</th>
                                            <th className="w-element">
                                              Estoque
                                            </th>
                                            <th className="w-element">
                                              Comprar
                                            </th>
                                            <th className="w-element">
                                              Qtd. últ. compra
                                            </th>
                                            <th className="w-element">
                                              Vlr. últ. compra
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody className="w-element">
                                          {Array.from(
                                            Map.groupBy(
                                              family.products,
                                              (products) => products.brand.id,
                                            ),
                                            ([id, products]) => ({
                                              brand: products[0].brand,
                                              products,
                                            }),
                                          ).map((data) => (
                                            <>
                                              <tr className="w-element cwxgsz">
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                    <input
                                                      id="brand-checkbox"
                                                      type="checkbox"
                                                      checked={data.products.some(
                                                        (product) =>
                                                          checkProduct.includes(
                                                            product.id.toString(),
                                                          ),
                                                      )}
                                                      value={data.products.map(
                                                        (product) =>
                                                          product.id.toString(),
                                                      )}
                                                      onChange={
                                                        handleCheckProduct
                                                      }
                                                      className="w-element w-checkbox"
                                                    />
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <button
                                                    type="button"
                                                    id={data.brand.id.toString()}
                                                    onClick={handleExpandable}
                                                    className="w-element w-row"
                                                  >
                                                    <svg
                                                      aria-hidden="true"
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      strokeWidth="2"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                                    >
                                                      <path
                                                        d="m6 9 6 6 6-6"
                                                        className="w-element"
                                                      ></path>
                                                    </svg>
                                                    <span className="w-element w-row c1ils46z">
                                                      {data.brand.name}
                                                    </span>
                                                  </button>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .storage,
                                                      )
                                                      .reduce((a, b) => a + b)}
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .toBuy,
                                                      )
                                                      .reduce((a, b) => a + b)}
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .lastBought,
                                                      )
                                                      .reduce((a, b) => a + b)}
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .lastValueSpend,
                                                      )
                                                      .reduce((a, b) =>
                                                        (
                                                          parseFloat(a) +
                                                          parseFloat(b)
                                                        ).toFixed(2),
                                                      )}
                                                  </div>
                                                </td>
                                              </tr>
                                              {expandable.includes(
                                                data.brand.id.toString(),
                                              ) ? (
                                                <tr className="w-element">
                                                  <td
                                                    className="w-element c6pnu6h c25dgs2d cs16dhe"
                                                    colSpan={6}
                                                  >
                                                    <div className="w-element w-expandable-table">
                                                      <table className="w-element">
                                                        <thead>
                                                          <tr className="w-element cwxgsz">
                                                            <td className="w-element c1lc1c7t c1qj14bj">
                                                              <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                                <input
                                                                  id="products-checkbox"
                                                                  type="checkbox"
                                                                  checked={data.products.every(
                                                                    (product) =>
                                                                      checkProduct.includes(
                                                                        product.id.toString(),
                                                                      ),
                                                                  )}
                                                                  onChange={
                                                                    handleCheckProduct
                                                                  }
                                                                  value={data.products.map(
                                                                    (product) =>
                                                                      product.id.toString(),
                                                                  )}
                                                                  className="w-element w-checkbox"
                                                                />
                                                              </div>
                                                            </td>
                                                            <th className="w-element">
                                                              Cód. Fábrica
                                                            </th>
                                                            <th className="w-element">
                                                              Prioridade
                                                            </th>
                                                            <th className="w-element">
                                                              Estoque
                                                            </th>
                                                            <th className="w-element">
                                                              Comprar
                                                            </th>
                                                            <th className="w-element">
                                                              Qtd. últ. compra
                                                            </th>
                                                            <th className="w-element">
                                                              Vlr. últ. compra
                                                            </th>
                                                            <th className="w-element">
                                                              Data últ. compra
                                                            </th>
                                                          </tr>
                                                        </thead>
                                                        <tbody className="w-element">
                                                          {data.products.map(
                                                            (product) => (
                                                              <tr
                                                                key={product.id.toString()}
                                                                className="w-element cwxgsz"
                                                              >
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                                    <input
                                                                      type="checkbox"
                                                                      checked={checkProduct.includes(
                                                                        product.id.toString(),
                                                                      )}
                                                                      value={product.id.toString()}
                                                                      onChange={
                                                                        handleCheckProduct
                                                                      }
                                                                      className="w-element w-checkbox"
                                                                    />
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product.factoryCode
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .priority
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .storage
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .toBuy
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .lastBought
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .lastValueSpend
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {product
                                                                      .productMetric
                                                                      .lastBoughtAt
                                                                      ? new Date(
                                                                          product
                                                                            .productMetric
                                                                            .lastBoughtAt,
                                                                        ).toLocaleDateString(
                                                                          "pt-BR",
                                                                        )
                                                                      : "-"}
                                                                  </div>
                                                                </td>
                                                              </tr>
                                                            ),
                                                          )}
                                                        </tbody>
                                                      </table>
                                                    </div>
                                                  </td>
                                                </tr>
                                              ) : (
                                                <></>
                                              )}
                                            </>
                                          ))}
                                          <tr className="w-element"></tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </td>
                                </tr>
                              ) : (
                                <></>
                              )}
                            </>
                          ))}
                          <tr className="w-element"></tr>
                        </tbody>
                        <tfoot className="w-element cmd2wlk">
                          <tr className="w-element cwxgsz">
                            <td className="w-element" colSpan={6}>
                              <div className="w-element w-tfoot">
                                <span className="w-element w-foot c1uwkgym c1yzk093 cnrqzf6 c1pro9vx">
                                  Mostrando {1 + 20 * pageHeader.current_page!}{" "}
                                  a{" "}
                                  {20 * pageHeader.current_page! +
                                    pageHeader.page_size!}{" "}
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
                              </div>
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    ) : (
                      <table className="w-element">
                        <thead className="w-element cmd2wlk">
                          <tr className="w-element cwxgsz">
                            <td className="w-element c1lc1c7t c1qj14bj">
                              <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                <input
                                  type="checkbox"
                                  checked={brands
                                    .flatMap((brand) => brand.products)
                                    .every((product) =>
                                      checkProduct.includes(
                                        product.id.toString(),
                                      ),
                                    )}
                                  value={brands.flatMap((brand) =>
                                    brand.products.map((product) =>
                                      product.id.toString(),
                                    ),
                                  )}
                                  onChange={handleCheckProduct}
                                  className="w-element w-checkbox"
                                />
                              </div>
                            </td>
                            <th className="w-element">Marca</th>
                            <th className="w-element">Estoque</th>
                            <th className="w-element">Comprar</th>
                            <th className="w-element">Qtd. últ. compra</th>
                            <th className="w-element">Vlr. últ. compra</th>
                          </tr>
                        </thead>
                        <tbody className="w-element">
                          {brands.map((brand) => (
                            <>
                              <tr
                                key={brand.id.toString()}
                                className="w-element cwxgsz c1p2fx3l"
                              >
                                <td className="w-element c1lc1c7t c1qj14bj">
                                  <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                    <input
                                      type="checkbox"
                                      checked={brand.products.some((product) =>
                                        checkProduct.includes(
                                          product.id.toString(),
                                        ),
                                      )}
                                      value={brand.products.map((product) =>
                                        product.id.toString(),
                                      )}
                                      onChange={handleCheckProduct}
                                      className="w-element w-checkbox"
                                    />
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <button
                                    type="button"
                                    id={brand.id.toString()}
                                    onClick={handleExpandable}
                                    className="w-element w-row"
                                  >
                                    <svg
                                      aria-hidden="true"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                    >
                                      <path
                                        d="m6 9 6 6 6-6"
                                        className="w-element"
                                      ></path>
                                    </svg>
                                    <span className="w-element w-row c1ils46z">
                                      {brand.name}
                                    </span>
                                  </button>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {brand.products
                                      .map(
                                        (product) =>
                                          product.productMetric.storage,
                                      )
                                      .reduce((a, b) => a + b)}
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {brand.products
                                      .map(
                                        (product) =>
                                          product.productMetric.toBuy,
                                      )
                                      .reduce((a, b) => a + b)}
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {brand.products
                                      .map(
                                        (product) =>
                                          product.productMetric.lastBought,
                                      )
                                      .reduce((a, b) => a + b)}
                                  </div>
                                </td>
                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                  <div className="w-row c1ils46z">
                                    {brand.products
                                      .map(
                                        (product) =>
                                          product.productMetric.lastValueSpend,
                                      )
                                      .reduce((a, b) =>
                                        (parseFloat(a) + parseFloat(b)).toFixed(
                                          2,
                                        ),
                                      )}
                                  </div>
                                </td>
                              </tr>
                              {expandable.includes(brand.id.toString()) ? (
                                <tr className="w-element">
                                  <td
                                    className="w-element c6pnu6h c1xwlf40 cs16dhe"
                                    colSpan={6}
                                  >
                                    <div className="w-element w-expandable-table">
                                      <table className="w-element">
                                        <thead>
                                          <tr className="w-element cwxgsz">
                                            <td className="w-element c1lc1c7t c1qj14bj">
                                              <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                <input
                                                  type="checkbox"
                                                  checked={brand.products.every(
                                                    (product) =>
                                                      checkProduct.includes(
                                                        product.id.toString(),
                                                      ),
                                                  )}
                                                  onChange={handleCheckProduct}
                                                  value={brand.products.map(
                                                    (product) =>
                                                      product.id.toString(),
                                                  )}
                                                  className="w-element w-checkbox"
                                                />
                                              </div>
                                            </td>
                                            <th className="w-element">
                                              Produto
                                            </th>
                                            <th className="w-element">
                                              Estoque
                                            </th>
                                            <th className="w-element">
                                              Comprar
                                            </th>
                                            <th className="w-element">
                                              Qtd. últ. compra
                                            </th>
                                            <th className="w-element">
                                              Vlr. últ. compra
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody className="w-element">
                                          {Array.from(
                                            Map.groupBy(
                                              brand.products,
                                              (products) => products.family.id,
                                            ),
                                            ([id, products]) => ({
                                              family: products[0].family,
                                              products,
                                            }),
                                          ).map((data) => (
                                            <>
                                              <tr className="w-element cwxgsz">
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                    <input
                                                      id="brand-checkbox"
                                                      type="checkbox"
                                                      checked={data.products.some(
                                                        (product) =>
                                                          checkProduct.includes(
                                                            product.id.toString(),
                                                          ),
                                                      )}
                                                      value={data.products.map(
                                                        (product) =>
                                                          product.id.toString(),
                                                      )}
                                                      onChange={
                                                        handleCheckProduct
                                                      }
                                                      className="w-element w-checkbox"
                                                    />
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <button
                                                    type="button"
                                                    id={data.family.id.toString()}
                                                    onClick={handleExpandable}
                                                    className="w-element w-row"
                                                  >
                                                    <svg
                                                      aria-hidden="true"
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      strokeWidth="2"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                                    >
                                                      <path
                                                        d="m6 9 6 6 6-6"
                                                        className="w-element"
                                                      ></path>
                                                    </svg>
                                                    <span className="w-element w-row c1ils46z">
                                                      {data.family.name}
                                                    </span>
                                                  </button>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .storage,
                                                      )
                                                      .reduce((a, b) => a + b)}
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .toBuy,
                                                      )
                                                      .reduce((a, b) => a + b)}
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .lastBought,
                                                      )
                                                      .reduce((a, b) => a + b)}
                                                  </div>
                                                </td>
                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                  <div className="w-row c1ils46z">
                                                    {data.products
                                                      .map(
                                                        (product) =>
                                                          product.productMetric
                                                            .lastValueSpend,
                                                      )
                                                      .reduce((a, b) =>
                                                        (
                                                          parseFloat(a) +
                                                          parseFloat(b)
                                                        ).toFixed(2),
                                                      )}
                                                  </div>
                                                </td>
                                              </tr>
                                              {expandable.includes(
                                                data.family.id.toString(),
                                              ) ? (
                                                <tr className="w-element">
                                                  <td
                                                    className="w-element c6pnu6h c25dgs2d cs16dhe"
                                                    colSpan={6}
                                                  >
                                                    <div className="w-element w-expandable-table">
                                                      <table className="w-element">
                                                        <thead>
                                                          <tr className="w-element cwxgsz">
                                                            <td className="w-element c1lc1c7t c1qj14bj">
                                                              <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                                <input
                                                                  id="products-checkbox"
                                                                  type="checkbox"
                                                                  checked={data.products.every(
                                                                    (product) =>
                                                                      checkProduct.includes(
                                                                        product.id.toString(),
                                                                      ),
                                                                  )}
                                                                  onChange={
                                                                    handleCheckProduct
                                                                  }
                                                                  value={data.products.map(
                                                                    (product) =>
                                                                      product.id.toString(),
                                                                  )}
                                                                  className="w-element w-checkbox"
                                                                />
                                                              </div>
                                                            </td>
                                                            <th className="w-element">
                                                              Cód. Fábrica
                                                            </th>
                                                            <th className="w-element">
                                                              Prioridade
                                                            </th>
                                                            <th className="w-element">
                                                              Estoque
                                                            </th>
                                                            <th className="w-element">
                                                              Comprar
                                                            </th>
                                                            <th className="w-element">
                                                              Qtd. últ. compra
                                                            </th>
                                                            <th className="w-element">
                                                              Vlr. últ. compra
                                                            </th>
                                                            <th className="w-element">
                                                              Data últ. compra
                                                            </th>
                                                          </tr>
                                                        </thead>
                                                        <tbody className="w-element">
                                                          {data.products.map(
                                                            (product) => (
                                                              <tr
                                                                key={product.id.toString()}
                                                                className="w-element cwxgsz"
                                                              >
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                                                                    <input
                                                                      type="checkbox"
                                                                      checked={checkProduct.includes(
                                                                        product.id.toString(),
                                                                      )}
                                                                      value={product.id.toString()}
                                                                      onChange={
                                                                        handleCheckProduct
                                                                      }
                                                                      className="w-element w-checkbox"
                                                                    />
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product.factoryCode
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .priority
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .storage
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .toBuy
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .lastBought
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product
                                                                        .productMetric
                                                                        .lastValueSpend
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx cwpsqcj c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {product
                                                                      .productMetric
                                                                      .lastBoughtAt
                                                                      ? new Date(
                                                                          product
                                                                            .productMetric
                                                                            .lastBoughtAt,
                                                                        ).toLocaleDateString(
                                                                          "pt-BR",
                                                                        )
                                                                      : "-"}
                                                                  </div>
                                                                </td>
                                                              </tr>
                                                            ),
                                                          )}
                                                        </tbody>
                                                      </table>
                                                    </div>
                                                  </td>
                                                </tr>
                                              ) : (
                                                <></>
                                              )}
                                            </>
                                          ))}
                                          <tr className="w-element"></tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </td>
                                </tr>
                              ) : (
                                <></>
                              )}
                            </>
                          ))}
                          <tr className="w-element"></tr>
                        </tbody>
                        <tfoot className="w-element cmd2wlk">
                          <tr className="w-element cwxgsz">
                            <td className="w-element" colSpan={6}>
                              <div className="w-element w-tfoot">
                                <span className="w-element w-foot c1uwkgym c1yzk093 cnrqzf6 c1pro9vx">
                                  Mostrando {1 + 20 * pageHeader.current_page!}{" "}
                                  a{" "}
                                  {20 * pageHeader.current_page! +
                                    pageHeader.page_size!}{" "}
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
                              </div>
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    )}
                  </>
                )}
              </div>
            </TabPanel>
            <TabPanel className="w-element w-main cmd2wlk">
              <div className="w-element cxfmyo2 c1vfnlsf cnwfd0r">
                <div className="w-element ck9e0qn c1htkds2 cxfmyo2">
                  <input
                    placeholder="Pesquisar"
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
                    <circle
                      cx="11"
                      cy="11"
                      r="8"
                      className="w-element"
                    ></circle>
                  </svg>
                </div>
                <button type="button" className="w-elemen w-icon c1p2fx3l">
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
                <table className="w-element">
                  <thead className="w-element cmd2wlk">
                    <tr className="w-element cwxgsz">
                      <th className="w-element">Produto</th>
                      <th className="w-element">Marca</th>
                      <th className="w-element">Cód. Fábrica</th>
                      <th className="w-element">Estoque</th>
                      <th className="w-element">Comprar</th>
                      <th className="w-element">Qtd. últ. compra</th>
                      <th className="w-element">Vlr. últ. compra</th>
                      <th className="w-element">Qtd. a comprar</th>
                    </tr>
                  </thead>
                  <tbody className="w-element">
                    {selProducts.map((product) => (
                      <tr
                        key={product.id.toString()}
                        className="w-element cwxgsz c1p2fx3l"
                      >
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <div className="w-row c1ils46z">
                            {product.description}
                          </div>
                        </td>
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <div className="w-row c1ils46z">
                            {product.brand.name}
                          </div>
                        </td>
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <div className="w-row c1ils46z">
                            {product.factoryCode}
                          </div>
                        </td>
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <div className="w-row c1ils46z">
                            {product.productMetric.storage}
                          </div>
                        </td>
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <div className="w-row c1ils46z">
                            {product.productMetric.toBuy}
                          </div>
                        </td>
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <div className="w-row c1ils46z">
                            {product.productMetric.lastBought}
                          </div>
                        </td>
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <div className="w-row c1ils46z">
                            {product.productMetric.lastValueSpend}
                          </div>
                        </td>
                        <td className="w-element c151fdjx cwpsqcj c29fjnd">
                          <Input
                            id={product.productMetric.id.toString()}
                            name="quantity"
                            type="number"
                            onChange={handleForm}
                            value={
                              quoteForms.find(
                                (quotation) =>
                                  quotation.productMetricId ===
                                  product.productMetric.id,
                              )?.quantity
                            }
                            className="w-element w-table"
                          ></Input>
                        </td>
                      </tr>
                    ))}
                    <tr className="w-element"></tr>
                  </tbody>
                </table>
              </div>
            </TabPanel>
            <TabPanel className="w-element w-main cmd2wlk">
              <div className="w-element cxfmyo2 c1vfnlsf cnwfd0r">
                <div className="w-element ck9e0qn c1htkds2 cxfmyo2">
                  <input
                    placeholder="Pesquisar"
                    value={pageSupplier.query}
                    onChange={(e) =>
                      setPageSupplier({
                        ...pageSupplier,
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
                    <circle
                      cx="11"
                      cy="11"
                      r="8"
                      className="w-element"
                    ></circle>
                  </svg>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    setFilter(!filter);
                    setPagination({ ...pagination, page: 0 });
                  }}
                  className="w-elemen w-icon c1p2fx3l"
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
                {loadingSupplier ? (
                  <span className="w-element w-table">
                    <Ring color="#34C759" />
                  </span>
                ) : (
                  <>
                    {filter ? (
                      <table className="w-element c426sgd c1clp6tj">
                        <thead className="w-element cmd2wlk">
                          <tr className="w-element cwxgsz">
                            <th className="w-element cus8xnx">Família</th>
                            <th className="w-element">Fornecedores</th>
                          </tr>
                        </thead>
                        <tbody>
                          {Array.from(
                            Map.groupBy(
                              selProducts,
                              (products) => products.family.id,
                            ),
                            ([id, products]) => ({
                              family: products[0].family,
                              products: products,
                            }),
                          ).map((data) => (
                            <>
                              <tr
                                key={data.family.id.toString()}
                                className="w-element cwxgsz c1p2fx3l"
                              >
                                <td className="w-element c151fdjx cus8xnx c29fjnd">
                                  <button
                                    type="button"
                                    id={data.family.id.toString()}
                                    onClick={handleExpandable}
                                    className="w-element w-row"
                                  >
                                    <svg
                                      aria-hidden="true"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                    >
                                      <path
                                        d="m6 9 6 6 6-6"
                                        className="w-element"
                                      ></path>
                                    </svg>
                                    <span className="w-element w-row c1ils46z">
                                      {data.family.name}
                                    </span>
                                  </button>
                                </td>
                                <td className="w-element c151fdjx c5svwnd">
                                  {(() => {
                                    const quotes = quoteForms.filter(
                                      (quotation) =>
                                        new Set(
                                          data.products.map(
                                            (product) =>
                                              product.productMetric.id,
                                          ),
                                        ).has(quotation.productMetricId),
                                    );
                                    const suppliersRef = [
                                      ...new Set(
                                        quotes.flatMap((quotation) =>
                                          quotation.suppliers.flatMap(
                                            (supplier) => supplier.supplierId,
                                          ),
                                        ),
                                      ),
                                    ];

                                    return (
                                      <Combobox
                                        multiple
                                        value={suppliersRef.map(
                                          (supplier) => supplier,
                                        )}
                                        onChange={(value) =>
                                          handleCombobox(
                                            quotes.map((quotation) =>
                                              quotation.productMetricId.toString(),
                                            ),
                                            value,
                                          )
                                        }
                                      >
                                        <div className="c1ri9088 c1clp6tj">
                                          {suppliersRef.length > 0 && (
                                            <div className="c1xwlf40 c1d3kw4t chckrb8 c1bscqbg">
                                              {suppliersRef.map((supplier) => (
                                                <div
                                                  key={supplier}
                                                  className="w-element w-select-value-multi"
                                                >
                                                  <span className="w-element cwl5cql c9ft7p2">
                                                    {selSuppliers.find((ref) => supplier == ref.id)?.entity.businessName}
                                                  </span>
                                                  <button
                                                    type="button"
                                                    name={supplier}
                                                    data-id={data.products.map(
                                                      (product) =>
                                                        product.productMetric.id.toString(),
                                                    )}
                                                    className="w-element w-select-value-multi"
                                                    onClick={
                                                      handleDeleteCombobox
                                                    }
                                                  >
                                                    <svg
                                                      aria-hidden="true"
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      strokeWidth="2"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      className="w-element c6sdhd8 c6sdf48 lucide lucide-x-icon lucide-x"
                                                    >
                                                      <path
                                                        d="M18 6 6 18"
                                                        className="w-element"
                                                      ></path>
                                                      <path
                                                        d="m6 6 12 12"
                                                        className="w-element"
                                                      ></path>
                                                    </svg>
                                                  </button>
                                                </div>
                                              ))}
                                            </div>
                                          )}
                                          <ComboboxInput
                                            placeholder="Pesquisar"
                                            value={pageSupplier.query}
                                            onChange={(e) =>
                                              setPagination({
                                                ...pageSupplier,
                                                page: 0,
                                                query: e.target.value,
                                              })
                                            }
                                            className={`w-element w-select c1clp6tj chs410s ${
                                              suppliersRef.length > 0 &&
                                              "crrvw54 c1u656n0"
                                            }`}
                                          ></ComboboxInput>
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
                                            className="w-element cx3fugq c10v9x c1t4wgng c2ke4db cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
                                          >
                                            <path
                                              d="m21 21-4.34-4.34"
                                              className="w-element"
                                            ></path>
                                            <circle
                                              cx="11"
                                              cy="11"
                                              r="8"
                                              className="w-element"
                                            ></circle>
                                          </svg>
                                          <ComboboxButton className="w-element w-select-with-input">
                                            <svg
                                              aria-hidden="true"
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="24"
                                              height="24"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              strokeWidth="2"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              className="w-element cx3fugq c1ek0g2j c1t4wgng c10v9x cjbuava c16qm41d lucide lucide-chevron-down-icon lucide-chevron-down"
                                            >
                                              <path
                                                d="m6 9 6 6 6-6"
                                                className="w-element"
                                              ></path>
                                            </svg>
                                          </ComboboxButton>
                                        </div>
                                        <ComboboxOptions
                                          anchor="bottom"
                                          transition
                                          className="w-element w-select"
                                        >
                                          {suppliers.map((supplier) => (
                                            <ComboboxOption
                                              key={supplier.id.toString()}
                                              value={
                                                supplier.id.toString()
                                              }
                                              className="w-option"
                                            >
                                              {supplier.entity.businessName}
                                            </ComboboxOption>
                                          ))}
                                          <span className="w-element cyicih5 c16qm41d">
                                            Mostrando{" "}
                                            {1 +
                                              20 *
                                                pageSupplierH.current_page!}{" "}
                                            a{" "}
                                            {20 * pageSupplierH.current_page! +
                                              pageSupplierH.page_size!}{" "}
                                            de {pageSupplierH.total_elements}{" "}
                                            resultados
                                          </span>
                                        </ComboboxOptions>
                                      </Combobox>
                                    );
                                  })()}
                                </td>
                              </tr>
                              {expandable.includes(
                                data.family.id.toString(),
                              ) ? (
                                <tr className="w-element">
                                  <td
                                    className="w-element c6pnu6h c1xwlf40 cs16dhe"
                                    colSpan={2}
                                  >
                                    <div className="w-element w-expandable-table">
                                      <table className="w-element c426sgd c1clp6tj">
                                        <thead>
                                          <tr className="w-element cwxgsz">
                                            <th className="w-element cus8xnx">
                                              Marca
                                            </th>
                                            <th className="w-element">
                                              Fornecedores
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody className="w-element">
                                          {Array.from(
                                            Map.groupBy(
                                              data.products,
                                              (products) => products.brand.id,
                                            ),
                                            ([id, products]) => ({
                                              brand: products[0].brand,
                                              products: products,
                                            }),
                                          ).map((data) => (
                                            <>
                                              <tr
                                                key={data.brand.id.toString()}
                                                className="w-element cwxgsz c1p2fx3l"
                                              >
                                                <td className="w-element c151fdjx cus8xnx c29fjnd">
                                                  <button
                                                    type="button"
                                                    id={data.brand.id.toString()}
                                                    onClick={handleExpandable}
                                                    className="w-element w-row"
                                                  >
                                                    <svg
                                                      aria-hidden="true"
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      strokeWidth="2"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                                    >
                                                      <path
                                                        d="m6 9 6 6 6-6"
                                                        className="w-element"
                                                      ></path>
                                                    </svg>
                                                    <span className="w-element w-row c1ils46z">
                                                      {data.brand.name}
                                                    </span>
                                                  </button>
                                                </td>
                                                <td className="w-element c151fdjx c5svwnd">
                                                  {(() => {
                                                    const quotes =
                                                      quoteForms.filter(
                                                        (quotation) =>
                                                          new Set(
                                                            data.products.map(
                                                              (product) =>
                                                                product
                                                                  .productMetric
                                                                  .id,
                                                            ),
                                                          ).has(
                                                            quotation.productMetricId,
                                                          ),
                                                      );
                                                    const suppliersRef = [
                                                      ...new Set(
                                                        quotes.flatMap(
                                                          (quotation) =>
                                                            quotation.suppliers.flatMap(
                                                              (supplier) =>
                                                                supplier.supplierId,
                                                            ),
                                                        ),
                                                      ),
                                                    ];

                                                    return (
                                                      <Combobox
                                                        multiple
                                                        value={suppliersRef.map(
                                                          (supplier) =>
                                                            supplier,
                                                        )}
                                                        onChange={(value) =>
                                                          handleCombobox(
                                                            quotes.map(
                                                              (quotation) =>
                                                                quotation.productMetricId.toString(),
                                                            ),
                                                            value,
                                                          )
                                                        }
                                                      >
                                                        <div className="c1ri9088 c1clp6tj">
                                                          {suppliersRef.length >
                                                            0 && (
                                                            <div className="c25dgs2d c1d3kw4t chckrb8 c1bscqbg">
                                                              {suppliersRef.map(
                                                                (supplier) => (
                                                                  <div
                                                                    key={
                                                                      supplier
                                                                    }
                                                                    className="w-element w-select-value-multi c1xwlf40"
                                                                  >
                                                                    <span className="w-element cwl5cql c9ft7p2">
                                                                      {selSuppliers.find((ref) => supplier == ref.id)?.entity.businessName}
                                                                    </span>
                                                                    <button
                                                                      type="button"
                                                                      data-id={data.products.map(
                                                                        (
                                                                          product,
                                                                        ) =>
                                                                          product.productMetric.id.toString(),
                                                                      )}
                                                                      name={
                                                                        supplier
                                                                      }
                                                                      className="w-element w-select-value-multi"
                                                                      onClick={
                                                                        handleDeleteCombobox
                                                                      }
                                                                    >
                                                                      <svg
                                                                        aria-hidden="true"
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        width="24"
                                                                        height="24"
                                                                        viewBox="0 0 24 24"
                                                                        fill="none"
                                                                        stroke="currentColor"
                                                                        strokeWidth="2"
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        className="w-element c6sdhd8 c6sdf48 lucide lucide-x-icon lucide-x"
                                                                      >
                                                                        <path
                                                                          d="M18 6 6 18"
                                                                          className="w-element"
                                                                        ></path>
                                                                        <path
                                                                          d="m6 6 12 12"
                                                                          className="w-element"
                                                                        ></path>
                                                                      </svg>
                                                                    </button>
                                                                  </div>
                                                                ),
                                                              )}
                                                            </div>
                                                          )}
                                                          <ComboboxInput
                                                            placeholder="Pesquisar"
                                                            value={
                                                              pageSupplier.query
                                                            }
                                                            onChange={(e) =>
                                                              setPagination({
                                                                ...pageSupplier,
                                                                page: 0,
                                                                query:
                                                                  e.target
                                                                    .value,
                                                              })
                                                            }
                                                            className={`w-element w-select c1clp6tj chs410s c25dgs2d ${
                                                              suppliersRef.length >
                                                                0 &&
                                                              "crrvw54 c1u656n0"
                                                            }`}
                                                          ></ComboboxInput>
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
                                                            className="w-element cx3fugq c10v9x c1t4wgng c2ke4db cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
                                                          >
                                                            <path
                                                              d="m21 21-4.34-4.34"
                                                              className="w-element"
                                                            ></path>
                                                            <circle
                                                              cx="11"
                                                              cy="11"
                                                              r="8"
                                                              className="w-element"
                                                            ></circle>
                                                          </svg>
                                                          <ComboboxButton className="w-element w-select-with-input">
                                                            <svg
                                                              aria-hidden="true"
                                                              xmlns="http://www.w3.org/2000/svg"
                                                              width="24"
                                                              height="24"
                                                              viewBox="0 0 24 24"
                                                              fill="none"
                                                              stroke="currentColor"
                                                              strokeWidth="2"
                                                              strokeLinecap="round"
                                                              strokeLinejoin="round"
                                                              className="w-element cx3fugq c1ek0g2j c1t4wgng c10v9x cjbuava c16qm41d lucide lucide-chevron-down-icon lucide-chevron-down"
                                                            >
                                                              <path
                                                                d="m6 9 6 6 6-6"
                                                                className="w-element"
                                                              ></path>
                                                            </svg>
                                                          </ComboboxButton>
                                                        </div>
                                                        <ComboboxOptions
                                                          anchor="bottom"
                                                          transition
                                                          className="w-element w-select c25dgs2d"
                                                        >
                                                          {suppliers.map(
                                                            (supplier) => (
                                                              <ComboboxOption
                                                                key={supplier.id.toString()}
                                                                value={
                                                                  supplier.id.toString()
                                                                }
                                                                className="w-option"
                                                              >
                                                                {
                                                                  supplier
                                                                    .entity
                                                                    .businessName
                                                                }
                                                              </ComboboxOption>
                                                            ),
                                                          )}
                                                          <span className="w-element cyicih5 c16qm41d">
                                                            Mostrando{" "}
                                                            {1 +
                                                              20 *
                                                                pageSupplierH.current_page!}{" "}
                                                            a{" "}
                                                            {20 *
                                                              pageSupplierH.current_page! +
                                                              pageSupplierH.page_size!}{" "}
                                                            de{" "}
                                                            {
                                                              pageSupplierH.total_elements
                                                            }{" "}
                                                            resultados
                                                          </span>
                                                        </ComboboxOptions>
                                                      </Combobox>
                                                    );
                                                  })()}
                                                </td>
                                              </tr>
                                              {expandable.includes(
                                                data.brand.id.toString(),
                                              ) ? (
                                                <tr className="w-element">
                                                  <td
                                                    className="w-element c6pnu6h c25dgs2d cs16dhe"
                                                    colSpan={2}
                                                  >
                                                    <div className="w-element w-expandable-table">
                                                      <table className="w-element c426sgd c1clp6tj">
                                                        <thead>
                                                          <tr className="w-element cwxgsz">
                                                            <th className="w-element cus8xnx">
                                                              Produto
                                                            </th>
                                                            <th className="w-element">
                                                              Fornecedores
                                                            </th>
                                                          </tr>
                                                        </thead>
                                                        <tbody className="w-element">
                                                          {data.products.map(
                                                            (product) => (
                                                              <tr
                                                                key={product.id.toString()}
                                                                className="w-element cwxgsz"
                                                              >
                                                                <td className="w-element c151fdjx cus8xnx c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product.description
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx c5svwnd">
                                                                  {(() => {
                                                                    const quotation =
                                                                      quoteForms.find(
                                                                        (
                                                                          quotation,
                                                                        ) =>
                                                                          quotation.productMetricId ===
                                                                          product
                                                                            .productMetric
                                                                            .id,
                                                                      );
                                                                    return (
                                                                      <Combobox
                                                                        multiple
                                                                        value={quotation?.suppliers.map(
                                                                          (
                                                                            ref,
                                                                          ) =>
                                                                            ref.supplierId,
                                                                        )}
                                                                        onChange={(
                                                                          value,
                                                                        ) =>
                                                                          handleCombobox(
                                                                            [
                                                                              quotation?.productMetricId.toString() ??
                                                                                "",
                                                                            ],
                                                                            value,
                                                                          )
                                                                        }
                                                                      >
                                                                        <div className="c1ri9088 c1clp6tj">
                                                                          {(quotation
                                                                            ?.suppliers
                                                                            .length ??
                                                                            0) >
                                                                            0 && (
                                                                            <div className="c1d3kw4t chckrb8 c1bscqbg cmd2wlk">
                                                                              {quotation?.suppliers.map(
                                                                                (
                                                                                  ref,
                                                                                ) => (
                                                                                  <div
                                                                                    key={
                                                                                      ref.supplierId
                                                                                    }
                                                                                    className="w-element w-select-value-multi c25dgs2d"
                                                                                  >
                                                                                    <span className="w-element cwl5cql c9ft7p2">
                                                                                      {
                                                                                        selSuppliers.find((supplier) => ref.supplierId == supplier.id)?.entity.businessName
                                                                                      }
                                                                                    </span>
                                                                                    <button
                                                                                      type="button"
                                                                                      data-id={product.productMetric.id.toString()}
                                                                                      name={
                                                                                        ref.supplierId
                                                                                      }
                                                                                      className="w-element w-select-value-multi"
                                                                                      onClick={
                                                                                        handleDeleteCombobox
                                                                                      }
                                                                                    >
                                                                                      <svg
                                                                                        aria-hidden="true"
                                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                                        width="24"
                                                                                        height="24"
                                                                                        viewBox="0 0 24 24"
                                                                                        fill="none"
                                                                                        stroke="currentColor"
                                                                                        strokeWidth="2"
                                                                                        strokeLinecap="round"
                                                                                        strokeLinejoin="round"
                                                                                        className="w-element c6sdhd8 c6sdf48 lucide lucide-x-icon lucide-x"
                                                                                      >
                                                                                        <path
                                                                                          d="M18 6 6 18"
                                                                                          className="w-element"
                                                                                        ></path>
                                                                                        <path
                                                                                          d="m6 6 12 12"
                                                                                          className="w-element"
                                                                                        ></path>
                                                                                      </svg>
                                                                                    </button>
                                                                                  </div>
                                                                                ),
                                                                              )}
                                                                            </div>
                                                                          )}
                                                                          <ComboboxInput
                                                                            placeholder="Pesquisar"
                                                                            value={
                                                                              pageSupplier.query
                                                                            }
                                                                            onChange={(
                                                                              e,
                                                                            ) =>
                                                                              setPagination(
                                                                                {
                                                                                  ...pageSupplier,
                                                                                  page: 0,
                                                                                  query:
                                                                                    e
                                                                                      .target
                                                                                      .value,
                                                                                },
                                                                              )
                                                                            }
                                                                            className={`w-element w-select c1clp6tj chs410s cmd2wlk ${
                                                                              (quotation
                                                                                ?.suppliers
                                                                                ?.length ??
                                                                                0) >
                                                                                0 &&
                                                                              "crrvw54 c1u656n0"
                                                                            }`}
                                                                          ></ComboboxInput>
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
                                                                            className="w-element cx3fugq c10v9x c1t4wgng c2ke4db cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
                                                                          >
                                                                            <path
                                                                              d="m21 21-4.34-4.34"
                                                                              className="w-element"
                                                                            ></path>
                                                                            <circle
                                                                              cx="11"
                                                                              cy="11"
                                                                              r="8"
                                                                              className="w-element"
                                                                            ></circle>
                                                                          </svg>
                                                                          <ComboboxButton className="w-element w-select-with-input">
                                                                            <svg
                                                                              aria-hidden="true"
                                                                              xmlns="http://www.w3.org/2000/svg"
                                                                              width="24"
                                                                              height="24"
                                                                              viewBox="0 0 24 24"
                                                                              fill="none"
                                                                              stroke="currentColor"
                                                                              strokeWidth="2"
                                                                              strokeLinecap="round"
                                                                              strokeLinejoin="round"
                                                                              className="w-element cx3fugq c1ek0g2j c1t4wgng c10v9x cjbuava c16qm41d lucide lucide-chevron-down-icon lucide-chevron-down"
                                                                            >
                                                                              <path
                                                                                d="m6 9 6 6 6-6"
                                                                                className="w-element"
                                                                              ></path>
                                                                            </svg>
                                                                          </ComboboxButton>
                                                                        </div>
                                                                        <ComboboxOptions
                                                                          anchor="bottom"
                                                                          transition
                                                                          className="w-element w-select cmd2wlk"
                                                                        >
                                                                          {suppliers.map(
                                                                            (
                                                                              supplier,
                                                                            ) => (
                                                                              <ComboboxOption
                                                                                key={supplier.id.toString()}
                                                                                value={
                                                                                  supplier.id.toString()
                                                                                }
                                                                                className="w-option"
                                                                              >
                                                                                {
                                                                                  supplier
                                                                                    .entity
                                                                                    .businessName
                                                                                }
                                                                              </ComboboxOption>
                                                                            ),
                                                                          )}
                                                                          <span className="w-element cyicih5 c16qm41d">
                                                                            Mostrando{" "}
                                                                            {1 +
                                                                              20 *
                                                                                pageSupplierH.current_page!}{" "}
                                                                            a{" "}
                                                                            {20 *
                                                                              pageSupplierH.current_page! +
                                                                              pageSupplierH.page_size!}{" "}
                                                                            de{" "}
                                                                            {
                                                                              pageSupplierH.total_elements
                                                                            }{" "}
                                                                            resultados
                                                                          </span>
                                                                        </ComboboxOptions>
                                                                      </Combobox>
                                                                    );
                                                                  })()}
                                                                </td>
                                                              </tr>
                                                            ),
                                                          )}
                                                        </tbody>
                                                      </table>
                                                    </div>
                                                  </td>
                                                </tr>
                                              ) : (
                                                <></>
                                              )}
                                            </>
                                          ))}
                                          <tr className="w-element"></tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </td>
                                </tr>
                              ) : (
                                <></>
                              )}
                            </>
                          ))}
                          <tr className="w-element"></tr>
                        </tbody>
                      </table>
                    ) : (
                      <table className="w-element c426sgd c1clp6tj">
                        <thead className="w-element cmd2wlk">
                          <tr className="w-element cwxgsz">
                            <th className="w-element cus8xnx">Marca</th>
                            <th className="w-element">Fornecedores</th>
                          </tr>
                        </thead>
                        <tbody>
                          {Array.from(
                            Map.groupBy(
                              selProducts,
                              (products) => products.brand.id,
                            ),
                            ([id, products]) => ({
                              brand: products[0].brand,
                              products: products,
                            }),
                          ).map((data) => (
                            <>
                              <tr
                                key={data.brand.id.toString()}
                                className="w-element cwxgsz c1p2fx3l"
                              >
                                <td className="w-element c151fdjx cus8xnx c29fjnd">
                                  <button
                                    type="button"
                                    id={data.brand.id.toString()}
                                    onClick={handleExpandable}
                                    className="w-element w-row"
                                  >
                                    <svg
                                      aria-hidden="true"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                    >
                                      <path
                                        d="m6 9 6 6 6-6"
                                        className="w-element"
                                      ></path>
                                    </svg>
                                    <span className="w-element w-row c1ils46z">
                                      {data.brand.name}
                                    </span>
                                  </button>
                                </td>
                                <td className="w-element c151fdjx c5svwnd">
                                  {(() => {
                                    const quotes = quoteForms.filter(
                                      (quotation) =>
                                        new Set(
                                          data.products.map(
                                            (product) =>
                                              product.productMetric.id,
                                          ),
                                        ).has(quotation.productMetricId),
                                    );
                                    const suppliersRef = [
                                      ...new Set(
                                        quotes.flatMap((quotation) =>
                                          quotation.suppliers.flatMap(
                                            (supplier) => supplier.supplierId,
                                          ),
                                        ),
                                      ),
                                    ];

                                    return (
                                      <Combobox
                                        multiple
                                        value={suppliersRef.map(
                                          (supplier) => supplier,
                                        )}
                                        onChange={(value) =>
                                          handleCombobox(
                                            quotes.map((quotation) =>
                                              quotation.productMetricId.toString(),
                                            ),
                                            value,
                                          )
                                        }
                                      >
                                        <div className="c1ri9088 c1clp6tj">
                                          {suppliersRef.length > 0 && (
                                            <div className="c1xwlf40 c1d3kw4t chckrb8 c1bscqbg">
                                              {suppliersRef.map((supplier) => (
                                                <div
                                                  key={supplier}
                                                  className="w-element w-select-value-multi"
                                                >
                                                  <span className="w-element cwl5cql c9ft7p2">
                                                    {selSuppliers.find((sel) => supplier == sel.id)?.entity.businessName}
                                                  </span>
                                                  <button
                                                    type="button"
                                                    name={supplier}
                                                    data-id={data.products.map(
                                                      (product) =>
                                                        product.productMetric.id.toString(),
                                                    )}
                                                    className="w-element w-select-value-multi"
                                                    onClick={
                                                      handleDeleteCombobox
                                                    }
                                                  >
                                                    <svg
                                                      aria-hidden="true"
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      strokeWidth="2"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      className="w-element c6sdhd8 c6sdf48 lucide lucide-x-icon lucide-x"
                                                    >
                                                      <path
                                                        d="M18 6 6 18"
                                                        className="w-element"
                                                      ></path>
                                                      <path
                                                        d="m6 6 12 12"
                                                        className="w-element"
                                                      ></path>
                                                    </svg>
                                                  </button>
                                                </div>
                                              ))}
                                            </div>
                                          )}
                                          <ComboboxInput
                                            placeholder="Pesquisar"
                                            value={pageSupplier.query}
                                            onChange={(e) =>
                                              setPagination({
                                                ...pageSupplier,
                                                page: 0,
                                                query: e.target.value,
                                              })
                                            }
                                            className={`w-element w-select c1clp6tj chs410s ${
                                              suppliersRef.length > 0 &&
                                              "crrvw54 c1u656n0"
                                            }`}
                                          ></ComboboxInput>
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
                                            className="w-element cx3fugq c10v9x c1t4wgng c2ke4db cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
                                          >
                                            <path
                                              d="m21 21-4.34-4.34"
                                              className="w-element"
                                            ></path>
                                            <circle
                                              cx="11"
                                              cy="11"
                                              r="8"
                                              className="w-element"
                                            ></circle>
                                          </svg>
                                          <ComboboxButton className="w-element w-select-with-input">
                                            <svg
                                              aria-hidden="true"
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="24"
                                              height="24"
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              strokeWidth="2"
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              className="w-element cx3fugq c1ek0g2j c1t4wgng c10v9x cjbuava c16qm41d lucide lucide-chevron-down-icon lucide-chevron-down"
                                            >
                                              <path
                                                d="m6 9 6 6 6-6"
                                                className="w-element"
                                              ></path>
                                            </svg>
                                          </ComboboxButton>
                                        </div>
                                        <ComboboxOptions
                                          anchor="bottom"
                                          transition
                                          className="w-element w-select"
                                        >
                                          {suppliers.map((supplier) => (
                                            <ComboboxOption
                                              key={supplier.id.toString()}
                                              value={
                                                supplier.id.toString()
                                              }
                                              className="w-option"
                                            >
                                              {supplier.entity.businessName}
                                            </ComboboxOption>
                                          ))}
                                          <span className="w-element cyicih5 c16qm41d">
                                            Mostrando{" "}
                                            {1 +
                                              20 *
                                                pageSupplierH.current_page!}{" "}
                                            a{" "}
                                            {20 * pageSupplierH.current_page! +
                                              pageSupplierH.page_size!}{" "}
                                            de {pageSupplierH.total_elements}{" "}
                                            resultados
                                          </span>
                                        </ComboboxOptions>
                                      </Combobox>
                                    );
                                  })()}
                                </td>
                              </tr>
                              {expandable.includes(data.brand.id.toString()) ? (
                                <tr className="w-element">
                                  <td
                                    className="w-element c6pnu6h c1xwlf40 cs16dhe"
                                    colSpan={2}
                                  >
                                    <div className="w-element w-expandable-table">
                                      <table className="w-element c426sgd c1clp6tj">
                                        <thead>
                                          <tr className="w-element cwxgsz">
                                            <th className="w-element cus8xnx">
                                              Família
                                            </th>
                                            <th className="w-element">
                                              Fornecedores
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody className="w-element">
                                          {Array.from(
                                            Map.groupBy(
                                              data.products,
                                              (products) => products.family.id,
                                            ),
                                            ([id, products]) => ({
                                              family: products[0].family,
                                              products: products,
                                            }),
                                          ).map((data) => (
                                            <>
                                              <tr
                                                key={data.family.id.toString()}
                                                className="w-element cwxgsz c1p2fx3l"
                                              >
                                                <td className="w-element c151fdjx cus8xnx c29fjnd">
                                                  <button
                                                    type="button"
                                                    id={data.family.id.toString()}
                                                    onClick={handleExpandable}
                                                    className="w-element w-row"
                                                  >
                                                    <svg
                                                      aria-hidden="true"
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      width="24"
                                                      height="24"
                                                      viewBox="0 0 24 24"
                                                      fill="none"
                                                      stroke="currentColor"
                                                      strokeWidth="2"
                                                      strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      className="w-element cooou2o c1s3dsbx lucide lucide-chevron-down-icon lucide-chevron-down"
                                                    >
                                                      <path
                                                        d="m6 9 6 6 6-6"
                                                        className="w-element"
                                                      ></path>
                                                    </svg>
                                                    <span className="w-element w-row c1ils46z">
                                                      {data.family.name}
                                                    </span>
                                                  </button>
                                                </td>
                                                <td className="w-element c151fdjx c5svwnd">
                                                  {(() => {
                                                    const quotes =
                                                      quoteForms.filter(
                                                        (quotation) =>
                                                          new Set(
                                                            data.products.map(
                                                              (product) =>
                                                                product
                                                                  .productMetric
                                                                  .id,
                                                            ),
                                                          ).has(
                                                            quotation.productMetricId,
                                                          ),
                                                      );
                                                    const suppliersRef = [
                                                      ...new Set(
                                                        quotes.flatMap(
                                                          (quotation) =>
                                                            quotation.suppliers.flatMap(
                                                              (supplier) =>
                                                                supplier.supplierId,
                                                            ),
                                                        ),
                                                      ),
                                                    ];

                                                    return (
                                                      <Combobox
                                                        multiple
                                                        value={suppliersRef.map(
                                                          (supplier) =>
                                                            supplier,
                                                        )}
                                                        onChange={(value) =>
                                                          handleCombobox(
                                                            quotes.map(
                                                              (quotation) =>
                                                                quotation.productMetricId.toString(),
                                                            ),
                                                            value,
                                                          )
                                                        }
                                                      >
                                                        <div className="c1ri9088 c1clp6tj">
                                                          {suppliersRef.length >
                                                            0 && (
                                                            <div className="c25dgs2d c1d3kw4t chckrb8 c1bscqbg">
                                                              {suppliersRef.map(
                                                                (supplier) => (
                                                                  <div
                                                                    key={
                                                                      supplier
                                                                    }
                                                                    className="w-element w-select-value-multi c1xwlf40"
                                                                  >
                                                                    <span className="w-element cwl5cql c9ft7p2">
                                                                      {selSuppliers.find((sel) => supplier == sel.id)?.entity.businessName}
                                                                    </span>
                                                                    <button
                                                                      type="button"
                                                                      data-id={data.products.map(
                                                                        (
                                                                          product,
                                                                        ) =>
                                                                          product.productMetric.id.toString(),
                                                                      )}
                                                                      name={
                                                                        supplier
                                                                      }
                                                                      className="w-element w-select-value-multi"
                                                                      onClick={
                                                                        handleDeleteCombobox
                                                                      }
                                                                    >
                                                                      <svg
                                                                        aria-hidden="true"
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        width="24"
                                                                        height="24"
                                                                        viewBox="0 0 24 24"
                                                                        fill="none"
                                                                        stroke="currentColor"
                                                                        strokeWidth="2"
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        className="w-element c6sdhd8 c6sdf48 lucide lucide-x-icon lucide-x"
                                                                      >
                                                                        <path
                                                                          d="M18 6 6 18"
                                                                          className="w-element"
                                                                        ></path>
                                                                        <path
                                                                          d="m6 6 12 12"
                                                                          className="w-element"
                                                                        ></path>
                                                                      </svg>
                                                                    </button>
                                                                  </div>
                                                                ),
                                                              )}
                                                            </div>
                                                          )}
                                                          <ComboboxInput
                                                            placeholder="Pesquisar"
                                                            value={
                                                              pageSupplier.query
                                                            }
                                                            onChange={(e) =>
                                                              setPagination({
                                                                ...pageSupplier,
                                                                page: 0,
                                                                query:
                                                                  e.target
                                                                    .value,
                                                              })
                                                            }
                                                            className={`w-element w-select c1clp6tj chs410s c25dgs2d ${
                                                              suppliersRef.length >
                                                                0 &&
                                                              "crrvw54 c1u656n0"
                                                            }`}
                                                          ></ComboboxInput>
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
                                                            className="w-element cx3fugq c10v9x c1t4wgng c2ke4db cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
                                                          >
                                                            <path
                                                              d="m21 21-4.34-4.34"
                                                              className="w-element"
                                                            ></path>
                                                            <circle
                                                              cx="11"
                                                              cy="11"
                                                              r="8"
                                                              className="w-element"
                                                            ></circle>
                                                          </svg>
                                                          <ComboboxButton className="w-element w-select-with-input">
                                                            <svg
                                                              aria-hidden="true"
                                                              xmlns="http://www.w3.org/2000/svg"
                                                              width="24"
                                                              height="24"
                                                              viewBox="0 0 24 24"
                                                              fill="none"
                                                              stroke="currentColor"
                                                              strokeWidth="2"
                                                              strokeLinecap="round"
                                                              strokeLinejoin="round"
                                                              className="w-element cx3fugq c1ek0g2j c1t4wgng c10v9x cjbuava c16qm41d lucide lucide-chevron-down-icon lucide-chevron-down"
                                                            >
                                                              <path
                                                                d="m6 9 6 6 6-6"
                                                                className="w-element"
                                                              ></path>
                                                            </svg>
                                                          </ComboboxButton>
                                                        </div>
                                                        <ComboboxOptions
                                                          anchor="bottom"
                                                          transition
                                                          className="w-element w-select c25dgs2d"
                                                        >
                                                          {suppliers.map(
                                                            (supplier) => (
                                                              <ComboboxOption
                                                                key={supplier.id.toString()}
                                                                value={
                                                                  supplier.id.toString()
                                                                }
                                                                className="w-option"
                                                              >
                                                                {
                                                                  supplier
                                                                    .entity
                                                                    .businessName
                                                                }
                                                              </ComboboxOption>
                                                            ),
                                                          )}
                                                          <span className="w-element cyicih5 c16qm41d">
                                                            Mostrando{" "}
                                                            {1 +
                                                              20 *
                                                                pageSupplierH.current_page!}{" "}
                                                            a{" "}
                                                            {20 *
                                                              pageSupplierH.current_page! +
                                                              pageSupplierH.page_size!}{" "}
                                                            de{" "}
                                                            {
                                                              pageSupplierH.total_elements
                                                            }{" "}
                                                            resultados
                                                          </span>
                                                        </ComboboxOptions>
                                                      </Combobox>
                                                    );
                                                  })()}
                                                </td>
                                              </tr>
                                              {expandable.includes(
                                                data.family.id.toString(),
                                              ) ? (
                                                <tr className="w-element">
                                                  <td
                                                    className="w-element c6pnu6h c25dgs2d cs16dhe"
                                                    colSpan={2}
                                                  >
                                                    <div className="w-element w-expandable-table">
                                                      <table className="w-element c426sgd c1clp6tj">
                                                        <thead>
                                                          <tr className="w-element cwxgsz">
                                                            <th className="w-element cus8xnx">
                                                              Produto
                                                            </th>
                                                            <th className="w-element">
                                                              Fornecedores
                                                            </th>
                                                          </tr>
                                                        </thead>
                                                        <tbody className="w-element">
                                                          {data.products.map(
                                                            (product) => (
                                                              <tr
                                                                key={product.id.toString()}
                                                                className="w-element cwxgsz"
                                                              >
                                                                <td className="w-element c151fdjx cus8xnx c29fjnd">
                                                                  <div className="w-row c1ils46z">
                                                                    {
                                                                      product.description
                                                                    }
                                                                  </div>
                                                                </td>
                                                                <td className="w-element c151fdjx c5svwnd">
                                                                  {(() => {
                                                                    const quotation =
                                                                      quoteForms.find(
                                                                        (
                                                                          quotation,
                                                                        ) =>
                                                                          quotation.productMetricId ===
                                                                          product
                                                                            .productMetric
                                                                            .id,
                                                                      );
                                                                    return (
                                                                      <Combobox
                                                                        multiple
                                                                        value={quotation?.suppliers.map(
                                                                          (
                                                                            ref,
                                                                          ) =>
                                                                            ref.supplierId,
                                                                        )}
                                                                        onChange={(
                                                                          value,
                                                                        ) =>
                                                                          handleCombobox(
                                                                            [
                                                                              quotation?.productMetricId.toString() ??
                                                                                "",
                                                                            ],
                                                                            value,
                                                                          )
                                                                        }
                                                                      >
                                                                        <div className="c1ri9088 c1clp6tj">
                                                                          {(quotation
                                                                            ?.suppliers
                                                                            .length ??
                                                                            0) >
                                                                            0 && (
                                                                            <div className="c1d3kw4t chckrb8 c1bscqbg cmd2wlk">
                                                                              {quotation?.suppliers.map(
                                                                                (
                                                                                  ref,
                                                                                ) => (
                                                                                  <div
                                                                                    key={
                                                                                      ref.supplierId
                                                                                    }
                                                                                    className="w-element w-select-value-multi c25dgs2d"
                                                                                  >
                                                                                    <span className="w-element cwl5cql c9ft7p2">
                                                                                      {                                                                                    
                                                                                        selSuppliers.find((supplier) => ref.supplierId == supplier.id)?.entity.businessName
                                                                                      }
                                                                                    </span>
                                                                                    <button
                                                                                      type="button"
                                                                                      data-id={product.productMetric.id.toString()}
                                                                                      name={
                                                                                        ref.supplierId
                                                                                      }
                                                                                      className="w-element w-select-value-multi"
                                                                                      onClick={
                                                                                        handleDeleteCombobox
                                                                                      }
                                                                                    >
                                                                                      <svg
                                                                                        aria-hidden="true"
                                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                                        width="24"
                                                                                        height="24"
                                                                                        viewBox="0 0 24 24"
                                                                                        fill="none"
                                                                                        stroke="currentColor"
                                                                                        strokeWidth="2"
                                                                                        strokeLinecap="round"
                                                                                        strokeLinejoin="round"
                                                                                        className="w-element c6sdhd8 c6sdf48 lucide lucide-x-icon lucide-x"
                                                                                      >
                                                                                        <path
                                                                                          d="M18 6 6 18"
                                                                                          className="w-element"
                                                                                        ></path>
                                                                                        <path
                                                                                          d="m6 6 12 12"
                                                                                          className="w-element"
                                                                                        ></path>
                                                                                      </svg>
                                                                                    </button>
                                                                                  </div>
                                                                                ),
                                                                              )}
                                                                            </div>
                                                                          )}
                                                                          <ComboboxInput
                                                                            placeholder="Pesquisar"
                                                                            value={
                                                                              pageSupplier.query
                                                                            }
                                                                            onChange={(
                                                                              e,
                                                                            ) =>
                                                                              setPagination(
                                                                                {
                                                                                  ...pageSupplier,
                                                                                  page: 0,
                                                                                  query:
                                                                                    e
                                                                                      .target
                                                                                      .value,
                                                                                },
                                                                              )
                                                                            }
                                                                            className={`w-element w-select c1clp6tj chs410s cmd2wlk ${
                                                                              (quotation
                                                                                ?.suppliers
                                                                                ?.length ??
                                                                                0) >
                                                                                0 &&
                                                                              "crrvw54 c1u656n0"
                                                                            }`}
                                                                          ></ComboboxInput>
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
                                                                            className="w-element cx3fugq c10v9x c1t4wgng c2ke4db cjbuava c7c7ugw c16qm41d lucide lucide-search-icon lucide-search"
                                                                          >
                                                                            <path
                                                                              d="m21 21-4.34-4.34"
                                                                              className="w-element"
                                                                            ></path>
                                                                            <circle
                                                                              cx="11"
                                                                              cy="11"
                                                                              r="8"
                                                                              className="w-element"
                                                                            ></circle>
                                                                          </svg>
                                                                          <ComboboxButton className="w-element w-select-with-input">
                                                                            <svg
                                                                              aria-hidden="true"
                                                                              xmlns="http://www.w3.org/2000/svg"
                                                                              width="24"
                                                                              height="24"
                                                                              viewBox="0 0 24 24"
                                                                              fill="none"
                                                                              stroke="currentColor"
                                                                              strokeWidth="2"
                                                                              strokeLinecap="round"
                                                                              strokeLinejoin="round"
                                                                              className="w-element cx3fugq c1ek0g2j c1t4wgng c10v9x cjbuava c16qm41d lucide lucide-chevron-down-icon lucide-chevron-down"
                                                                            >
                                                                              <path
                                                                                d="m6 9 6 6 6-6"
                                                                                className="w-element"
                                                                              ></path>
                                                                            </svg>
                                                                          </ComboboxButton>
                                                                        </div>
                                                                        <ComboboxOptions
                                                                          anchor="bottom"
                                                                          transition
                                                                          className="w-element w-select cmd2wlk"
                                                                        >
                                                                          {suppliers.map(
                                                                            (
                                                                              supplier,
                                                                            ) => (
                                                                              <ComboboxOption
                                                                                key={supplier.id.toString()}
                                                                                value={
                                                                                  supplier.id.toString()
                                                                                }
                                                                                className="w-option"
                                                                              >
                                                                                {
                                                                                  supplier
                                                                                    .entity
                                                                                    .businessName
                                                                                }
                                                                              </ComboboxOption>
                                                                            ),
                                                                          )}
                                                                          <span className="w-element cyicih5 c16qm41d">
                                                                            Mostrando{" "}
                                                                            {1 +
                                                                              20 *
                                                                                pageSupplierH.current_page!}{" "}
                                                                            a{" "}
                                                                            {20 *
                                                                              pageSupplierH.current_page! +
                                                                              pageSupplierH.page_size!}{" "}
                                                                            de{" "}
                                                                            {
                                                                              pageSupplierH.total_elements
                                                                            }{" "}
                                                                            resultados
                                                                          </span>
                                                                        </ComboboxOptions>
                                                                      </Combobox>
                                                                    );
                                                                  })()}
                                                                </td>
                                                              </tr>
                                                            ),
                                                          )}
                                                        </tbody>
                                                      </table>
                                                    </div>
                                                  </td>
                                                </tr>
                                              ) : (
                                                <></>
                                              )}
                                            </>
                                          ))}
                                          <tr className="w-element"></tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </td>
                                </tr>
                              ) : (
                                <></>
                              )}
                            </>
                          ))}
                          <tr className="w-element"></tr>
                        </tbody>
                      </table>
                    )}{" "}
                  </>
                )}
              </div>
            </TabPanel>
            <TabPanel className="w-element w-main-row">
              <div className="w-element w-main-simple cmd2wlk c17lvbd0">
                <div className="w-element cxfmyo2 c1vfnlsf cnwfd0r">
                  <div className="w-element ck9e0qn c1htkds2 cxfmyo2">
                    <input
                      placeholder="Pesquisar"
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
                      <circle
                        cx="11"
                        cy="11"
                        r="8"
                        className="w-element"
                      ></circle>
                    </svg>
                  </div>
                  <button type="button" className="w-elemen w-icon c1p2fx3l">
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
                  <table className="w-element">
                    <thead className="w-element cmd2wlk">
                      <tr className="w-element cwxgsz">
                        <td className="w-element c1lc1c7t c1qj14bj">
                          <div className="cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql cwxgsz">
                            <input
                              id="main-checkbox"
                              type="checkbox"
                              checked={
                                checkSupplier.length === selSuppliers.length
                              }
                              onChange={handleCheckSupplier}
                              className="w-element w-checkbox"
                            />
                          </div>
                        </td>
                        <th className="w-element">Fornecedores</th>
                        <th className="w-element">CPF/CNPJ</th>
                        <th className="w-element">Modelo de Mensagem</th>
                      </tr>
                    </thead>
                    <tbody className="w-element">
                      {selSuppliers.map((supplier) => (
                        <tr className="w-element cwxgsz c1p2fx3l">
                          <td className="w-element c1lc1c7t c1qj14bj">
                            <div className="w-element cxfmyo2 c1hmfqf2 c1qq6zm2 cwl5cql">
                              <input
                                id={supplier.id.toString()}
                                type="checkbox"
                                checked={checkSupplier.includes(
                                  supplier.id.toString(),
                                )}
                                value={supplier.id.toString()}
                                onChange={handleCheckSupplier}
                                className="w-element w-checkbox"
                              />
                            </div>
                          </td>
                          <td className="w-element c151fdjx cwpsqcj c29fjnd">
                            <div className="w-row c1ils46z">
                              {supplier.entity.businessName}
                            </div>
                          </td>
                          <td className="w-element c151fdjx cwpsqcj c29fjnd">
                            <div className="w-row c1ils46z">
                              {"cnpj" in supplier.entity
                                ? maskCnpj(supplier.entity?.cnpj)
                                : maskCpf(supplier.entity?.cpf)}
                            </div>
                          </td>
                          <td className="w-element c151fdjx cwpsqcj c29fjnd">
                            <div className="w-row c1ils46z">
                              {
                                quoteForms
                                  .flatMap((quotation) => quotation.suppliers)
                                  .find(
                                    (ref) =>
                                      ref.supplierId ===
                                      supplier.id.toString(),
                                  )?.messageModel
                              }
                            </div>
                          </td>
                        </tr>
                      ))}
                      <tr className="w-element"></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="w-element w-main-simple cmd2wlk c17lvbd0 c1jjh7u3">
                <span className="czmubw1 czii5ua c4zyb2x c1ev4an9">
                  Modelos de Mensagem
                </span>
                {loadingTemplate ? (
                  <span className="w-element w-table">
                    <Ring color="#34C759" />
                  </span>
                ) : (
                  <div className="w-element w-list">
                    {templates.map((template) => (
                      <Button
                        id={template.name}
                        type="button"
                        className="w-element"
                        onClick={handleMessageModel}
                      >
                        <span className="w-element w-radio-field c1xwlf40 c1hsujpy">
                          <div className="w-element w-radio-field cmd2wlk">
                            <p className="w-element c1ils46z c1kkwlee">
                              {template.components.map(
                                (component) => component.text,
                              )}
                            </p>
                            <span className="w-element c9ft7p2 c1t4wgng c1ek0g2j cx3fugq">
                              {template.name}
                            </span>
                          </div>
                        </span>
                      </Button>
                    ))}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={saving}
                  className="w-element w-submit"
                >
                  {saving ? (
                    <Ring size={20} stroke={3} color="#ffffff" />
                  ) : (
                    "Salvar"
                  )}
                </button>
              </div>
            </TabPanel>
          </TabPanels>
        </TabGroup>
      </form>
    </div>
  );
};

export default CreateQuotes;
