import { Link } from "react-router-dom";

const Erro404: React.FC = () => {
  return (
    <div className="samr-login-backdrop flex min-h-screen items-center justify-center px-4 py-12">
      <div className="flex flex-col w-full max-w-md rounded-2xl border border-border/60 bg-card p-8 shadow-2xl text-center">
        <h1 className="mb-3 text-8xl font-bold tracking-wide text-foreground">
          404
        </h1>
        <p className="mb-3 text-4xl font-bold tracking-wide">
          PÁGINA NÃO ENCONTRADA
        </p>
        <Link
        to="/"
       className="mt-4 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
      >
        VOLTAR
      </Link>
      </div>
    </div>
  );
};

export default Erro404;
