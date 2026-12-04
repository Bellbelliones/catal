interface FormErrorProps {
  message: string;
  id?: string;
}

export function FormError({ message, id }: FormErrorProps) {
  if (!message.trim()) {
    return null;
  }

  return (
    <div id={id} className="alert alert-danger" role="alert">
      {message}
    </div>
  );
}