import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import ThemeSwitcher from './ThemeSwitcher';

const Header = () => {
  const { theme } = useContext(ThemeContext);

  const getHeaderClass = () => {
    switch (theme) {
      case 'theme1':
        return 'header-theme1';
      case 'theme2':
        return 'header-theme2';
      case 'theme3':
        return 'header-theme3';
      default:
        return 'header-theme1';
    }
  };

  return (
    <header className={`header ${getHeaderClass()}`}>
      <div className="logo">ThemeSwitcher</div>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;