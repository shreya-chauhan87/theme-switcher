import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const About = () => {
  const { theme } = useContext(ThemeContext);

  const getContentClass = () => {
    switch (theme) {
      case 'theme1':
        return 'content-theme1';
      case 'theme2':
        return 'content-theme2';
      case 'theme3':
        return 'content-theme3';
      default:
        return 'content-theme1';
    }
  };

  return (
    <div className={`content ${getContentClass()}`}>
      <h1>About Us</h1>
      <p>This is a React application demonstrating theme switching capabilities.</p>
      <p>We use React Context API to manage the theme state across the application.</p>
    </div>
  );
};

export default About;