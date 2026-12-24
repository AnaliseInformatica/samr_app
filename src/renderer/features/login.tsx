import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LockKeyhole from "../../assets/lock-keyhole.svg";
import Mail from "../../assets/mail.svg";
import MessageSquareText from "../../assets/message-square-text.svg";
import FieldInput from "../components/field.input";
import { useConfirmationModalContext } from "../confirmation.modal";
import AuthService from "../services/auth.service";
import PreSignInDTO from "../types/auth/pre-sign-in-dto";
import RequestSignInDTO from "../types/auth/request-sing-in.dto";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();
  const [saving, setSaving] = useState<boolean>(false);
  const [sentAccessCode, setSentAccessCode] = useState<boolean>(false);
  const [formData, setFormData] = useState<RequestSignInDTO>({
    email: "",
    code: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;

    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (formData.code) {
      await AuthService.singIn(formData)
        .then((response) => {
          window.electron.set_token(response.data.token);
          window.electron.set_user(JSON.stringify(response.data.user));
          navigate("/");
        })
        .catch((error) =>
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
          }),
        );
    } else {
      const data: PreSignInDTO = {
        email: formData.email,
      };

      setSaving(true);
      await AuthService.sendCode(data)
        .then(() => {
          setSentAccessCode(true);
          handleConfirmation({
            title: "CÓDIGO ENVIADO",
            description:
              "Um código de acesso foi enviado para o seu e-mail. Confira a caixa de span.",
          });
        })
        .catch((error) =>
          handleConfirmation({
            title: "ERRO",
            description: `${error.response?.data?.message ?? error}`,
          }),
        )
        .finally(() => setSaving(false));
    }
  };

  return (
    <div className="samr-login-backdrop flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border/60 bg-card p-8 shadow-2xl">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <MessageSquareText className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            SAMR
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Sistema Automatizado de Mensagens de Rotina
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FieldInput
            id="email"
            type="text"
            maxLength={255}
            value={formData.email}
            onChange={handleChange}
            icon={Mail}
          />
          {sentAccessCode && (
            <FieldInput
              id="code"
              type="text"
              maxLength={6}
              value={formData.code}
              onChange={handleChange}
              icon={LockKeyhole}
            />
          )}
          <button
            id="submit"
            type="submit"
            disabled={saving}
            className="mt-4 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
