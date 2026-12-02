import { Col, Card } from "react-bootstrap";

const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

const SingleBook = ({ book }) => {
  return (
    <Col xs={12} sm={6} md={4} lg={3}>
        <Card className="h-100">
            <Card.Img variant="top" src={book.img} alt={book.title} />
            <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title className="fs-6 fw-bold">{book.title}</Card.Title>
                <Card.Text className="mb-0">{euro.format(book.price)}</Card.Text>
            </Card.Body>
        </Card>
    </Col>
  );
};

export default SingleBook;