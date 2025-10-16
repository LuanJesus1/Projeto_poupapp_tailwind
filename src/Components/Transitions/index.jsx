import transactions from "../../../transactions.json";

function formatCurrency(value) {
  const abs = Math.abs(value).toFixed(2);
  return `${value < 0 ? "-" : ""}R$ ${abs}`;
}

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("pt-BR");
  } catch {
    return iso;
  }
}

export function Transitions({ items }) {
  const list = items ?? transactions;

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3">
        {list.map((t, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center bg-neutral-surface p-3 rounded-lg"
          >
            <div>
              <div className="text-sm text-neutral-text">{t.description}</div>
              <div className="text-xs text-neutral-muted">
                {formatDate(t.date)}
              </div>
            </div>
            <div
              className={
                "font-medium " +
                (t.value < 0
                  ? "text-secondary-expense"
                  : "text-secondary-income")
              }
            >
              {formatCurrency(t.value)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Transitions;
