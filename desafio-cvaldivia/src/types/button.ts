export interface ButtonProps {
  size: 'base' | 'large' | 'extended';
  background: string;
  color: string;
  border: boolean;
  text: string;
  onClick: () => void;
}