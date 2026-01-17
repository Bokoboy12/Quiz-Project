import "./subtestModal.css";

type SubtestModalProps = {
  onConfirm: () => void;
  onCancel: () => void;
};

function SubtestModal({ onConfirm, onCancel }: SubtestModalProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-subtest">
        <h3>
          Mulai <span>MiniQuiz</span> ?
        </h3>

        <div className="modal-actions">
          <button className="btn-primary" onClick={onConfirm}>
            Start Quiz
          </button>
          <button className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default SubtestModal;
