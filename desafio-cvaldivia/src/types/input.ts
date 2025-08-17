export interface InputProps {
  id: string;
  placeholder: string;
  label: string;
  type: string;
  name: string;
  value: string;
  onChange: () => void;
  error: string;
  onBlur: () => void;
}