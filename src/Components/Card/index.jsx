function Card({ children }) {
  return (
    <div className="bg-neutral-surface rounded-[24px] flex flex-col ">
      {children}
    </div>
  );
}

export function CardHeader({ children }) {
  return <div className="bg-neutral-header p-4 text-center rounded-t-[24px] text-xl leading-[120%] font-bold">{children}</div>;
}

export function CardBody({ children }) {
  return <div className="py-[24px] px-[16px] flex-grow flex flex-col justify-center ">{children}</div>;
}

Card.Header = CardHeader;
Card.Body = CardBody;

export default Card;
