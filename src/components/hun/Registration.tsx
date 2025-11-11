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
      return setError('A két jelszó nem egyezik!');
    }
    if (!tacAccepted) {
      return setError('Kérjük fogadja el a felhasználási feltételeket!');
    }
    setError('');
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: fullName });
      onRegistrationSuccess(fullName); // Notify parent with the full name
      alert('Sikeres regisztráció! Most már bejelentkezhetsz.');
      onSwitchToLogin(); // Switch back to the login view after successful registration.
    } catch (err: any) {
      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('Ez az email cím már foglalt.');
          break;
        case 'auth/invalid-email':
          setError('Érvénytelen email cím formátum.');
          break;
        case 'auth/weak-password':
          setError('A jelszó túl gyenge. Legalább 6 karakter hosszúnak kell lennie.');
          break;
        default:
          setError('Sikertelen regisztráció. Kérjük, próbálja újra később.');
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
          <Form.Label>Email cím</Form.Label>
          <Form.Control type="email" placeholder="nev@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerFullName">
          <Form.Label>Teljes név</Form.Label>
          <Form.Control type="text" placeholder="Vezetéknév Keresztnév" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerPassword">
          <Form.Label>Jelszó</Form.Label>
          <Form.Control type="password" placeholder="Jelszó" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerPasswordConfirm">
          <Form.Label>Jelszó megerősítése</Form.Label>
          <Form.Control type="password" placeholder="Jelszó újra" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="tacCheckboxConfirm">
          <Form.Check 
            type="checkbox"
            id="tac"
            checked={tacAccepted}
            onChange={(e) => setTacAccepted(e.target.checked)}
            label={<>Elfogadom a <a className="subscribe" href="#" target="_blank" rel="noopener noreferrer">felhasználási feltételeket</a>.</>}
          />
        </Form.Group>

        <div className="d-grid gap-2 mt-4">
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Folyamatban...' : 'Regisztráció'}
          </Button>
        </div>
      </Form>
      <div className="mt-3 text-center">
        <Button variant="link" onClick={onSwitchToLogin}>
          Van már fiókod? Váltás bejelentkezésre
        </Button>
      </div>
    </>
  );
};

export default Registration;
