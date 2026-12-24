import { Fragment } from "react/jsx-runtime";
import Chevron from "../../../../assets/chevron.svg";
import TableCheckbox from "../../../components/table-checkbox.input";
import ResponseFamilyDTO from "../../../types/families/response-family.dto";

interface FamilyProductTableProps {
  families: ResponseFamilyDTO[];
  selectedItems: string[];
  expandedItems: string[];
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function FamilyProduct({
  families,
  selectedItems,
  expandedItems,
  onChange,
  onClick,
}: FamilyProductTableProps) {
  const products = families.flatMap((family) => family.products);

  const handleSum = (values: number[]) =>
    values.reduce((total, value) => total + value, 0);

  const handleSumMoney = (values: string[]) =>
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
          <th className="px-5 py-3 font-medium">Produto</th>
          <th className="px-5 py-3 font-medium">Estoque</th>
          <th className="px-5 py-3 font-medium">Comprar</th>
          <th className="px-5 py-3 font-medium">Qtd. últ. compra</th>
          <th className="px-5 py-3 font-medium">Vlr. últ. compra</th>
        </tr>
      </thead>
      <tbody>
        {families.length === 0 ? (
          <tr className="border-t border-border">
            <td className="text-center" colSpan={6}>
              <span className="px-5 py-3.5 text-muted-foreground">
                Nenhum produto encontrado
              </span>
            </td>
          </tr>
        ) : (
          families.map((family) => {
            const familyProducts = family.products;
            const brands = Array.from(
              Map.groupBy(familyProducts, (product) => product.brand.id),
              ([, brandProducts]) => ({
                brand: brandProducts[0].brand,
                products: brandProducts,
              }),
            );

            return (
              <Fragment key={family.id.toString()}>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <TableCheckbox
                    checked={familyProducts.some((product) =>
                      selectedItems.includes(product.id.toString()),
                    )}
                    value={familyProducts.map((product) =>
                      product.id.toString(),
                    )}
                    onChange={onChange}
                  />
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium">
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
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {handleSum(
                        familyProducts.map(
                          (product) => product.productMetric.storage,
                        ),
                      )}
                    </div>
                  </td>
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {handleSum(
                        familyProducts.map(
                          (product) => product.productMetric.toBuy,
                        ),
                      )}
                    </div>
                  </td>
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {handleSum(
                        familyProducts.map(
                          (product) => product.productMetric.lastBought,
                        ),
                      )}
                    </div>
                  </td>
                  <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                    <div className="line-clamp-2 overflow-hidden">
                      {handleSumMoney(
                        familyProducts.map(
                          (product) => product.productMetric.lastValueSpend,
                        ),
                      )}
                    </div>
                  </td>
                </tr>
                {expandedItems.includes(family.id.toString()) && (
                  <tr>
                    <td className="h-0 bg-sidebar-accent" colSpan={6}>
                      <table className="w-full text-sm">
                        <thead className="border-t border-border">
                          <tr className="text-left text-xs uppercase tracking-wide text-sidebar-accent-foreground">
                            <TableCheckbox
                              checked={
                                familyProducts.length > 0 &&
                                familyProducts.every((product) =>
                                  selectedItems.includes(product.id.toString()),
                                )
                              }
                              value={familyProducts.map((product) =>
                                product.id.toString(),
                              )}
                              onChange={onChange}
                            />
                            <th className="px-5 py-3 font-medium">Marca</th>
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
                          {brands.map(({ brand, products: brandProducts }) => (
                            <Fragment key={brand.id.toString()}>
                              <tr className="h-px border-t border-border">
                                <TableCheckbox
                                  checked={brandProducts.some((product) =>
                                    selectedItems.includes(
                                      product.id.toString(),
                                    ),
                                  )}
                                  value={brandProducts.map((product) =>
                                    product.id.toString(),
                                  )}
                                  onChange={onChange}
                                />
                                <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium text-accent-foreground">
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
                                <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-accent-foreground">
                                  <div className="line-clamp-2 overflow-hidden">
                                    {handleSum(
                                      brandProducts.map(
                                        (product) =>
                                          product.productMetric.storage,
                                      ),
                                    )}
                                  </div>
                                </td>
                                <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-accent-foreground">
                                  <div className="line-clamp-2 overflow-hidden">
                                    {handleSum(
                                      brandProducts.map(
                                        (product) =>
                                          product.productMetric.toBuy,
                                      ),
                                    )}
                                  </div>
                                </td>
                                <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-accent-foreground">
                                  <div className="line-clamp-2 overflow-hidden">
                                    {handleSum(
                                      brandProducts.map(
                                        (product) =>
                                          product.productMetric.lastBought,
                                      ),
                                    )}
                                  </div>
                                </td>
                                <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                                  <div className="line-clamp-2 overflow-hidden">
                                    {handleSumMoney(
                                      brandProducts.map(
                                        (product) =>
                                          product.productMetric.lastValueSpend,
                                      ),
                                    )}
                                  </div>
                                </td>
                              </tr>
                              {expandedItems.includes(brand.id.toString()) && (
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
                                              brandProducts.length > 0 &&
                                              brandProducts.every((product) =>
                                                selectedItems.includes(
                                                  product.id.toString(),
                                                ),
                                              )
                                            }
                                            value={brandProducts.map(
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
                                        {brandProducts.map((product) => (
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
                                                {product.productMetric.priority}
                                              </div>
                                            </td>
                                            <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-sidebar-primary-foreground">
                                              <div className="line-clamp-2 overflow-hidden">
                                                {product.productMetric.storage}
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
                          ))}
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
