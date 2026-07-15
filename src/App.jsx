import { useState } from 'react';
import './index.css';

const dataGlasses = [
  { id: 1, price: 30, name: 'GUCCI G8850U', url: '/glassesImage/v1.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 2, price: 50, name: 'GUCCI G8759H', url: '/glassesImage/v2.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 3, price: 30, name: 'DIOR D6700HQ', url: '/glassesImage/v3.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 4, price: 70, name: 'DIOR D6005U', url: '/glassesImage/v4.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 5, price: 40, name: 'PRADA P8750', url: '/glassesImage/v5.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 6, price: 60, name: 'PRADA P9700', url: '/glassesImage/v6.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 7, price: 80, name: 'FENDI F8750', url: '/glassesImage/v7.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 8, price: 100, name: 'FENDI F8500', url: '/glassesImage/v8.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' },
  { id: 9, price: 60, name: 'FENDI F4300', url: '/glassesImage/v9.png', desc: 'Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.' }
];

function App() {
  const [selectedGlass, setSelectedGlass] = useState(null);

  const handleSelectGlass = (glass) => {
    setSelectedGlass(glass);
  };

  return (
    <div className="container">
      <h1 className="title">TRY GLASSES APP ONLINE</h1>
      
      <div className="models-container">
        <div className="model">
          <img src="/glassesImage/model.jpg" alt="Model Left" />
        </div>
        <div className="model">
          <img src="/glassesImage/model.jpg" alt="Model Right" />
          {selectedGlass && (
            <div className="glass-overlay">
              <img src={selectedGlass.url} alt="glasses" className="glass-img" />
              <div className="glass-info">
                <h3>{selectedGlass.name}</h3>
                <p>{selectedGlass.desc}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="glasses-list">
        {dataGlasses.map((glass) => (
          <img 
            key={glass.id}
            src={`/glassesImage/g${glass.id}.jpg`} 
            alt={glass.name}
            className="glass-item"
            onClick={() => handleSelectGlass(glass)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
