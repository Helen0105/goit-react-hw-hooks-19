import './Button.css';

function Button({ onClick }) {
  return (
    <div className="button-wrapper">
      <button type="button" className="load-more-btn" onClick={onClick}>
        Load more
      </button>
    </div>
  );
}

export default Button;
