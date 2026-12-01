import { Component } from "react";
import {
  Button,
  ButtonGroup,
  Card,
  Col,
  Container,
  Row,
} from "react-bootstrap";
import fantasyBooks from "../data/fantasy.json";

const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

class Catalogo extends Component {
  state = { order: "title" };

  render() {
    const orderedBooks = fantasyBooks.toSorted((a, b) =>
      this.state.order === "asc"
        ? a.price - b.price
        : this.state.order === "desc"
          ? b.price - a.price
          : a.title.localeCompare(b.title),
    );

    return (
      <Container className="my-4">
        <ButtonGroup className="mb-4">
          <Button
            variant={this.state.order === "title" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "title" })}
          >
            Titolo
          </Button>

          <Button
            variant={this.state.order === "asc" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "asc" })}
          >
            Prezzo ↑
          </Button>

          <Button
            variant={this.state.order === "desc" ? "dark" : "outline-dark"}
            onClick={() => this.setState({ order: "desc" })}
          >
            Prezzo ↓
          </Button>
        </ButtonGroup>

        <Row className="g-3">
          {orderedBooks.map((book) => (
            <Col xs={12} sm={6} md={4} lg={3} key={book.asin}>
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={book.img}
                  alt={book.title}
                />
                <Card.Body className="d-flex flex-column justify-content-between">
                  <Card.Title className="fs-6 fw-bold">{book.title}</Card.Title>
                  <Card.Text className="mb-0">
                    {euro.format(book.price)}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default Catalogo;