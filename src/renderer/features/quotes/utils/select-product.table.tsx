import { Input } from "@headlessui/react";
import ResponseProductDTO from "../../../types/products/response-product.dto";
import RequestQuotationItemDTO from "../../../types/quotes/request-quotation-item.dto";

interface SelectProductTableProps {
  products: ResponseProductDTO[];
  quotes: RequestQuotationItemDTO[];
  onChange?: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

export default function SelectProduct({
  products,
  quotes,
  onChange,
}: SelectProductTableProps) {
  return (
    <table className="w-full text-sm">
      <thead className="sticky top-0 bg-card">
        <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
          <th className="px-5 py-3 font-medium">Produto</th>
          <th className="px-5 py-3 font-medium">Marca</th>
          <th className="px-5 py-3 font-medium">Cód. Fábrica</th>
          <th className="px-5 py-3 font-medium">Estoque</th>
          <th className="px-5 py-3 font-medium">Comprar</th>
          <th className="px-5 py-3 font-medium">Qtd. últ. compra</th>
          <th className="px-5 py-3 font-medium">Vlr. últ. compra</th>
          <th className="px-5 py-3 font-medium">Qtd. a comprar (UN)</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr className="border-t border-border">
            <td className="text-center" colSpan={8}>
              <span className="px-5 py-3.5 text-muted-foreground">
                Nenhum produto selecionado
              </span>
            </td>
          </tr>
        ) : (
          products.map((product) => (
            <tr
              key={product.id.toString()}
              className="h-px border-t border-border transition-colors hover:bg-accent/40"
            >
              <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                <div className="line-clamp-2 overflow-hidden">
                  {product.description}
                </div>
              </td>
              <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                <div className="line-clamp-2 overflow-hidden">
                  {product.brand.name}
                </div>
              </td>
              <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                <div className="line-clamp-2 overflow-hidden">
                  {product.factoryCode}
                </div>
              </td>
              <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                {product.productMetric.storage}
              </td>
              <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                {product.productMetric.toBuy}
              </td>
              <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                {product.productMetric.lastBought}
              </td>
              <td className="px-5 py-3.5 text-muted-foreground h-[inherit] max-w-2xs min-w-min">
                {product.productMetric.lastValueSpend}
              </td>
              <td className="px-5 py-3.5">
                <Input
                  id={product.productMetric.id.toString()}
                  name="quantity"
                  type="number"
                  onChange={onChange}
                  value={
                    quotes.find(
                      (quote) =>
                        quote.productMetricId === product.productMetric.id,
                    )?.quantity
                  }
                  className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm outline-hidden transition placeholder:text-muted-foreground focus-within:ring-2 focus-within:ring-ring/30"
                />
              </td>
            </tr>
          ))
        )}
        <tr></tr>
      </tbody>
    </table>
  );
}
