const ErrorPopup = ({ message, onClose }) => {
  if (!message) {
    return null;
  }

  return (
    <div className="error-popup" role="alert">
      <div>
        <strong>Something went wrong</strong>
        <p>{message}</p>
      </div>
      <button type="button" className="error-popup__close" onClick={onClose}>
        Close
      </button>
    </div>
  );
};

export default ErrorPopup;
