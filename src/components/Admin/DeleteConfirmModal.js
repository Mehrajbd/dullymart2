'use client';

import styles from './DeleteConfirmModal.module.css';

export default function DeleteConfirmModal({ isOpen, onConfirm, onCancel, productName }) {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.warningIcon}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          </div>
        </div>
        
        <div className={styles.content}>
          <h3>Confirm Deletion</h3>
          <p>Are you sure you want to delete <strong>"{productName}"</strong>? This action is permanent and cannot be undone.</p>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onCancel}>Keep It</button>
          <button className={styles.deleteBtn} onClick={onConfirm}>
            Delete Forever
          </button>
        </div>
      </div>
    </div>
  );
}
