import logo from "../../assets/logo.svg";

export const Aside = () => {
  return (
    <aside className="bg-neutral-surface max-w-[282px] min-h-screen py-[80px] px-[40px] flex flex-col items-center gap-[350px] leading-[120%] ">
      <img src={logo} alt="PoupApp logo" />
      <p className="text-neutral-text  text-xs">Este site foi feito pelo aluno Luan de Jesus em curso Alura, sem fins lucrativos</p>
    </aside>
  );
};
