import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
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

const ConfirmationModalContext = createContext<ConfirmationModalContextType>(
  () => {},
);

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
  const [modalProps, setModalProps] = useState<ConfirmationModalProps>();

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
        className="absolute inset-0 z-50 flex items-center justify-center bg-black/30 px-4 py-12"
      >
        <DialogPanel className="flex flex-col max-h-full max-w-md gap-7 rounded-2xl bg-card p-8 shadow-2xl">
          <div className="flex flex-col overflow-auto px-2">
            <DialogTitle className="text-center text-xl font-bold tracking-tight text-foreground">
              {modalProps?.title}
            </DialogTitle>
            <Description className="whitespace-break-spaces mt-5 text-sm text-muted-foreground">
              {modalProps?.description}
            </Description>
          </div>
          <button
            ref={buttonRef}
            onClick={handleConfirm}
            className="mt-4 w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            Confirmar
          </button>
        </DialogPanel>
      </Dialog>
    </ConfirmationModalContext.Provider>
  );
};

export default ConfirmationModal;
