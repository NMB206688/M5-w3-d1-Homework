import React, { useState } from "react";
import { Container, Card, Button, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [fbData, setFbData] = useState(null);

  // Mock Facebook login
  const fakeLogin = () => {
    setLoggedIn(true);
    setFbData({
      name: "John Doe",
      email: "john.doe@example.com",
      picture: "https://i.pravatar.cc/150?img=3", // placeholder avatar
    });
  };

  // Mock form login
  const handleFormLogin = (e) => {
    e.preventDefault();
    setLoggedIn(true);
    setFbData({
      name: "Jane Smith",
      email: "jane.smith@example.com",
      picture: "https://i.pravatar.cc/150?img=5",
    });
  };

  return (
    <Container className="page">
      {!loggedIn ? (
        <Card className="loginCard">
          <Card.Body>
            <Card.Title className="mb-3 text-center">Welcome</Card.Title>

            {/* Mock Email/Password Form */}
            <Form onSubmit={handleFormLogin}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="you@example.com" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="••••••••" />
              </Form.Group>
              <Button type="submit" variant="secondary" className="w-100">
                Login
              </Button>
            </Form>

            <div className="divider">or</div>

            {/* Mock Facebook Button */}
            <Button variant="primary" className="fbBtn" onClick={fakeLogin}>
              Continue with Facebook
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <Home
          fbname={fbData?.name}
          fbemail={fbData?.email}
          fbpic={fbData?.picture}
          onLogout={() => {
            setLoggedIn(false);
            setFbData(null);
          }}
        />
      )}
    </Container>
  );
}

// Home component (after login)
function Home({ fbname, fbemail, fbpic, onLogout }) {
  return (
    <Card className="homeCard">
      <Card.Body className="text-center">
        <img src={fbpic} alt="profile" className="profilePic" />
        <h3 className="mt-3">Hi, {fbname}!</h3>
        <p className="text-muted">{fbemail}</p>
        <Button variant="outline-danger" onClick={onLogout}>
          Log out
        </Button>
      </Card.Body>
    </Card>
  );
}
