import { useContext, useEffect, useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { ThemeContext } from '../contexts/ThemeContext';

const Home = () => {
  const { theme } = useContext(ThemeContext);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      try {
        // In a real app, you would fetch from an actual API
        const mockData = [
          { id: 1, title: 'Card 1', description: 'This is the first card' },
          { id: 2, title: 'Card 2', description: 'This is the second card' },
          { id: 3, title: 'Card 3', description: 'This is the third card' },
        ];
        setCards(mockData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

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

  const handleButtonClick = () => {
    alert('Button clicked!');
  };

  return (
    <div className={`content ${getContentClass()}`}>
      <h1>Welcome to our Theme Switcher App</h1>
      <p>This is a demo application that shows how to switch between different themes in React.</p>
      
      <Button onClick={handleButtonClick}>Click Me</Button>
      
      <div className="cards-container">
        {cards.map((card) => (
          <Card key={card.id} item={card} />
        ))}
      </div>
    </div>
  );
};

export default Home;