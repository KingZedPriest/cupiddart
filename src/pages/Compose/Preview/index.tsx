import { useState } from "react";

// Stores
import { useEditorStore } from "@/stores/editor.store";

// UIs
import BackgroundLayer from "../BackgroundLayer";

// Icons
import { Back } from "iconsax-reactjs";
import Renderer from "@/components/Renderer";

const Index = () => {

    const { layout, editPreview } = useEditorStore();
    const [open, setOpen] = useState<boolean>(false);

    // Function
    const toggleOpen = () => setOpen((prev) => !prev);

    return (
        <main className="relative flex flex-col justify-center items-center p-2 h-dvh">
            <BackgroundLayer />
            <button onClick={() => editPreview(false)} className="top-4 left-4 absolute flex items-center gap-x-1.5 bg-white hover:bg-destructive px-4 py-2.5 rounded-4xl font-semibold text-[11px] text-destructive hover:text-white md:text-xs xl:text-sm duration-200 cursor-pointer">
                <Back className="size-4.5 scale-x-[-1]" />
                Back
            </button>
            {open ?
                <Renderer layout={layout} />
                :
                <>
                    <section onClick={toggleOpen} className="bg-white drop-shadow-lg p-4 md:p-6 xl:p-8 rounded-md w-full max-w-114.75 h-54.75 cursor-pointer">
                        <p className="font-bold">You’ve got Letter💕</p>
                        <p className="mt-2 font-medium text-[10px] text-faint-foreground md:text-[11px] xl:text-xs">{layout.body.split(" ").slice(0, 11).join(" ")}...</p>
                        <p className="bottom-4 left-1/2 absolute mb-2 font-medium text-[10px] text-faint-foreground md:text-[11px] hover:text-destructive xl:text-xs -translate-x-1/2 duration-200 cursor-pointer">Click to Open</p>
                    </section>
                    <p className="relative mt-2 font-medium text-[8px] text-destructive md:text-[9px] xl:text-[10px] text-center">From: A Secret Admirer</p>
                </>
            }

        </main>
    );
}

export default Index;