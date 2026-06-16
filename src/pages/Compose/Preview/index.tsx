import { Back } from "iconsax-reactjs";
import { useState } from "react";

import Preview from "@/components/Preview";
import Renderer from "@/components/Renderer";
import { useEditorStore } from "@/stores/editor.store";
import { extractSubstring } from "@/utils/format";
import BackgroundLayer from "../../../components/BackgroundLayer";

const Index = () => {

    const { layout, editPreview } = useEditorStore();
    const [open, setOpen] = useState<boolean>(false);

    const PREVIEW_TEXT = extractSubstring(layout.body)

    // Function
    const toggleOpen = () => setOpen((prev) => !prev);

    return (
        <main className="relative flex flex-col justify-center items-center p-2 w-full h-dvh">
            <BackgroundLayer />
            <button type="button" onClick={() => editPreview(false)} className="top-4 left-4 absolute flex items-center gap-x-1.5 bg-white hover:bg-destructive px-4 py-2.5 rounded-4xl font-semibold text-[11px] text-destructive hover:text-white md:text-xs xl:text-sm duration-200 cursor-pointer">
                <Back className="size-4.5 scale-x-[-1]" />
                Back
            </button>
            {open ?
                <Renderer layout={layout} /> :
                <Preview toggleOpen={toggleOpen} message={PREVIEW_TEXT} />
            }

        </main>
    );
}

export default Index;