"use client";
import { useForm, ValidationError } from "@formspree/react";

function FeedbackForm() {
  const [state, handleSubmit] = useForm("mpqgllgk");
  if (state.succeeded) return <p>Thanks!</p>;
  return (
    <form onSubmit={handleSubmit}>
      <input type="email" name="email" required />
      <ValidationError field="email" errors={state.errors} />
      <textarea name="message" required />
      <ValidationError field="message" errors={state.errors} />
      <button type="submit" disabled={state.submitting}>
        Send
      </button>
    </form>
  );
}

export default FeedbackForm;
