import "./logoutModal.css";

type LogoutModalProps = {
  onConfirm: () => void;
  onCancel: () => void;
};

function LogoutModal({ onConfirm, onCancel }: LogoutModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Konfirmasi Logout</h3>
        <p>Apakah kamu yakin ingin logout?</p>

        <div className="modal-actions">
          <button className="btn-danger" onClick={onConfirm}>
            Ya
          </button>
          <button className="btn-secondary" onClick={onCancel}>
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogoutModal;
