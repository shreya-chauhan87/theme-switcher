import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const Button = ({ onClick, children }) => {
  const { theme } = useContext(ThemeContext);

  const getButtonClass = () => {
    switch (theme) {
      case 'theme1':
        return 'button-theme1';
      case 'theme2':
        return 'button-theme2';
      case 'theme3':
        return 'button-theme3';
      default:
        return 'button-theme1';
    }
  };

  return (
    <button className={`button ${getButtonClass()}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;