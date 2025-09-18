import { userInterface } from "./user";

interface ModalProps {
  isOpen: boolean;
  setActiveModal: React.Dispatch<React.SetStateAction<'add' | 'edit' | 'delete' | null>>;
}

interface EditModalProps {
  isOpen: boolean;
  setActiveModal: React.Dispatch<React.SetStateAction<'add' | 'edit' | 'delete' | null>>;
  selectedUser: userInterface | null;
}

export { EditModalProps, ModalProps };