// import components
import Box from "../Box/index.js";

export type ErrorMessageProps = Omit<React.HTMLAttributes<HTMLParagraphElement>, "role">;

const ErrorMessage = ({ className, ...props }: ErrorMessageProps) => (
  <Box component="p" role="alert" className={className} {...props} />
);

export default ErrorMessage;
