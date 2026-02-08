import * as React from "react";

interface EmailTemplateProps {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export function EmailTemplate({
  firstName,
  lastName,
  email,
  message,
}: EmailTemplateProps) {
  return (
    <div>
      <h1>
        Hello from, {firstName} {lastName}!
      </h1>
      <h3>Email: {email}</h3>
      <h3>Message: {message}</h3>
    </div>
  );
}
