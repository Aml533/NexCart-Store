const Button = ({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) => (
  <button
    type={type}
    className={`nc-ui-button nc-ui-button--${variant} ${className}`.trim()}
    {...props}
  >
    {children}
  </button>
);

export default Button;
