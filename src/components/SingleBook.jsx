import { Component } from "react";
import { Card, Col, Modal } from "react-bootstrap";
import CommentArea from "./CommentArea";

const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

class SingleBook extends Component {
  state = {
    selected: false,
  };

  apri = () => this.setState({ selected: true });
  chiudi = () => this.setState({ selected: false });

  render() {
    const { book } = this.props;
    return (
      <Col xs={12} sm={6} md={4} lg={3}>
        <Card
          className={
            "h-100 book-cover" + (this.state.selected ? " selected" : "")
          }
          onClick={this.apri}
        >
          <Card.Img variant="top" src={book.img} alt={book.title} />
          <Card.Body className="d-flex flex-column justify-content-between">
            <Card.Title className="fs-6 fw-bold">{book.title}</Card.Title>
            <Card.Text className="mb-0">{euro.format(book.price)}</Card.Text>
          </Card.Body>
        </Card>

        <Modal
          show={this.state.selected}
          onHide={this.chiudi}
          centered
          scrollable
        >
          <Modal.Header closeButton>
            <Modal.Title className="fs-5">
              Recensioni · {book.title}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <CommentArea asin={book.asin} />
          </Modal.Body>
        </Modal>
      </Col>
    );
  }
}

export default SingleBook;