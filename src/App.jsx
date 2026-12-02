import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navigation from './components/fixedComponents/Navigation';
import Header from './components/fixedComponents/Header';
import Footer from './components/fixedComponents/Footer';
import Catalogo from './components/Catalog';

function App() {
    return (
        <div className='d-flex flex-column min-vh-100'>
            <Navigation />
            <main className='flex-grow-1'>
                <Header />
                <Catalogo />
            </main>
            <Footer />
        </div>
    );
}

export default App;
