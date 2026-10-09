import { Link } from "react-router-dom";
import SARMLogo from "../../assets/SAMR_logo.jpg";

const Sidebar: React.FC = () => {
  return (
    <nav className="w-element cmd2wlk c1bscqbg chckrb8 csb2mrn c1o7ok59 cxfmyo2 cakzhz0 c1w5x8nr c13dapof c17jjolh ck45yt2 crhhkps">
      <div className="w-element cxfmyo2 cakzhz0 c1inbx50 c10hqv7b">
        <div className="w-element cxfmyo2 c1duku8a c1aly4eg">
          <img
            className="w-image c13yw1pd cp57iwu cwl5cql c7w10vj c1fo8f1m"
            src={SARMLogo}
            alt="logo"
          />
          <p className="w-element cwl5cql c1e6jxa czii5ua cvbndys c1ecb946">
            Sistema Automatizado de Mensagens de Rotina
          </p>
        </div>
        <nav className="w-element cxfmyo2 cakzhz0">
          <Link
            className="w-element cxfmyo2 c1duku8a c1aly4eg czmubw1 c6oassu c1paxih4 c1fo4vub c1d2y0sw c1k0v7s c1kt19v2 c16qm41d c1p2fx3l cgq12ug"
            to="/dashboard"
          >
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
              className="w-element c1b8czwk cqvpzie lucide lucide-layout-dashboard-icon lucide-layout-dashboard"
            >
              <rect
                width="7"
                height="9"
                x="3"
                y="3"
                rx="1"
                className="w-element"
              ></rect>
              <rect
                width="7"
                height="5"
                x="14"
                y="3"
                rx="1"
                className="w-element"
              ></rect>
              <rect
                width="7"
                height="9"
                x="14"
                y="12"
                rx="1"
                className="w-element"
              ></rect>
              <rect
                width="7"
                height="5"
                x="3"
                y="16"
                rx="1"
                className="w-element"
              ></rect>
            </svg>
            <span className="w-element c1ecb946">Dashboard</span>
          </Link>
          <Link
            className="w-element cxfmyo2 c1duku8a c1aly4eg czmubw1 c6oassu c1paxih4 c1fo4vub c1d2y0sw c1k0v7s c1kt19v2 c16qm41d cgq12ug c1p2fx3l"
            to="/quotes"
          >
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
              className="w-element c1b8czwk cqvpzie lucide lucide-handbag-icon lucide-handbag"
            >
              <path
                d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z"
                className="w-element"
              ></path>
              <path d="M8 11V6a4 4 0 0 1 8 0v5" className="w-element"></path>
            </svg>
            <span className="w-element c1ecb946">Compras</span>
          </Link>
          <Link
            className="w-element cxfmyo2 c1duku8a c1aly4eg czmubw1 c6oassu c1paxih4 c1fo4vub c1d2y0sw c1k0v7s c1kt19v2 c16qm41d cgq12ug c1p2fx3l"
            to="/suppliers"
          >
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
              className="w-element c1b8czwk cqvpzie lucide lucide-building2-icon lucide-building-2"
            >
              <path d="M10 12h4" className="w-element"></path>
              <path d="M10 8h4" className="w-element"></path>
              <path d="M14 21v-3a2 2 0 0 0-4 0v3" className="w-element"></path>
              <path
                d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"
                className="w-element"
              ></path>
              <path
                d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"
                className="w-element"
              ></path>
            </svg>
            <span className="w-element c1ecb946">Fornecedores</span>
          </Link>
          <Link
            className="w-element cxfmyo2 c1duku8a c1aly4eg czmubw1 c6oassu c1paxih4 c1fo4vub c1d2y0sw c1k0v7s c1kt19v2 c16qm41d cgq12ug c1p2fx3l"
            to="/brands"
          >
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
              className="w-element c1b8czwk cqvpzie lucide lucide-tag preview-icon"
            >
              <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
              <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
            </svg>
            <span className="w-element c1ecb946">Marcas</span>
          </Link>
          <Link
            className="w-element cxfmyo2 c1duku8a c1aly4eg czmubw1 c6oassu c1paxih4 c1fo4vub c1d2y0sw c1k0v7s c1kt19v2 c16qm41d cgq12ug c1p2fx3l"
            to="/products"
          >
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
              className="w-element c1b8czwk cqvpzie lucide lucide-package-icon lucide-package"
            >
              <path
                d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"
                className="w-element"
              ></path>
              <path d="M12 22V12" className="w-element"></path>
              <polyline
                points="3.29 7 12 12 20.71 7"
                className="w-element"
              ></polyline>
              <path d="m7.5 4.27 9 5.15" className="w-element"></path>
            </svg>
            <span className="w-element c1ecb946">Produtos</span>
          </Link>
          <a className="w-element cxfmyo2 c1duku8a c1aly4eg czmubw1 c6oassu c1paxih4 c1fo4vub c1d2y0sw c1k0v7s c1kt19v2 c16qm41d cgq12ug c1p2fx3l">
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
              className="w-element c1b8czwk cqvpzie lucide lucide-message-square-text-icon lucide-message-square-text"
            >
              <path
                d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"
                className="w-element"
              ></path>
              <path d="M7 11h10" className="w-element"></path>
              <path d="M7 15h6" className="w-element"></path>
              <path d="M7 7h8" className="w-element"></path>
            </svg>
            <span className="w-element c1ecb946">Conversas</span>
          </a>
          <Link
            className="w-element cxfmyo2 c1duku8a c1aly4eg czmubw1 c6oassu c1paxih4 c1fo4vub c1d2y0sw c1k0v7s c1kt19v2 c16qm41d cgq12ug c1p2fx3l"
            to="/users"
          >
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
              className="w-element c1b8czwk cqvpzie lucide lucide-user-icon lucide-user"
            >
              <path
                d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
                className="w-element"
              ></path>
              <circle cx="12" cy="7" r="4" className="w-element"></circle>
            </svg>
            <span className="w-element c1ecb946">Usuários</span>
          </Link>
        </nav>
      </div>
      <a className="w-element cxfmyo2 czmubw1 c1txfwb5 ckuxw8l c1duku8a c1aly4eg c1kt19v2 c6oassu c1paxih4 c1fo4vub c1d2y0sw c16qm41d c1g20eth">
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
          className="w-element ckuxw8l c1b8czwk cqvpzie lucide lucide-log-out-icon lucide-log-out"
        >
          <path d="m16 17 5-5-5-5" className="w-element"></path>
          <path d="M21 12H9" className="w-element"></path>
          <path
            d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
            className="w-element"
          ></path>
        </svg>
        <span className="w-element c1ecb946">Sair</span>
      </a>
    </nav>
  );
};

export default Sidebar;
