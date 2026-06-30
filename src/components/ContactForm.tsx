"use client";
import { useForm } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mpqgllgk");

  return (
    <section
      className="pb-24 mx-auto w-full  dark:bg-backgroundBlue"
      id="contact"
    >
      <div className="max-w-3xl px-6 mx-auto">
        {state.succeeded ? (
          <h2 className="heading-1 text-center">Thank you for signing up!</h2>
        ) : (
          <div className="rounded-3xl  bg-card p-8 md:p-12">
            <div className="mb-10">
              <h1 className="heading-1">Have Feedback?</h1>

              <p className="mt-4 leading-7">
                We&apos;d love to hear from you. Whether you&apos;ve found a
                bug, have an idea for a new feature, or simply need a hand
                getting started, your feedback helps make the app better.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Category
                </label>

                <select
                  name="category"
                  id="category"
                  className="w-full rounded-xl border border-border border-lightGrey bg-background px-4 py-3 text-foreground outline-none transition focus:border-primary"
                >
                  <option>Feature Request</option>
                  <option>Bug Report</option>
                  <option>General Feedback</option>
                  <option>Help & Support</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Email Address
                </label>

                <input
                  name="email"
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-border border-lightGrey bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary"
                />

                <p className="mt-2 text-sm text-muted-foreground">
                  Optional, but include it if you&apos;d like a reply.
                </p>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Message
                </label>

                <textarea
                  required
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us what's on your mind..."
                  className="w-full resize-none rounded-xl border border-border border-lightGrey bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary"
                />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="mx-auto block items-center px-8 py-3 bg-amber-500 dark:bg-black/20 text-white border border-white/20 rounded-lg hover:dark:bg-black/40 hover:bg-darkOrange transition-colors font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                Submit
              </button>

              <p className="text-center text-sm text-muted-foreground">
                We read every message and typically reply within 1–2 business
                days.
              </p>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
