import {
  Button,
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
  Fragment,
  MouseEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import Send from "../../../assets/send.svg";
import Filter from "../../components/filter.button";
import Pagination from "../../components/pagination.component";
import SearchBar from "../../components/search-bar.input";
import { useConfirmationModalContext } from "../../confirmation.modal";
import { useNavbarContext } from "../../navbar";
import BrandService from "../../services/brands.service";
import FamiliesService from "../../services/families.service";
import QuotesService from "../../services/quotes.service";
import SupplierService from "../../services/supplier.service";
import TemplateService from "../../services/templates.service";
import ResponseBrandsDTO from "../../types/brands/response-brands.dto";
import ResponseFamilyDTO from "../../types/families/response-family.dto";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";
import ResponseProductDTO from "../../types/products/response-product.dto";
import RequestQuotationItemDTO from "../../types/quotes/request-quotation-item.dto";
import ResponseSupplierDTO from "../../types/suppliers/response-supplier.dto";
import ResponseTemplateDTO from "../../types/templates/response-template.dto";
import { getUser } from "../../user.provider";
import BrandProduct from "./utils/brand-product.table";
import BrandSupplier from "./utils/brand-supplier.table";
import FamilyProduct from "./utils/family-product.table";
import FamilySupplier from "./utils/family-supplier.table";
import SelectModel from "./utils/select-model.table";
import SelectProduct from "./utils/select-product.table";

const CreateQuotes: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const { setProps } = useNavbarContext();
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
  const [quoteForms, setQuoteForms] = useState<RequestQuotationItemDTO[]>([]);
  const [pageSupplier, setPageSupplier] = useState<PaginationRequest>({});
  const [pageSupplierH, setPageSupplierH] = useState<PaginationHeader>({});
  const [pagination, setPagination] = useState<PaginationRequest>({});
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});

  useEffect(
    () =>
      setProps(() => ({
        title: "Cotação",
      })),
    [setProps],
  );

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
                title: "ERRO",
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
                title: "ERRO",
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
            title: "ERRO",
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
          title: "ERRO",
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
    const supplierIds = e.target.value.split(",");

    setCheckSupplier((current) =>
      e.target.checked
        ? [...new Set([...current, ...supplierIds])]
        : current.filter((id) => !supplierIds.includes(id)),
    );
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
        title: "ERRO",
        description: "É necessário selecionar ao menos 1 produto.",
      });
      return;
    }

    setSaving(true);
    await QuotesService.createQuote(quoteForms)
      .then(() =>
        handleConfirmation({
          title: "SUCESSO",
          description: "Cotação realizada com Sucesso",
          onClick: () => navigate("/quotes/list"),
          onClose: () => navigate("/quotes/list"),
        }),
      )
      .catch((error) => {
        if (error.status == 502) {
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => navigate("/quotes/list"),
            onClose: () => navigate("/quotes/list"),
          });
        } else {
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
          });
        }
      })
      .finally(() => setSaving(false));
  };

  const handleChangeProductsSearchBar = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const value = e.currentTarget.value;

    setPagination({
      ...pagination,
      page: 0,
      query: value,
    });
  };

  const handleChangeSupplierSearchBar = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    const value = e.currentTarget.value;

    setPageSupplier({
      ...pageSupplier,
      page: 0,
      query: value,
    });
  };

  return (
    <section className="flex flex-col grow rounded-2xl border border-border bg-card shadow-card">
      <form onSubmit={handleSubmit} className="flex flex-col grow shrink-0">
        <TabGroup className="flex flex-col grow shrink-0">
          <TabList className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5">
            <Tab as={Fragment}>
              {({ hover, selected }) => (
                <div className="flex flex-col items-center gap-2.5 p-1 rounded-lg focus-within:ring-2 focus-within:ring-ring/30">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${selected ? "bg-primary text-primary-foreground" : `bg-muted text-muted-foreground ${hover && "bg-sidebar-accent text-sidebar-accent-foreground"}`}`}
                  >
                    1
                  </span>
                  <span
                    className={`text-sm font-medium ${selected ? "text-foreground" : `text-muted-foreground ${hover && "text-sidebar-accent-foreground"}`}`}
                  >
                    Selecione os Produtos
                  </span>
                </div>
              )}
            </Tab>
            <Tab as={Fragment}>
              {({ hover, selected }) => (
                <div className="flex flex-col items-center gap-2.5 p-1 rounded-lg focus-within:ring-2 focus-within:ring-ring/30">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${selected ? "bg-primary text-primary-foreground" : `bg-muted text-muted-foreground ${hover && "bg-sidebar-accent text-sidebar-accent-foreground"}`}`}
                  >
                    2
                  </span>
                  <span
                    className={`text-sm font-medium ${selected ? "text-foreground" : `text-muted-foreground ${hover && "text-sidebar-accent-foreground"}`}`}
                  >
                    Defina a quantidade de Produtos
                  </span>
                </div>
              )}
            </Tab>
            <Tab as={Fragment}>
              {({ hover, selected }) => (
                <div className="flex flex-col items-center gap-2.5 p-1 rounded-lg focus-within:ring-2 focus-within:ring-ring/30">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${selected ? "bg-primary text-primary-foreground" : `bg-muted text-muted-foreground ${hover && "bg-sidebar-accent text-sidebar-accent-foreground"}`}`}
                  >
                    3
                  </span>
                  <span
                    className={`text-sm font-medium ${selected ? "text-foreground" : `text-muted-foreground ${hover && "text-sidebar-accent-foreground"}`}`}
                  >
                    Selecione os Fornecedores
                  </span>
                </div>
              )}
            </Tab>
            <Tab as={Fragment}>
              {({ hover, selected }) => (
                <div className="flex flex-col items-center gap-2.5 p-1 rounded-lg focus-within:ring-2 focus-within:ring-ring/30">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${selected ? "bg-primary text-primary-foreground" : `bg-muted text-muted-foreground ${hover && "bg-sidebar-accent text-sidebar-accent-foreground"}`}`}
                  >
                    4
                  </span>
                  <span
                    className={`text-sm font-medium ${selected ? "text-foreground" : `text-muted-foreground ${hover && "text-sidebar-accent-foreground"}`}`}
                  >
                    Selecione o Modelo de Mensagem
                  </span>
                </div>
              )}
            </Tab>
          </TabList>
          <TabPanels className="flex flex-col grow shrink-0">
            {loading ? (
              <div className="flex flex-col grow shrink-0 items-center justify-center">
                <Ring color="#34C759" />
              </div>
            ) : (
              <>
                <TabPanel className="flex flex-col grow shrink-0">
                  <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
                    <SearchBar
                      value={pagination.query}
                      onChange={handleChangeProductsSearchBar}
                    />
                    <Filter
                      onClick={(e) => {
                        setFilter(!filter);
                        setPagination({ ...pagination, page: 0 });
                      }}
                    />
                  </div>
                  <div className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
                    {filter ? (
                      <FamilyProduct
                        families={families}
                        selectedItems={checkProduct}
                        expandedItems={expandable}
                        onChange={handleCheckProduct}
                        onClick={handleExpandable}
                      />
                    ) : (
                      <BrandProduct
                        brands={brands}
                        selectedItems={checkProduct}
                        expandedItems={expandable}
                        onChange={handleCheckProduct}
                        onClick={handleExpandable}
                      />
                    )}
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
                </TabPanel>
                <TabPanel className="flex flex-col grow shrink-0">
                  <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
                    <SearchBar />
                    <Filter />
                  </div>
                  <div className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
                    <SelectProduct
                      products={selProducts}
                      quotes={quoteForms}
                      onChange={handleForm}
                    />
                  </div>
                </TabPanel>
                <TabPanel className="flex flex-col grow shrink-0">
                  <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
                    <SearchBar />
                    <Filter />
                  </div>
                  <div className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
                    {filter ? (
                      <FamilySupplier
                        query={pageSupplier.query}
                        products={selProducts}
                        quotes={quoteForms}
                        suppliers={[
                          ...new Map(
                            [...selSuppliers, ...suppliers].map((supplier) => [
                              supplier.id.toString(),
                              supplier,
                            ]),
                          ).values(),
                        ]}
                        expandedItems={expandable}
                        onToggleExpanded={handleExpandable}
                        onSupplierQueryChange={handleChangeSupplierSearchBar}
                        onComboboxChange={handleCombobox}
                        onDeleteCombobox={handleDeleteCombobox}
                      />
                    ) : (
                      <BrandSupplier
                        query={pageSupplier.query}
                        products={selProducts}
                        quotes={quoteForms}
                        suppliers={[
                          ...new Map(
                            [...selSuppliers, ...suppliers].map((supplier) => [
                              supplier.id.toString(),
                              supplier,
                            ]),
                          ).values(),
                        ]}
                        expandedItems={expandable}
                        onToggleExpanded={handleExpandable}
                        onSupplierQueryChange={handleChangeSupplierSearchBar}
                        onComboboxChange={handleCombobox}
                        onDeleteCombobox={handleDeleteCombobox}
                      />
                    )}
                  </div>
                </TabPanel>
                <TabPanel className="flex flex-row grow shrink-0">
                  <div className="flex flex-col grow shrink-0">
                    <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
                      <SearchBar />
                      <Filter />
                    </div>
                    <div className="flex grow shrink-0 w-px h-px min-w-full max-h-full overflow-x-auto">
                      <SelectModel
                        suppliers={selSuppliers}
                        quotes={quoteForms}
                        selectedItems={checkSupplier}
                        onChange={handleCheckSupplier}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col max-w-1/4 border-l border-border">
                    <div className="border-b border-border p-4">
                      <h2 className="text-sm font-medium">
                        Modelos de mensagem
                      </h2>
                    </div>
                    <div className="flex flex-col grow shrink-0 gap-2 overflow-y-auto p-4">
                      {loadingTemplate ? (
                        <div className="flex justify-center py-6">
                          <Ring color="#34C759" />
                        </div>
                      ) : templates.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                          Nenhum modelo disponível
                        </p>
                      ) : (
                        templates.map((template) => (
                          <Button
                            id={template.name}
                            type="button"
                            key={template.id.toString()}
                            onClick={handleMessageModel}
                            disabled={checkSupplier.length === 0}
                            className="rounded-lg border border-border p-3 text-left transition-colors hover:bg-accent/40 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <span className="text-sm font-medium">
                              {template.name}
                            </span>
                            <p className="mt-4 text-xs text-muted-foreground whitespace-break-spaces">
                              {template.components.map(
                                (component) => component.text,
                              )}
                            </p>
                          </Button>
                        ))
                      )}
                    </div>
                    <div className="flex items-center justify-between border-t border-border p-4">
                      <p></p>
                      <button
                        id="submit"
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                      >
                        {saving ? (
                          <Ring size={20} stroke={3} color="#ffffff" />
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Salvar
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </TabPanel>
              </>
            )}
          </TabPanels>
        </TabGroup>
      </form>
    </section>
  );
};

export default CreateQuotes;
