import { Component } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";

const EMPTY = { comment: "", rate: "1" };

class AddComment extends Component {
  state = {
    comment: { ...EMPTY },
    esito: null,
    isSending: false,
  };
  
  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin) {
      this.setState({ comment: { ...EMPTY }, esito: null });
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      comment: { ...prev.comment, [name]: value },
    }));
  };

  sendComment = async (e) => {
    e.preventDefault();
    this.setState({ isSending: true, esito: null });
    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        body: JSON.stringify({
          comment: this.state.comment.comment,
          rate: Number(this.state.comment.rate),
          elementId: this.props.asin,
        }),
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      this.setState({ comment: { ...EMPTY }, esito: "ok" });
      this.props.onCommentAdded();
    } catch (err) {
      this.setState({ esito: `Invio non riuscito (${err.message})` });
    } finally {
      this.setState({ isSending: false });
    }
  };

  render() {
    const { comment, esito, isSending } = this.state;

    return (
      <Form onSubmit={this.sendComment} className="mb-3">
        <Form.Group className="mb-2" controlId="commentText">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            type="text"
            name="comment"
            placeholder="Inserisci qui il testo"
            value={comment.comment}
            onChange={this.handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="commentRate">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select
            name="rate"
            value={comment.rate}
            onChange={this.handleChange}
          >
            {["1", "2", "3", "4", "5"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Button type="submit" disabled={isSending}>
          {isSending ? "Invio…" : "Invia"}
        </Button>
        {esito === "ok" && (
          <Alert variant="success" className="mt-2">
            Recensione inviata!
          </Alert>
        )}
        {esito && esito !== "ok" && (
          <Alert variant="danger" className="mt-2">
            Errore: {esito}
          </Alert>
        )}
      </Form>
    );
  }
}

export default AddComment;