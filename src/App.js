import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";

function App() {
  return (
    <div className="App">
      <NavBar />
      <ItemListContainer mensaje="¡Bienvenido a nuestra tienda online!" />
    </div>
  );
}

export default App;
