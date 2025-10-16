import accounts from "../../../accounts.json";

function formatCurrency(value) {
  return `R$ ${Number(value).toFixed(2)}`;
}

export function Account({ items }) {
  const list = items ?? accounts;

  return (
    <div className="w-full">
      <div className="flex flex-col gap-3">
        {list.map((a, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center bg-neutral-surface p-3 rounded-lg"
          >
            <div className="font-medium text-neutral-text">{a.bank}</div>
            <div className="text-sm text-neutral-muted">
              {formatCurrency(a.balance)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Account;
