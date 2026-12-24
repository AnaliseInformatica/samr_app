import { Fragment } from "react/jsx-runtime";
import Chevron from "../../../../assets/chevron.svg";
import TableCheckbox from "../../../components/table-checkbox.input";
import ResponseBrandsDTO from "../../../types/brands/response-brands.dto";

interface BrandProductTableProps {
  brands: ResponseBrandsDTO[];
  selectedItems: string[];
  expandedItems: string[];
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function BrandProduct({
  brands,
  selectedItems,
  expandedItems,
  onChange,
  onClick,
}: BrandProductTableProps) {
  const products = brands.flatMap((brand) => brand.products);

  const sum = (values: number[]) =>
    values.reduce((total, value) => total + value, 0);

  const sumMoney = (values: string[]) =>
    values
      .reduce((total, value) => total + Number.parseFloat(value || "0"), 0)
      .toFixed(2);

  return (
    <table className="w-full text-sm">
      <thead className="sticky z-10 top-0 bg-card">
        <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
          <TableCheckbox
            checked={
              products.length > 0 &&
              products.every((product) =>
                selectedItems.includes(product.id.toString()),
              )
            }
            value={products.map((product) => product.id.toString())}
            onChange={onChange}
          />
          <th className="px-5 py-3 font-medium">Marca</th>
          <th className="px-5 py-3 font-medium">Estoque</th>
          <th className="px-5 py-3 font-medium">Comprar</th>
          <th className="px-5 py-3 font-medium">Qtd. últ. compra</th>
          <th className="px-5 py-3 font-medium">Vlr. últ. compra</th>
        </tr>
      </thead>
      <tbody>
        {brands.length === 0 ? (
          <tr className="border-t border-border">
            <td className="text-center" colSpan={6}>
              <span className="px-5 py-3.5 text-muted-foreground">
                Nenhum produto encontrado
              </span>
            </td>
          </tr>
        ) : (
          brands.map((brand) => {
            const families = Array.from(
              Map.groupBy(brand.products, (product) => product.family.id),
              ([, familyProducts]) => ({
                family: familyProducts[0].family,
                products: familyProducts,
              }),
            );

            return (
              <Fragment key={brand.id.toString()}>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <TableCheckbox
                    checked={brand.products.some((product) =>
                      selectedItems.includes(product.id.toString()),
                    )}
                    value={brand.products.map((product) =>
                      product.id.toString(),
                    )}
                    onChange={onChange}
                  />
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium">
                    <button
                      type="button"
                      id={brand.id.toString()}
                      onClick={onClick}
                      className="flex flex-row items-center gap-2"
                    >
                      <Chevron className="size-4 rotate-90" />
                      {brand.name}
                    </button>
                  </td>
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {sum(
                        brand.products.map(
                          (product) => product.productMetric.storage,
                        ),
                      )}
                    </div>
                  </td>
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {sum(
                        brand.products.map(
                          (product) => product.productMetric.toBuy,
                        ),
                      )}
                    </div>
                  </td>
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {sum(
                        brand.products.map(
                          (product) => product.productMetric.lastBought,
                        ),
                      )}
                    </div>
                  </td>
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {sumMoney(
                        brand.products.map(
                          (product) => product.productMetric.lastValueSpend,
                        ),
                      )}
                    </div>
                  </td>
                </tr>
                {expandedItems.includes(brand.id.toString()) && (
                  <tr>
                    <td className="h-0 bg-sidebar-accent" colSpan={6}>
                      <table className="w-full text-sm">
                        <thead className="border-t border-border">
                          <tr className="text-left text-xs uppercase tracking-wide text-sidebar-accent-foreground">
                            <TableCheckbox
                              checked={
                                brand.products.length > 0 &&
                                brand.products.every((product) =>
                                  selectedItems.includes(product.id.toString()),
                                )
                              }
                              value={brand.products.map((product) =>
                                product.id.toString(),
                              )}
                              onChange={onChange}
                            />
                            <th className="px-5 py-3 font-medium">Produto</th>
                            <th className="px-5 py-3 font-medium">Estoque</th>
                            <th className="px-5 py-3 font-medium">Comprar</th>
                            <th className="px-5 py-3 font-medium">
                              Qtd. últ. compra
                            </th>
                            <th className="px-5 py-3 font-medium">
                              Vlr. últ. compra
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {families.map(
                            ({ family, products: familyProducts }) => (
                              <Fragment key={family.id.toString()}>
                                <tr className="h-px border-t border-border">
                                  <TableCheckbox
                                    checked={familyProducts.some((product) =>
                                      selectedItems.includes(
                                        product.id.toString(),
                                      ),
                                    )}
                                    value={familyProducts.map((product) =>
                                      product.id.toString(),
                                    )}
                                    onChange={onChange}
                                  />
                                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium text-accent-foreground">
                                    <button
                                      type="button"
                                      id={family.id.toString()}
                                      onClick={onClick}
                                      className="flex flex-row items-center gap-2"
                                    >
                                      <Chevron className="size-4 rotate-90" />
                                      {family.name}
                                    </button>
                                  </td>
                                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-accent-foreground">
                                    <div className="line-clamp-2 overflow-hidden">
                                      {sum(
                                        familyProducts.map(
                                          (product) =>
                                            product.productMetric.storage,
                                        ),
                                      )}
                                    </div>
                                  </td>
                                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-accent-foreground">
                                    <div className="line-clamp-2 overflow-hidden">
                                      {sum(
                                        familyProducts.map(
                                          (product) =>
                                            product.productMetric.toBuy,
                                        ),
                                      )}
                                    </div>
                                  </td>
                                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-accent-foreground">
                                    <div className="line-clamp-2 overflow-hidden">
                                      {sum(
                                        familyProducts.map(
                                          (product) =>
                                            product.productMetric.lastBought,
                                        ),
                                      )}
                                    </div>
                                  </td>
                                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                                    <div className="line-clamp-2 overflow-hidden">
                                      {sumMoney(
                                        familyProducts.map(
                                          (product) =>
                                            product.productMetric
                                              .lastValueSpend,
                                        ),
                                      )}
                                    </div>
                                  </td>
                                </tr>
                                {expandedItems.includes(
                                  family.id.toString(),
                                ) && (
                                  <tr>
                                    <td
                                      className="h-0 bg-sidebar-primary"
                                      colSpan={6}
                                    >
                                      <table className="w-full text-sm">
                                        <thead className="border-t border-border">
                                          <tr className="text-left text-xs uppercase tracking-wide text-sidebar-primary-foreground">
                                            <TableCheckbox
                                              checked={
                                                familyProducts.length > 0 &&
                                                familyProducts.every(
                                                  (product) =>
                                                    selectedItems.includes(
                                                      product.id.toString(),
                                                    ),
                                                )
                                              }
                                              value={familyProducts.map(
                                                (product) =>
                                                  product.id.toString(),
                                              )}
                                              onChange={onChange}
                                            />
                                            <th className="px-5 py-3 font-medium">
                                              Cód. Fábrica
                                            </th>
                                            <th className="px-5 py-3 font-medium">
                                              Prioridade
                                            </th>
                                            <th className="px-5 py-3 font-medium">
                                              Estoque
                                            </th>
                                            <th className="px-5 py-3 font-medium">
                                              Comprar
                                            </th>
                                            <th className="px-5 py-3 font-medium">
                                              Qtd. últ. compra
                                            </th>
                                            <th className="px-5 py-3 font-medium">
                                              Vlr. últ. compra
                                            </th>
                                            <th className="px-5 py-3 font-medium">
                                              Data últ. compra
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {familyProducts.map((product) => (
                                            <tr
                                              key={product.id.toString()}
                                              className="h-px border-t border-border"
                                            >
                                              <TableCheckbox
                                                checked={selectedItems.includes(
                                                  product.id.toString(),
                                                )}
                                                value={product.id.toString()}
                                                onChange={onChange}
                                              />
                                              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium text-sidebar-primary-foreground">
                                                <div className="line-clamp-2 overflow-hidden">
                                                  {product.factoryCode}
                                                </div>
                                              </td>
                                              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-sidebar-primary-foreground">
                                                <div className="line-clamp-2 overflow-hidden">
                                                  {
                                                    product.productMetric
                                                      .priority
                                                  }
                                                </div>
                                              </td>
                                              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-sidebar-primary-foreground">
                                                <div className="line-clamp-2 overflow-hidden">
                                                  {
                                                    product.productMetric
                                                      .storage
                                                  }
                                                </div>
                                              </td>
                                              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-sidebar-primary-foreground">
                                                <div className="line-clamp-2 overflow-hidden">
                                                  {product.productMetric.toBuy}
                                                </div>
                                              </td>
                                              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-sidebar-primary-foreground">
                                                <div className="line-clamp-2 overflow-hidden">
                                                  {
                                                    product.productMetric
                                                      .lastBought
                                                  }
                                                </div>
                                              </td>
                                              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-sidebar-primary-foreground">
                                                <div className="line-clamp-2 overflow-hidden">
                                                  {
                                                    product.productMetric
                                                      .lastValueSpend
                                                  }
                                                </div>
                                              </td>
                                              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-sidebar-primary-foreground">
                                                <div className="line-clamp-2 overflow-hidden">
                                                  {product.productMetric
                                                    .lastBoughtAt
                                                    ? new Date(
                                                        product.productMetric
                                                          .lastBoughtAt,
                                                      ).toLocaleDateString(
                                                        "pt-BR",
                                                      )
                                                    : "-"}
                                                </div>
                                              </td>
                                            </tr>
                                          ))}
                                          <tr></tr>
                                        </tbody>
                                      </table>
                                    </td>
                                  </tr>
                                )}
                              </Fragment>
                            ),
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
