interface CatalogNotificationsProps {
  successMessage: string;
  formError: string;
}

export default function CatalogNotifications({
  successMessage,
  formError,
}: CatalogNotificationsProps) {
  return (
    <>
      {successMessage && (
        <p
          className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          role="status"
        >
          {successMessage}
        </p>
      )}

      {formError && (
        <p
          className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          role="alert"
        >
          {formError}
        </p>
      )}
    </>
  );
}
