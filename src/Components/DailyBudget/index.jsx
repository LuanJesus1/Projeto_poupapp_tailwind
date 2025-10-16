const Formater = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export function DailyBudget({ value }) {
    return (
        <p className="m-0 text-center leading[125%]  text-primary-highlight text-2xl font-mono">
            {Formater.format(value)} por dia 
        </p>
    )
}