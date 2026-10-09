import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Field,
  Input,
  Label,
} from "@headlessui/react";
import { Ring } from "ldrs/react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useConfirmationModalContext } from "../../confirmation.modal";
import BrandService from "../../services/brands.service";
import SupplierService from "../../services/supplier.service";
import RequestBrandsDTO from "../../types/brands/request-brands.dto";
import PaginationHeader from "../../types/pagination.header";
import PaginationRequest from "../../types/pagination.request";
import ResponseSupplierDTO from "../../types/suppliers/response-supplier.dto";
import SimpleResponseSuppliersDTO from "../../types/suppliers/simple-response-supplier.dto";

const EditBrands: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const { state } = useLocation();
  const [saving, setSaving] = useState<boolean>(false);
  const [suppliers, setSuppliers] = useState<ResponseSupplierDTO[]>([]);
  const [pagination, setPagination] = useState<PaginationRequest>({
    size: 10,
  });
  const [pageHeader, setPageHeader] = useState<PaginationHeader>({});
  const [brandForm, setBrandForm] = useState<RequestBrandsDTO>({
    name: state.name,
    suppliersIds: state.suppliers.map(
      (supplier: SimpleResponseSuppliersDTO) => supplier.entity.businessName,
    ),
  });

  useEffect(() => {
    const timer = setTimeout(() => {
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
        .catch((error) => {
          handleConfirmation({
            title: "Erro",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => "/brands",
            onClose: () => "/brands",
          });
        });
    }, 500);
    return () => clearTimeout(timer);
  }, [pagination]);

  const handleForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = e.target;

    setBrandForm({ ...brandForm, [id]: value });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setSaving(true);
    await BrandService.updateBrand(state.id, brandForm)
      .then(() => navigate("/brands"))
      .catch((error) =>
        handleConfirmation({
          title: "Erro",
          description: `${error.response?.data?.message ?? error}`,
        }),
      )
      .finally(() => setSaving(false));
  };

  return (
    <div className="w-element w-content">
      <div className="w-element w-header cmd2wlk">
        <div className="w-element w-header-title">
          <Link className="w-element c8bwdz6 c1wslxy7" to="/brands">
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
          <h1 className="w-element crhhkps">Editar Marca</h1>
        </div>
      </div>
      <div className="w-element w-main cmd2wlk">
        <form onSubmit={handleSubmit} className="w-element w-form">
          <div className="w-element w-grid c10i8t9c c144wjom">
            <Field className="w-element w-field-input c101h2at c1sn57gi">
              <Label className="w-element w-label">* Nome</Label>
              <Input
                id="name"
                type="text"
                maxLength={255}
                onChange={handleForm}
                value={brandForm.name}
                className="w-element w-input"
              ></Input>
            </Field>
            <Field className="w-element w-field-select c101h2at c1sn57gi">
              <Label className="w-element w-label">* Fornecedores</Label>
              <Combobox
                multiple
                value={brandForm.suppliersIds}
                onChange={(value) =>
                  setBrandForm({ ...brandForm, suppliersIds: value })
                }
              >
                <div className="c1ri9088">
                  {brandForm.suppliersIds.length > 0 && (
                    <div className="c1xwlf40 c1d3kw4t chckrb8 c1bscqbg">
                      {brandForm.suppliersIds.map((supplier) => (
                        <div
                          key={supplier}
                          className="w-element w-select-value-multi"
                        >
                          <span className="w-element cwl5cql c9ft7p2">
                            {supplier}
                          </span>
                          <button
                            type="button"
                            className="w-element w-select-value-multi"
                            onClick={() =>
                              setBrandForm({
                                ...brandForm,
                                suppliersIds: brandForm.suppliersIds.filter(
                                  (value) => value !== supplier,
                                ),
                              })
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
                              <path d="M18 6 6 18" className="w-element"></path>
                              <path d="m6 6 12 12" className="w-element"></path>
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <ComboboxInput
                    placeholder="Pesquisar"
                    value={pagination.query}
                    onChange={(e) =>
                      setPagination({
                        ...pagination,
                        query: e.target.value,
                      })
                    }
                    className={`w-element w-select c1clp6tj chs410s ${brandForm.suppliersIds.length > 0 && "crrvw54 c1u656n0"}`}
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
                    <path d="m21 21-4.34-4.34" className="w-element"></path>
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
                      <path d="m6 9 6 6 6-6" className="w-element"></path>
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
                      value={supplier.entity.businessName}
                      className="w-option"
                    >
                      {supplier.entity.businessName}
                    </ComboboxOption>
                  ))}
                  <span className="w-element cyicih5 c16qm41d">
                    Mostrando {1 + 20 * pageHeader.current_page} a{" "}
                    {20 * pageHeader.current_page + pageHeader.page_size} de{" "}
                    {pageHeader.total_elements} resultados
                  </span>
                </ComboboxOptions>
              </Combobox>
            </Field>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-element w-submit"
          >
            {saving ? <Ring size={20} stroke={3} color="#ffffff" /> : "Salvar"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditBrands;
