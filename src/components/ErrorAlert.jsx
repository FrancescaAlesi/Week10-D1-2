import { Alert } from "react-bootstrap";

const ErrorAlert = ({ message }) => {
    return <Alert variant='danger'>{message}</Alert>;
};

export default ErrorAlert;