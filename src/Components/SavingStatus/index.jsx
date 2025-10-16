import { IconSavings } from "../icons";
import { ProgressBar } from "../ProgressBar";

export function SavingStatus() {
  return (
    <div className="flex flex-col gap-[40px]">
      <p className="text-secondary-income font-medium text-[15px] flex items-center gap-2 justify-center">
        <IconSavings/>
        Vamos economizar!
      </p>
      <ProgressBar percent={50} />
    </div>
  );
}
