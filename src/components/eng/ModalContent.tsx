import React from 'react';
import { Modal } from 'react-bootstrap';
import Auth from '../Auth';

/** Props for the Auth component. */
interface IProps {
  /** Controls the visibility of the modal. */
  show: boolean;
  /** Function to call when the modal is requested to be closed. */
  handleClose: () => void;
  /** Callback function to execute on successful authentication. */
  onAuthSuccess: () => void;
  /** Callback function to notify parent about successful registration with display name. */
  onRegistrationSuccess: (displayName: string) => void;
}

/**
 * A modal component for displaying authentication forms (Login/Registration).
 */
const ModalContent: React.FC<IProps> = ({ show, handleClose, onAuthSuccess, onRegistrationSuccess }) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Account</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Auth onAuthSuccess={onAuthSuccess} onRegistrationSuccess={onRegistrationSuccess} />
      </Modal.Body>
    </Modal>
  );
};

export default ModalContent;
