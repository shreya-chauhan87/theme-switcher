import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const ThemeSwitcher = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };

  return (
    <div className="theme-switcher">
      <select value={theme} onChange={handleThemeChange}>
        <option value="theme1">Theme 1 - Minimalist</option>
        <option value="theme2">Theme 2 - Dark</option>
        <option value="theme3">Theme 3 - Colorful</option>
      </select>
    </div>
  );
};

export default ThemeSwitcher;