import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const Card = ({ item }) => {
  const { theme } = useContext(ThemeContext);

  const getCardClass = () => {
    switch (theme) {
      case 'theme1':
        return 'card-theme1';
      case 'theme2':
        return 'card-theme2';
      case 'theme3':
        return 'card-theme3';
      default:
        return 'card-theme1';
    }
  };

  return (
    <div className={`card ${getCardClass()}`}>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  );
};

export default Card;