export function ProgressBar({ percent }) {
    return(
        <div className="bg-neutral-darker rounded-lg overflow-hidden w-full h-[30px]  border-[1px] border-primary-highlight">
            <div
            className="bg-primary-highlight text-neutral-darker h-full flex items-center justify-center font-medium transition-all  "
            style={{width: `${percent}%`}}
            >
                {percent}%
            </div>
        </div>
    )
}
