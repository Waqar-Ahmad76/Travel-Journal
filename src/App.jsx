import "./App.css";
import Header from "./Components/Header.jsx";
import Entry from "./Components/Entry.jsx";
import data from "./data.js";
function App() {
  const mappedData = data.map((trip) => {
    return <Entry key={trip.id} trip={trip} />;
  });

  return (
    <>
      <Header />

      {mappedData}
    </>
  );
}

export default App;
