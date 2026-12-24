import { useEffect } from "react";
import { useNavbarContext } from "../navbar";
import Filter from "../components/filter.button";
import Package from "../../assets/package.svg";
import Clock from "../../assets/clock.svg";
import ArrowRight from "../../assets/arrow-right.svg";
import TrendingUp from "../../assets/trending-up.svg";
import MessageSquareText from "../../assets/message-square-text.svg";
import { Link } from "react-router-dom";
import {
  Area,
  Bar,
  AreaChart,
  BarChart,
  CartesianGrid,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Dashboard: React.FC = () => {
  const { setProps } = useNavbarContext();

  useEffect(() => {
    setProps(() => ({
      title: "Dashboard",
      action: <Filter />,
    }));
  }, [setProps]);

  return (
    <section className="flex flex-col grow shrink-0">
      <div className="grid grow gap-6 auto-rows-max sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Produtos a serem cotados
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-deep">
              <Package className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            VALOR
          </div>
          <div className="mt-1 text-xs text-accent-foreground">
            +0% vs. semana anterior
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Cotações abertas
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-deep">
              <Clock className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            VALOR
          </div>
          <div className="mt-1 text-xs text-accent-foreground">
            +0% vs. semana anterior
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Conversas não visualizadas
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-deep">
              <MessageSquareText className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            VALOR
          </div>
          <Link to="/chat" className="flex items-center mt-1 gap-1 p-1 rounded-md">
            <ArrowRight className="h-3 w-3 rotate-180 text-accent-foreground" />
            <span className="text-xs text-accent-foreground">Conversas</span>
          </Link>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Volume de Compras
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-deep">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            VALOR
          </div>
          <div className="mt-1 text-xs text-accent-foreground">
            +0% vs. semana anterior
          </div>
        </div>
        <div className="sm:col-span-full xl:col-span-2 rounded-xl border border-border bg-card p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Volume de Compras em Cotações
              </h2>
              <p className="text-xs text-muted-foreground">
                Comparativo dos últimos 6 meses (R$)
              </p>
            </div>
          </div>
          <div className="h-58 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                //data={MONTHLY_CHART_DATA}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="samrEcoGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-chart-1)"
                      stopOpacity={0.32}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-chart-1)"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                  width={54}
                />
                <Tooltip
                  //formatter={(val: number) => [formatBRL(val), "Economia"]}
                  contentStyle={{
                    borderRadius: 10,
                    borderColor: "var(--color-border)",
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="economia"
                  stroke="var(--color-chart-1)"
                  strokeWidth={2.5}
                  fill="url(#samrEcoGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="sm:col-span-full xl:col-span-2 rounded-xl border border-border bg-card p-5 shadow-xs">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-foreground">
              Quantidade de Produtos Cotados
            </h2>
            <p className="text-xs text-muted-foreground">
              Comparativo dos últimos 6 meses
            </p>
          </div>
          <div className="h-58 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                //data={MONTHLY_CHART_DATA}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 10,
                    borderColor: "var(--color-border)",
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey="cotacoes"
                  name="Cotações"
                  fill="var(--color-chart-2)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="flex flex-col grow shrink-0 col-span-full rounded-2xl border border-border bg-card shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
            <h2 className="text-base font-semibold text-foreground">
              Cotações Recentes
            </h2>
            <Link
              to="/quotes"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent-foreground p-1 rounded-md"
            >
              Ver todas
              <ArrowRight className="h-3.5 w-3.5 rotate-315" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-card">
                <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Código</th>
                  <th className="px-5 py-3 font-medium">Produtos</th>
                  <th className="px-5 py-3 font-medium">Fornecedores</th>
                  <th className="px-5 py-3 font-medium">Valor Estimado</th>
                </tr>
              </thead>
              <tbody>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                </tr>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                </tr>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                </tr>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                </tr>
                <tr className="h-px border-t border-border transition-colors hover:bg-accent/40">
                  <td className="px-5 py-3.5 font-medium h-[inherit] max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                  <td className="px-5 py-3.5 font-medium h-[inherit] text-muted-foreground max-w-2xs min-w-min">
                    <div className="line-clamp-2 overflow-hidden">VALOR</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
