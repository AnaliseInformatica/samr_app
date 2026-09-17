import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useConfirmationModalContext } from "../confirmation.modal";
import AuthService from "../services/auth.service";
import PreSignInDTO from "../types/auth/pre-sign-in-dto";
import RequestSignInDTO from "../types/auth/request-sing-in.dto";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const handleConfirmation = useConfirmationModalContext();

  const [sentAccessCode, setSentAccessCode] = useState<boolean>(false);
  const [formData, setFormData] = useState<RequestSignInDTO>({
    email: "",
    code: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (formData.code) {
      await AuthService.singIn(formData)
        .then((response) => {
          window.electron.set_token(response.data.token);
          navigate("/");
        })
        .catch((error) =>
          handleConfirmation({
            title: "Erro",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => navigate(0),
            onClose: () => navigate(0),
          }),
        );
    } else {
      const data: PreSignInDTO = {
        email: formData.email,
      };

      await AuthService.sendCode(data)
        .then(() => setSentAccessCode(true))
        .catch((error) =>
          handleConfirmation({
            title: "Erro",
            description: `${error.response?.data?.message ?? error}`,
            onClick: () => navigate(0),
            onClose: () => navigate(0),
          }),
        );
    }
  };

  return (
    <div className="w-element cxfmyo2 c1hmfqf2 c1qq6zm2 c17lvbd0 c1s1eeqv">
      <div className="w-element cakzhz0 c1h6bdsi cq2svbw c1hmfqf2 c1qq6zm2 cxfmyo2 c12eimu1 cjjz7rd c1up9ot0">
        <div className="w-element cmd2wlk cf1241m c1fz61x2 c1fk107p c1b2cy0s c1e6jxa czii5ua c16djcns c1bscqbg chckrb8 csb2mrn c1o7ok59 c1clp6tj c16jd786 c6qade2">
          Bem Vindo.
          <br />
          Faça Login na sua Conta.
        </div>
        <div className="w-element cmd2wlk c1bscqbg chckrb8 csb2mrn c1o7ok59 cakzhz0 cxfmyo2 ck9e0qn c1htkds2 c1clp6tj c17jjolh">
          <form
            onSubmit={handleSubmit}
            className="w-element cxfmyo2 cakzhz0 c1inbx50 c10hqv7b cyegpwc"
          >
            <div className="w-element cxfmyo2 c1vfnlsf cnwfd0r cakzhz0">
              <div className="w-element c1xwlf40 c1rxl9fw c13azrqf c1hhqcpg c136rrbc cxfmyo2">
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
                  className="w-element cx3fugq c10v9x cjbuava cilp93e c16qm41d lucide lucide-mail-icon lucide-mail"
                >
                  <path
                    d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"
                    className="w-element"
                  ></path>
                  <rect
                    x="2"
                    y="4"
                    width="20"
                    height="16"
                    rx="2"
                    className="w-element"
                  ></rect>
                </svg>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 c1rxl9fw c13azrqf c1hhqcpg c136rrbc cwxgsz ctsx64m chs410s ck9e0qn c1htkds2 c1s9x3f0"
                />
              </div>
              {sentAccessCode ? (
                <div className="w-element c1xwlf40 c1rxl9fw c13azrqf c1hhqcpg c136rrbc cxfmyo2">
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
                    className="w-element cx3fugq c10v9x cjbuava cilp93e c16qm41d lucide lucide-lock-keyhole-icon lucide-lock-keyhole"
                  >
                    <circle
                      cx="12"
                      cy="16"
                      r="1"
                      className="w-element"
                    ></circle>
                    <rect
                      x="3"
                      y="10"
                      width="18"
                      height="12"
                      rx="2"
                      className="w-element"
                    ></rect>
                    <path
                      d="M7 10V7a5 5 0 0 1 10 0v3"
                      className="w-element"
                    ></path>
                  </svg>
                  <input
                    name="code"
                    type="text"
                    value={formData.code}
                    onChange={handleChange}
                    className="w-element c3w2heb ctl7fcp c1dousxs c1nnmki5 c1rxl9fw c13azrqf c1hhqcpg c136rrbc cwxgsz ctsx64m chs410s ck9e0qn c1htkds2 c1s9x3f0"
                  />
                </div>
              ) : null}
            </div>
            <button
              type="submit"
              className="w-element cjdogvm c3w2heb ctl7fcp c1dousxs c1nnmki5 c142tzk3 c1xqd8vm c93bdri c1fz7jek c1bqls29 c1ebnxwh c15glkup cb6bwi9 cjjz7rd c1up9ot0 czii5ua c1qbf4nm czmubw1 cwl5cql c1fz61x2 c1b2cy0s cwxgsz c148i5zf c1f66oib c162qxl4 c1o1z475"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
