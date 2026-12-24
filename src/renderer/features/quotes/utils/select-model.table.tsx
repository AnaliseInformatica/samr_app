import TableCheckbox from "../../../components/table-checkbox.input";
import { maskCnpj, maskCpf } from "../../../types/mask";
import RequestQuotationItemDTO from "../../../types/quotes/request-quotation-item.dto";
import ResponseSupplierDTO from "../../../types/suppliers/response-supplier.dto";

interface SelectModelTableProps {
  suppliers: ResponseSupplierDTO[];
  quotes: RequestQuotationItemDTO[];
  selectedItems: string[];
  onChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

export default function SelectModel({
  suppliers,
  quotes,
  selectedItems,
  onChange,
}: SelectModelTableProps) {
  const supplierIds = suppliers.map((supplier) => supplier.id.toString());

  const messageModelBySupplier = new Map(
    quotes.flatMap((quote) =>
      quote.suppliers.map(
        ({ supplierId, messageModel }) => [supplierId, messageModel] as const,
      ),
    ),
  );

  return (
    <table className="w-full text-sm">
      <thead className="sticky z-10 top-0 bg-card">
        <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
          <TableCheckbox
            value={supplierIds}
            onChange={onChange}
            checked={
              supplierIds.length > 0 &&
              supplierIds.every((id) => selectedItems.includes(id))
            }
          />
          <th className="px-5 py-3 font-medium">Fornecedor</th>
          <th className="px-5 py-3 font-medium">CPF/CNPJ</th>
          <th className="px-5 py-3 font-medium">Modelo de mensagem</th>
        </tr>
      </thead>
      <tbody>
        {suppliers.length === 0 ? (
          <tr className="border-t border-border">
            <td className="text-center" colSpan={4}>
              <span className="px-5 py-3.5 text-muted-foreground">
                Nenhum fornecedor selecionado
              </span>
            </td>
          </tr>
        ) : (
          suppliers.map((supplier) => (
            <tr
              key={supplier.id.toString()}
              className="h-px border-t border-border transition-colors hover:bg-accent/40"
            >
              <TableCheckbox
                onChange={onChange}
                value={supplier.id.toString()}
                checked={selectedItems.includes(supplier.id.toString())}
              />
              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 font-medium">
                <div className="line-clamp-2 overflow-hidden">
                  {supplier.entity.businessName}
                </div>
              </td>
              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                <div className="line-clamp-2 overflow-hidden">
                  {"cnpj" in supplier.entity
                    ? maskCnpj(supplier.entity?.cnpj)
                    : maskCpf(supplier.entity?.cpf)}
                </div>
              </td>
              <td className="h-[inherit] min-w-min max-w-2xs px-5 py-3.5 text-muted-foreground">
                <div className="line-clamp-2 overflow-hidden">
                  {messageModelBySupplier.get(supplier.id.toString()) || "-"}
                </div>
              </td>
            </tr>
          ))
        )}
        <tr></tr>
      </tbody>
    </table>
  );
}
