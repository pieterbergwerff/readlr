// import components
import Text, { type TextProps } from "../Text";

export type ErrorMessageProps = Omit<TextProps, "role">;

const ErrorMessage = ({ className, ...props }: ErrorMessageProps) => (
  <Text role="alert" className={className} {...props} />
);

export default ErrorMessage;
