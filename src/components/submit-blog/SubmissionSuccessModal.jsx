import { FaCheckCircle, FaTimes } from 'react-icons/fa';
import Button from '../ui/Button';

export default function SubmissionSuccessModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-success-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-white p-8 text-center shadow-xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-navy"
          aria-label="Close modal"
        >
          <FaTimes className="h-4 w-4" />
        </button>

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-light-blue text-primary">
          <FaCheckCircle className="h-8 w-8" aria-hidden="true" />
        </div>

        <h3
          id="submission-success-title"
          className="text-[length:var(--text-section)] font-bold text-navy"
        >
          Blog Submitted Successfully!
        </h3>

        <p className="mt-2 text-[length:var(--text-small)] text-muted">
          Thank you for your contribution. Our editorial team will review your guest post and get back to you soon.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button to="/" variant="outline-primary" className="rounded-full px-6">
            Back to Home
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={onClose}
            className="rounded-full px-6"
          >
            Submit Another
          </Button>
        </div>
      </div>
    </div>
  );
}
