import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ElementPlus, Text } from "iconsax-reactjs";
import { useState } from "react";

import Tag from "@/components/Tag";
import { useEditorStore } from "@/stores/editor.store";
import BackgroundSelector from "./BackgroundSelector";
import Element from "./Elements/Element";
import Font from "./Elements/Font";

const Select = () => {

    const { layout } = useEditorStore();
    const [options, setOptions] = useState<"bg" | "elements" | "text" | null>(null);

    // Functions
    const toggleOption = (option: "bg" | "elements" | "text" | null) => {
        setOptions(prevOption => (prevOption === option ? null : option));
    };

    return (
        <>
            <main className="bottom-4 left-1/2 fixed flex justify-between gap-x-3 bg-white drop-shadow-lg mx-auto rounded-4xl w-fit -translate-x-1/2">
                <div className="flex items-center gap-x-2 p-1">
                    <button type="button" onClick={() => toggleOption("bg")} className={`bg-[#8125AF] relative rounded-full size-8 cursor-pointer border ${options === "bg" ? "border-destructive" : "border-[#E5E7E3]"}`}>
                        {options === "bg" && <Tag text="Background Themes" />}
                    </button>
                    <button type="button" onClick={() => toggleOption("elements")} className={`size-8 hover:text-destructive duration-200 relative border rounded-full grid place-content-center cursor-pointer ${options === "elements" ? "border-destructive" : "border-[#E5E7E3]"}`}>
                        <ElementPlus className="size-5" />
                        {options === "elements" && <Tag text="Elements" />}
                    </button>
                    <button type="button" onClick={() => toggleOption("text")} className={`grid size-8 relative border hover:text-destructive duration-200 rounded-full place-content-center cursor-pointer ${options === "text" ? "border-destructive" : "border-[#E5E7E3]"}`}>
                        <Text className="size-5" />
                        {options === "text" && <Tag text="Text Style" />}
                    </button>
                </div>
                <div className="bg-[#E5E7E3] w-0.5"></div>

                <AnimatePresence>
                    {options === "text" && (
                        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}
                            transition={{ duration: 0.3, ease: "easeOut" }} className="min-[600px]:hidden bottom-12 left-1/2 fixed bg-white drop-shadow-lg mx-auto p-1.5 rounded-4xl w-fit h-full -translate-x-1/2">
                            <Font />
                        </motion.div>
                    )}
                </AnimatePresence>


                <AnimatePresence>
                    {options === "text" && (
                        <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }} transition={{ duration: 0.3, ease: "easeOut" }} className="hidden min-[600px]:block overflow-hidden">
                            <Font />
                        </motion.div>
                    )}
                </AnimatePresence>

                {options === "text" && <div className="hidden min-[600px]:block bg-[#E5E7E3] w-0.5"></div>}
                <div className="p-1">
                    <Link to="/preferences" disabled={!layout.body.trim() || !layout.title.trim()} className="flex items-center gap-x-2 bg-destructive hover:bg-white px-3 py-2 border border-destructive rounded-full text-white hover:text-destructive duration-200 cursor-pointer">
                        Continue
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
            </main>
            {options === "bg" && <BackgroundSelector zIndex={50} onClose={() => toggleOption(null)} />}
            {options === "elements" && <Element zIndex={50} onClose={() => toggleOption(null)} />}
        </>
    );
}

export default Select;