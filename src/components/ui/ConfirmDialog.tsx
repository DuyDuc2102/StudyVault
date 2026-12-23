import React, { useState } from 'react';
import { Button } from './Button';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  danger?: boolean;
  /** Optional text the user must type verbatim to confirm */
  requireText?: string;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Xác nhận',
  danger = false,
  requireText,
}) => {
  const [typed, setTyped] = useState('');
  const canConfirm = !requireText || typed.trim() === requireText.trim();

  const handleClose = () => {
    setTyped('');
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title={title} size="sm">
      <p className="text-sm text-muted leading-relaxed">{description}</p>
      {requireText && (
        <div className="mt-3">
          <label className="block text-xs text-muted mb-1">
            Nhập <code className="font-mono text-text bg-surface-2 px-1 py-0.5 rounded">{requireText}</code> để xác nhận:
          </label>
          <input
            type="text"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-bg border border-border rounded-md text-text"
            autoFocus
          />
        </div>
      )}
      <div className="flex justify-end gap-2 mt-5">
        <Button variant="secondary" onClick={handleClose}>
          Huỷ
        </Button>
        <Button
          variant={danger ? 'danger' : 'primary'}
          disabled={!canConfirm}
          onClick={() => {
            onConfirm();
            setTyped('');
            onClose();
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
};
