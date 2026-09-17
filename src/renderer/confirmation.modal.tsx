import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle
} from "@headlessui/react";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState
} from "react";

interface ConfirmationModalNode {
  children: ReactNode;
}

type ConfirmationModalProps = {
  title?: string;
  description?: string;
  onClick?: () => void;
  onClose?: () => void;
};

type ConfirmationModalContextType = (props: ConfirmationModalProps) => void;

const ConfirmationModalContext =
  createContext<ConfirmationModalContextType>(undefined);

export const useConfirmationModalContext = () => {
  const context = useContext(ConfirmationModalContext);
  if (!context) {
    throw new Error(
      "useConfirmationModalContext deve ser usado com <ConfirmationModal>",
    );
  }
  return context;
};

const ConfirmationModal: React.FC<ConfirmationModalNode> = ({ children }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [modalProps, setModalProps] = useState<ConfirmationModalProps>(null);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => buttonRef.current?.focus());
    }
  }, [isOpen]);

  const handleConfirmationModal = (props: ConfirmationModalProps) => {
    setIsOpen(true);
    setModalProps(props);
  };

  const handleConfirm = () => {
    if (modalProps?.onClick) {
      modalProps.onClick();
    }
    setIsOpen(false);
  };

  const handleClose = () => {
    if (modalProps?.onClose) {
      modalProps.onClose();
    }
    setIsOpen(false);
  };

  return (
    <ConfirmationModalContext.Provider value={handleConfirmationModal}>
      {children}
      <Dialog
        open={isOpen}
        onClose={handleClose}
        className="w-element cx3fugq c1ek0g2j c2ke4db c1t4wgng c1ev4an9 cxfmyo2 c1hmfqf2 c1qq6zm2 c1kioyyu"
      >
        <DialogPanel className="w-element cmd2wlk c1bscqbg chckrb8 csb2mrn c1o7ok59 cxfmyo2 c144wjom c64snc5 c17t2jqj c1inbx50 c10hqv7b cakzhz0 c28x5g0 c17jjolh c162qxl7">
          <div className="w-element">
            <DialogTitle className="w-element c1e6jxa c1emytx9">
              {modalProps?.title}
            </DialogTitle>
            <Description className="w-element c1ils46z c7c7ugw">
              {modalProps?.description}
            </Description>
          </div>
          <button
            ref={buttonRef}
            onClick={handleConfirm}
            className="w-element cjdogvm c142tzk3 c1xqd8vm c93bdri c1fz7jek c3w2heb ctl7fcp c1dousxs c1nnmki5 czii5ua c1qbf4nm cwxgsz cwl5cql c1hsujpy cao8p9j c1f66oib c162qxl4"
          >
            Confirmar
          </button>
        </DialogPanel>
      </Dialog>
    </ConfirmationModalContext.Provider>
  );
};

export default ConfirmationModal;
