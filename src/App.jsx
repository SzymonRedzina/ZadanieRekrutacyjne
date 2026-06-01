import { useState, useEffect } from 'react';
import DynamicSearch from './DynamicSearch';
import './App.css';

function App() {
  const [availableOptions, setAvailableOptions] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const otherDataType = [
    "ul. Kwiatowa 45/3, 02-456 Warszawa",
    "ul. Lipowa 12, 61-789 Poznań",
    "al. Niepodległości 234, 30-084 Kraków",
    "ul. Słoneczna 8/12, 50-123 Wrocław",
    "ul. Grunwaldzka 156, 80-245 Gdańsk"
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=name");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        const countryNames = data.map((country) => country.name.common.toLowerCase());
        setAvailableOptions([...otherDataType, ...countryNames]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    
    fetchData();
  }, []);

  return (
    <div className="App">
      <h1>Wybierz kraje lub adresy, które chcesz odwiedzić</h1>
      
      <h2 className="exampleTitle">Przykładowe dane:</h2>
      <ol className="exampleList">
        <li>ul. Kwiatowa 45/3, 02-456 Warszawa</li>
        <li>ul. Lipowa 12, 61-789 Poznań</li>
        <li>united kingdom</li>
        <li>trynidad and tobago</li>
      </ol>
      
   <DynamicSearch 
        options={availableOptions}
        value={selectedItems}
        onChange={setSelectedItems}
        placeholder="Wpisz nazwę kraju lub adres..."
        allowCustomValues={true}
      />

      
    </div>
  );
}

export default App;