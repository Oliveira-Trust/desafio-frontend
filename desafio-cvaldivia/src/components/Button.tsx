import { ButtonProps } from "../types/button";
import { backgroundColors, textColors } from "./buttonStyles";

const Button = ({size, background, color, border, text, onClick}: ButtonProps) => {
  return (
    <button onClick={onClick} className={`btn-${size} ${textColors[color]} ${backgroundColors[background]} ${ border && `border border-${color}`} py-2 px-7 rounded text font-medium`}>
      {text}
    </button>
  );
}

export default Button;