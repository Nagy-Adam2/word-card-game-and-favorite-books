import React, { useState } from 'react';
import { Button, Form, Alert } from 'react-bootstrap';
import { auth } from '../../base';
import { signInWithEmailAndPassword } from "firebase/auth";

/** Props for the Login component. */
interface IProps {
  /** Callback function to execute on successful authentication. */
  onAuthSuccess: () => void;
  /** Callback function to switch the view to the registration form. */
  onSwitchToRegister: () => void;
}

const Login: React.FC<IProps> = ({ onAuthSuccess, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onAuthSuccess(); // Notify the parent component of the successful login.
    } catch (err: any) {
      switch (err.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-email':
          setError('Falsche E-Mail-Adresse oder falsches Passwort.');
          break;
        default:
          setError('Anmeldung fehlgeschlagen. Bitte versuchen Sie es später erneut.');
          break;
      }
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleLogin}>
        <Form.Group className="mb-3" controlId="loginEmail">
          <Form.Label>E-Mail-Adresse</Form.Label>
          <Form.Control type="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="loginPassword">
          <Form.Label>Passwort</Form.Label>
          <Form.Control type="password" placeholder="Passwort" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Form.Group>

        <div className="d-grid gap-2 mt-4">
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Wird bearbeitet...' : 'Anmelden'}
          </Button>
        </div>
      </Form>
      <div className="mt-3 text-center">
        <Button variant="link" onClick={onSwitchToRegister}>
          Noch kein Konto? Zur Registrierung wechseln
        </Button>
      </div>
    </>
  );
};

export default Login;