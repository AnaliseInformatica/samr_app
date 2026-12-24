import { Fragment } from "react/jsx-runtime";
import Chevron from "../../../../assets/chevron.svg";
import SearchCombobox from "../../../components/search-combobox.input";
import ResponseProductDTO from "../../../types/products/response-product.dto";
import RequestQuotationItemDTO from "../../../types/quotes/request-quotation-item.dto";
import ResponseSupplierDTO from "../../../types/suppliers/response-supplier.dto";

interface BrandSupplierTableProps {
  query: string | undefined;
  products: ResponseProductDTO[];
  quotes: RequestQuotationItemDTO[];
  suppliers: ResponseSupplierDTO[];
  expandedItems: string[];
  onToggleExpanded: React.MouseEventHandler<HTMLButtonElement>;
  onSupplierQueryChange: React.ChangeEventHandler<HTMLInputElement>;
  onComboboxChange: (productMetricIds: string[], supplierIds: string[]) => void;
  onDeleteCombobox: React.MouseEventHandler<HTMLButtonElement>;
}

export default function BrandSupplier({
  query,
  products,
  quotes,
  suppliers,
  expandedItems,
  onToggleExpanded,
  onSupplierQueryChange,
  onComboboxChange,
  onDeleteCombobox,
}: BrandSupplierTableProps) {
  const brands = Array.from(
    Map.groupBy(products, (product) => product.brand.id),
    ([, brandProducts]) => ({
      brand: brandProducts[0].brand,
      products: brandProducts,
    }),
  );

  return (
    <table className="w-full text-sm">
      <thead className="sticky z-10 top-0 bg-card">
        <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
          <th className="px-5 py-3 font-medium">Marca</th>
          <th className="px-5 py-3 font-medium">Fornecedores</th>
        </tr>
      </thead>
      <tbody>
        {brands.length === 0 ? (
          <tr className="border-t border-border">
            <td className="text-center" colSpan={2}>
              <span className="px-5 py-3.5 text-muted-foreground">
                Nenhum produto selecionado
              </span>
            </td>
          </tr>
        ) : (
          brands.map(({ brand, products: brandProducts }) => {
            const families = Array.from(
              Map.groupBy(brandProducts, (product) => product.family.id),
              ([, familyProducts]) => ({
                family: familyProducts[0].family,
                products: familyProducts,
              }),
            );

            const brandQuotes = quotes.filter((quote) =>
              new Set(
                brandProducts.map((product) => product.productMetric.id),
              ).has(quote.productMetricId),
            );

            const BrandSuppliers = suppliers.filter((supplier) =>
              new Set(
                brandQuotes.flatMap((quote) =>
                  quote.suppliers.map((s) => s.supplierId),
                ),
              ).has(supplier.id.toString()),
            );

            const brandExpanded = expandedItems.includes(brand.id.toString());

            return (
              <Fragment key={brand.id.toString()}>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium">
                    <button
                      type="button"
                      id={brand.id.toString()}
                      onClick={onToggleExpanded}
                      className="flex flex-row items-center gap-2"
                    >
                      <Chevron
                        className={`size-4 transition-transform rotate-90 ${
                          brandExpanded && "rotate-270"
                        }`}
                      />
                      {brand.name}
                    </button>
                  </td>
                  <td className="px-5 py-3.5">
                    <SearchCombobox
                      options={suppliers}
                      value={BrandSuppliers}
                      query={query}
                      valueKey={brandProducts.map((product) =>
                        product.productMetric.id.toString(),
                      )}
                      getOptionKey={(option) => option.id.toString()}
                      getOptionLabel={(option) => option.entity.businessName}
                      onChange={(value) =>
                        onComboboxChange(
                          brandQuotes.map((quote) =>
                            quote.productMetricId.toString(),
                          ),
                          value.map((supplier) => supplier.id.toString()),
                        )
                      }
                      onQueryChange={onSupplierQueryChange}
                      removeOptionHandler={onDeleteCombobox}
                      placeholder="Pesquisar"
                    />
                  </td>
                </tr>
                {brandExpanded && (
                  <tr>
                    <td className="h-0 bg-sidebar-accent" colSpan={2}>
                      <table className="w-full text-sm">
                        <thead className="border-t border-border">
                          <tr className="text-left text-xs uppercase tracking-wide text-sidebar-accent-foreground">
                            <th className="px-5 py-3 font-medium">Família</th>
                            <th className="px-5 py-3 font-medium">
                              Fornecedores
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {families.map(
                            ({ family, products: familyProducts }) => {
                              const familyExpanded = expandedItems.includes(
                                family.id.toString(),
                              );

                              const FamilyQuotes = quotes.filter((quote) =>
                                new Set(
                                  familyProducts.map(
                                    (product) => product.productMetric.id,
                                  ),
                                ).has(quote.productMetricId),
                              );

                              const FamilySuppliers = suppliers.filter(
                                (supplier) =>
                                  new Set(
                                    FamilyQuotes.flatMap((quote) =>
                                      quote.suppliers.map((s) => s.supplierId),
                                    ),
                                  ).has(supplier.id.toString()),
                              );

                              return (
                                <Fragment key={family.id.toString()}>
                                  <tr className="h-px border-t border-border">
                                    <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium text-accent-foreground">
                                      <button
                                        type="button"
                                        id={family.id.toString()}
                                        onClick={onToggleExpanded}
                                        className="flex flex-row items-center gap-2"
                                      >
                                        <Chevron
                                          className={`size-4 transition-transform rotate-90 ${
                                            familyExpanded && "rotate-270"
                                          }`}
                                        />
                                        {family.name}
                                      </button>
                                    </td>
                                    <td className="px-5 py-3.5">
                                      <SearchCombobox
                                        options={suppliers}
                                        value={FamilySuppliers}
                                        query={query}
                                        valueKey={familyProducts.map(
                                          (product) =>
                                            product.productMetric.id.toString(),
                                        )}
                                        getOptionKey={(option) =>
                                          option.id.toString()
                                        }
                                        getOptionLabel={(option) =>
                                          option.entity.businessName
                                        }
                                        onChange={(value) =>
                                          onComboboxChange(
                                            FamilyQuotes.map((quote) =>
                                              quote.productMetricId.toString(),
                                            ),
                                            value.map((supplier) =>
                                              supplier.id.toString(),
                                            ),
                                          )
                                        }
                                        onQueryChange={onSupplierQueryChange}
                                        removeOptionHandler={onDeleteCombobox}
                                        placeholder="Pesquisar"
                                      />
                                    </td>
                                  </tr>
                                  {familyExpanded && (
                                    <tr>
                                      <td
                                        className="h-0 bg-sidebar-primary"
                                        colSpan={2}
                                      >
                                        <table className="w-full text-sm">
                                          <thead className="border-t border-border">
                                            <tr className="text-left text-xs uppercase tracking-wide text-sidebar-primary-foreground">
                                              <th className="px-5 py-3 font-medium">
                                                Produto
                                              </th>
                                              <th className="px-5 py-3 font-medium">
                                                Fornecedores
                                              </th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {familyProducts.map((product) => {
                                              const productQuote =
                                                quotes.filter(
                                                  (quote) =>
                                                    quote.productMetricId ===
                                                    product.productMetric.id,
                                                );

                                              const productSupplier =
                                                suppliers.filter((supplier) =>
                                                  new Set(
                                                    productQuote.flatMap(
                                                      (quote) =>
                                                        quote.suppliers.map(
                                                          (s) => s.supplierId,
                                                        ),
                                                    ),
                                                  ).has(supplier.id.toString()),
                                                );

                                              return (
                                                <tr
                                                  key={product.id.toString()}
                                                  className="h-px border-t border-border"
                                                >
                                                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium text-sidebar-primary-foreground">
                                                    <div className="line-clamp-2 overflow-hidden">
                                                      {product.description}
                                                    </div>
                                                  </td>
                                                  <td className="px-5 py-3.5">
                                                    <SearchCombobox
                                                      options={suppliers}
                                                      value={productSupplier}
                                                      query={query}
                                                      valueKey={product.productMetric.id.toString()}
                                                      getOptionKey={(option) =>
                                                        option.id.toString()
                                                      }
                                                      getOptionLabel={(
                                                        option,
                                                      ) =>
                                                        option.entity
                                                          .businessName
                                                      }
                                                      onChange={(value) =>
                                                        onComboboxChange(
                                                          productQuote.map(
                                                            (quote) =>
                                                              quote.productMetricId.toString(),
                                                          ),
                                                          value.map(
                                                            (supplier) =>
                                                              supplier.id.toString(),
                                                          ),
                                                        )
                                                      }
                                                      onQueryChange={
                                                        onSupplierQueryChange
                                                      }
                                                      removeOptionHandler={
                                                        onDeleteCombobox
                                                      }
                                                      placeholder="Pesquisar"
                                                    />
                                                  </td>
                                                </tr>
                                              );
                                            })}
                                            <tr></tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  )}
                                </Fragment>
                              );
                            },
                          )}
                          <tr></tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })
        )}
        <tr></tr>
      </tbody>
    </table>
  );
}
