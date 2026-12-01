import { Container, Row, Col } from 'react-bootstrap';

const Header = () => {
    return (
        <header className='bg-light py-5 mb-4 text-center'>
            <Container>
                <h1 className='display-5 fw-bold'>Benvenuti su EpiBooks!</h1>
                <p className='fs-5 text-muted mb-0'>
                    Il catalogo dei libri fantasy
                </p>
            </Container>
        </header>
    );
}

export default Header;