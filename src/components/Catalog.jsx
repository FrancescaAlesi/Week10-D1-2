import { Component } from "react";
import {
  Button,
  ButtonGroup,
  Col,
  Container,
  Form,
  Row,
} from "react-bootstrap";
import fantasyBooks from "../data/fantasy.json";
import SingleBook from "./SingleBook";

const initialFilters = {
  searchQuery: "",
  maxPrice: "all",
};

class Catalogo extends Component {
  state = { filters: initialFilters, order: "title" };

  handleChange = (formControl) => {
    const { name, value } = formControl.target;
    this.setState((prevState) => ({
      filters: {
        ...prevState.filters,
        [name]: value,
      },
    }));
  };

  render() {
    const { filters, order } = this.state;

    const filteredBooks = fantasyBooks.filter((book) => {
      const matchesTitle = book.title
        .toLowerCase()
        .includes(filters.searchQuery.toLowerCase());
      const matchesPrice =
        filters.maxPrice === "all" || book.price <= Number(filters.maxPrice);
      return matchesTitle && matchesPrice;
    });

    const orderedBooks = filteredBooks.toSorted((a, b) =>
      order === "asc"
        ? a.price - b.price
        : order === "desc"
          ? b.price - a.price
          : a.title.localeCompare(b.title),
    );

    return (
      <Container className="my-4">
        <Row className="g-3 mb-3">
          <Col xs={12} md={8}>
            <Form.Group controlId="searchQuery">
              <Form.Label>Cerca un libro</Form.Label>
              <Form.Control
                type="search"
                name="searchQuery"
                value={filters.searchQuery}
                onChange={this.handleChange}
                placeholder="Titolo..."
              />
            </Form.Group>
          </Col>

          <Col xs={12} md={4}>
            <Form.Group controlId="maxPrice">
              <Form.Label>Prezzo massimo</Form.Label>
              <Form.Select
                name="maxPrice"
                value={filters.maxPrice}
                onChange={this.handleChange}
              >
                <option value="all">Tutti</option>
                <option value="10">Fino a 10 €</option>
                <option value="15">Fino a 15 €</option>
                <option value="20">Fino a 20 €</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <ButtonGroup className="mb-3">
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

        <p className="text-muted small mb-3">
            {orderedBooks.length} libri trovati
        </p>

        <Row className="g-3">
          {orderedBooks.map((book) => (
            <SingleBook key={book.asin} book={book} />
          ))}
        </Row>
      </Container>
    );
  }
}

export default Catalogo;
