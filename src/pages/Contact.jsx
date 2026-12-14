import { useState } from "react";

const emptyForm = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address, for example name@example.com.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    // Remove the error for this field as soon as the user edits it.
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSubmittedName("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const foundErrors = validate(values);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      // There is no backend, so the message is not sent anywhere.
      setSubmittedName(values.name.trim());
      setValues(emptyForm);
    }
  }

  return (
    <div className="page">
      <h1>Contact</h1>
      <p className="lead">Fill in the form below. All fields are required.</p>

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={values.message}
            onChange={handleChange}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="field-error">
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className="btn">
          Send message
        </button>

        {submittedName && (
          <p className="form-success" role="status">
            Thank you, {submittedName}. Your form was checked and is valid. This demo app has no
            server, so your message was not actually sent.
          </p>
        )}
      </form>
    </div>
  );
}
