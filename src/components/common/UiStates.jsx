import { AlertCircle, Inbox, RefreshCw } from "lucide-react";

export const LoadingState = ({ message = "Loading..." }) => (
  <div className="nc-ui-state" role="status" aria-live="polite">
    <span className="nc-ui-spinner" aria-hidden="true" />
    <p>{message}</p>
  </div>
);

export const ErrorState = ({
  title = "Something went wrong",
  message = "We couldn’t load this right now. Please try again.",
  onRetry,
}) => (
  <div className="nc-ui-state nc-ui-state--error" role="alert">
    <span className="nc-ui-state-icon"><AlertCircle size={20} /></span>
    <h3>{title}</h3>
    <p>{message}</p>
    {onRetry && (
      <button type="button" className="nc-ui-state-action" onClick={onRetry}>
        <RefreshCw size={14} /> Try again
      </button>
    )}
  </div>
);

export const EmptyState = ({
  title = "Nothing here just yet",
  message = "There’s nothing to show at the moment. Check back soon.",
}) => (
  <div className="nc-ui-state">
    <span className="nc-ui-state-icon"><Inbox size={20} /></span>
    <h3>{title}</h3>
    <p>{message}</p>
  </div>
);
