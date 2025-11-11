import React, { useState } from 'react';
import { Button, Form, Alert } from 'react-bootstrap';
import { auth } from '../../base';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

/** Props for the Registration component. */
interface IProps {
  /** Callback function to switch the view to the login form. */
  onSwitchToLogin: () => void;
  /** Callback function to notify parent about successful registration with display name. */
  onRegistrationSuccess: (displayName: string) => void;
}

const Registration: React.FC<IProps> = ({ onSwitchToLogin, onRegistrationSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [tacAccepted, setTacAccepted] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== passwordConfirm) {
      return setError('The two passwords do not match!');
    }
    if (!tacAccepted) {
      return setError('Please accept the terms and conditions!');
    }
    setError('');
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: fullName });
      onRegistrationSuccess(fullName); // Notify parent with the full name
      alert('Registration successful! You can now log in.');
      onSwitchToLogin(); // Switch back to the login view after successful registration.
    } catch (err: any) {
      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('This email address is already in use.');
          break;
        case 'auth/invalid-email':
          setError('Invalid email address format.');
          break;
        case 'auth/weak-password':
          setError('The password is too weak. It must be at least 6 characters long.');
          break;
        default:
          setError('Registration failed. Please try again later.');
          break;
      }
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleRegister}>
        <Form.Group className="mb-3" controlId="registerEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerFullName">
          <Form.Label>Full name</Form.Label>
          <Form.Control type="text" placeholder="Last name First name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerPasswordConfirm">
          <Form.Label>Confirm password</Form.Label>
          <Form.Control type="password" placeholder="Password again" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="tacCheckboxConfirm">
          <Form.Check
            type="checkbox"
            id="tac"
            checked={tacAccepted}
            onChange={(e) => setTacAccepted(e.target.checked)}
            label={<>I accept the <a className="subscribe" href="#" target="_blank" rel="noopener noreferrer">terms and conditions</a>.</>}
          />
        </Form.Group>

        <div className="d-grid gap-2 mt-4">
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Processing...' : 'Register'}
          </Button>
        </div>
      </Form>
      <div className="mt-3 text-center">
        <Button variant="link" onClick={onSwitchToLogin}>
          Already have an account? Switch to login
        </Button>
      </div>
    </>
  );
};

export default Registration;
