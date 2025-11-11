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
      return setError('Die beiden Passwörter stimmen nicht überein!');
    }
    if (!tacAccepted) {
      return setError('Bitte akzeptieren Sie die Geschäftsbedingungen!');
    }
    setError('');
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: fullName });
      onRegistrationSuccess(fullName); // Notify parent with the full name
      alert('Registrierung erfolgreich! Sie können sich jetzt anmelden.');
      onSwitchToLogin(); // Switch back to the login view after successful registration.
    } catch (err: any) {
      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('Diese E-Mail-Adresse wird bereits verwendet.');
          break;
        case 'auth/invalid-email':
          setError('Ungültiges E-Mail-Adressformat.');
          break;
        case 'auth/weak-password':
          setError('Das Passwort ist zu schwach. Es muss mindestens 6 Zeichen lang sein.');
          break;
        default:
          setError('Registrierung fehlgeschlagen. Bitte versuchen Sie es später erneut.');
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
          <Form.Label>E-Mail-Adresse</Form.Label>
          <Form.Control type="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerFullName">
          <Form.Label>Vollständiger Name</Form.Label>
          <Form.Control type="text" placeholder="Nachname Vorname" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerPassword">
          <Form.Label>Passwort</Form.Label>
          <Form.Control type="password" placeholder="Passwort" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="registerPasswordConfirm">
          <Form.Label>Passwort bestätigen</Form.Label>
          <Form.Control type="password" placeholder="Passwort erneut" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="tacCheckboxConfirm">
          <Form.Check
            type="checkbox"
            id="tac"
            checked={tacAccepted}
            onChange={(e) => setTacAccepted(e.target.checked)}
            label={<>Ich akzeptiere die <a className="subscribe" href="#" target="_blank" rel="noopener noreferrer">Geschäftsbedingungen</a>.</>}
          />
        </Form.Group>

        <div className="d-grid gap-2 mt-4">
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Wird bearbeitet...' : 'Registrieren'}
          </Button>
        </div>
      </Form>
      <div className="mt-3 text-center">
        <Button variant="link" onClick={onSwitchToLogin}>
          Haben Sie bereits ein Konto? Zur Anmeldung wechseln
        </Button>
      </div>
    </>
  );
};

export default Registration;
