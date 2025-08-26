import React from 'react';
import './ConfirmModal.css';

const ConfirmModal = ({ onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h3 className="modal-title">Confirm Deletion</h3>
        <p>Are you sure you want to delete this restaurant?</p>
        <div className="modal-actions">
          <button className="modal-button confirm" onClick={onConfirm}>Yes</button>
          <button className="modal-button cancel" onClick={onCancel}>No</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
