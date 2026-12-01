import { Container, Row, Col } from 'react-bootstrap';

const Header = () => {
    return (
        <Container className='my-4'>
            <Row className='justify-content-center'>
                <Col xs={12} md={10} lg={8}>
                    <div className='p-5 bg-light rounded-3 text-center shadow-sm'>
                        <h1 className='display-5 fw-bold'>Benvenuti su EpiBooks!</h1>
                        <p className='fs-5 text-muted mb-0'>
                            Il catalogo dei libri fantasy
                        </p>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default Header;