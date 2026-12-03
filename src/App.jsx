import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import Navigation from "./components/fixedComponents/Navigation";
import Header from "./components/fixedComponents/Header";
import Footer from "./components/fixedComponents/Footer";
import Catalog from "./components/Catalog";
import fantasy from "./data/fantasy.json";

const App = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navigation />
      <Container as="main" className="flex-grow-1">
        <Header />
        <Catalog />
      </Container>
      <Footer />
    </div>
  );
};

export default App;
