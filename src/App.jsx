// import { ThemeProvider } from './contexts/ThemeContext';
// // import { ThemeProvider } from './contexts/ThemeContext';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Header';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import "./styles/global.css"; // Recommended addition
// import "./styles/themes/theme1.css";
// import "./styles/themes/theme2.css";
// import "./styles/themes/theme3.css";

// function App() {
//   return (
//     <ThemeProvider>
//       <Router>
//         <Header />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </Router>
//     </ThemeProvider>
//   );
// }

// export default App;
import { ThemeProvider } from './contexts/ThemeContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import "./styles/global.css"; // Recommended addition
import "./styles/themes/theme1.css";
import "./styles/themes/theme2.css";
import "./styles/themes/theme3.css";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app-container"> {/* Added container div */}
          <Header />
          <main> {/* Semantic HTML improvement */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* Optional: 404 fallback route */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;