const Preview = ({
	toggleOpen,
	message,
}: {
	toggleOpen: () => void;
	message: string;
}) => {
	return (
		<div className="flex flex-col items-center justify-center w-full px-2">
			<button
				type="button"
				onClick={toggleOpen}
				className="relative flex w-full max-w-114.75 aspect-459/219 cursor-pointer flex-col rounded-md bg-white p-4 text-left drop-shadow-lg sm:p-5 md:p-6 xl:p-8"
			>
				<span className="font-bold text-sm sm:text-base">
					You’ve got Letter💕
				</span>

				<span className="mt-2 font-medium text-[10px] text-faint-foreground line-clamp-3 md:text-[11px] xl:text-xs">
					{message}...
				</span>

				<span className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 font-medium text-[10px] text-faint-foreground duration-200 hover:text-destructive md:text-[11px] xl:text-xs">
					Click to Open
				</span>
			</button>

			<p className="relative mt-2 text-center font-medium text-[8px] text-destructive md:text-[9px] xl:text-[10px]">
				From: A Secret Admirer
			</p>
		</div>
	);
};

export default Preview;
