import "./App.css";
import Header from "./Components/Header.jsx";
import Entry from "./Components/Entry.jsx";
import data from "./data.js";
function App() {
  const mappedData = data.map((trip) => {
    return (
      <Entry
        img={{
          src: trip.img.src,
          alt: trip.img.alt,
        }}
        title={trip.title}
        country={trip.country}
        googleMapsLink={trip.googleMapsLink}
        dates={trip.dates}
        text={trip.text}
      />
    );
  });

  return (
    <>
      <Header />
      
      {mappedData}
    </>
  );
}

export default App;
