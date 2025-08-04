import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const Contact = () => {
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
      <h1>Contact Us</h1>
      <p>Email: hr@hipster-inc.com</p>
      <p>Phone: +6582314107</p>
      <p>Address: #01-04, 75 Auer Rajah Crescent, 139953, Singapore</p>
    </div>
  );
};

export default Contact;