const Preview = ({ toggleOpen, message }: { toggleOpen: () => void, message: string }) => {
    return (
        <>
            <section onClick={toggleOpen} className="bg-white drop-shadow-lg p-4 md:p-6 xl:p-8 rounded-md w-full max-w-114.75 h-54.75 cursor-pointer">
                <p className="font-bold">You’ve got Letter💕</p>
                <p className="mt-2 font-medium text-[10px] text-faint-foreground md:text-[11px] xl:text-xs">{message}...</p>
                <p className="bottom-4 left-1/2 absolute mb-2 font-medium text-[10px] text-faint-foreground md:text-[11px] hover:text-destructive xl:text-xs -translate-x-1/2 duration-200 cursor-pointer">Click to Open</p>
            </section>
            <p className="relative mt-2 font-medium text-[8px] text-destructive md:text-[9px] xl:text-[10px] text-center">From: A Secret Admirer</p>
        </>
    );
}

export default Preview;