const Input = ({ className = "", ...props }) => (
  <input className={`nc-ui-input ${className}`.trim()} {...props} />
);

export default Input;
