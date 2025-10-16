import { IconSearch } from "../icons";

export function SearchInput(props) {
  return (
    <div className=" w-full max-w-[780px] h-12 bg-neutral-surface flex items-center gap-3 px-4 py-2 rounded-[20px] border border-transparent ease-in hover:border-[#d6ff62] focus-within:border-[#d6ff62] focus-within:ring-1 focus-within:ring-[#d6ff62] transition-all">
      <IconSearch />
      <input
        placeholder="Procure suas finanças aqui"
        className="text-neutral-text flex-1 bg-transparent border-0 focus:outline-none placeholder-neutral-text/40"
        {...props}
      />
    </div>
  );
}
