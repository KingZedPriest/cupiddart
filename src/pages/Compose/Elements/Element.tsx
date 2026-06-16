/** biome-ignore-all lint/a11y/useKeyWithClickEvents: <> */
import { AnimatePresence, motion } from "framer-motion";
import { nanoid } from "nanoid";
import { useState } from "react";
import { toast } from "react-fox-toast";

import CloseBtn from "@/components/CloseBtn";
import { FRAMES, PAPERS, STICKERS } from "@/constants/editing";
import { useEditorStore } from "@/stores/editor.store";

const PREV_STICKERS = [STICKERS[2], STICKERS[6], STICKERS[5], STICKERS[4], STICKERS[0]];
const OTHER_STICKERS = STICKERS.filter(sticker => !PREV_STICKERS.includes(sticker));
const STICKER_LIMIT = import.meta.env.VITE_STICKER_LIMIT;

const Element = ({ zIndex, onClose }: { zIndex: number, onClose: () => void }) => {

    const { setPaper, addSticker, layout } = useEditorStore();
    const [show, setShow] = useState<boolean>(false);

    // Functions
    const toggleShow = () => setShow((prev) => !prev);

    function handleAdd(sticker: (typeof STICKERS)[number]) {
        if (layout.stickers.length < STICKER_LIMIT) {
            addSticker({
                id: nanoid(),
                assetUrl: sticker.assetUrl,
                x: 50 - sticker.defaultWidth / 2,
                y: 50 - sticker.defaultHeight / 2,
                width: sticker.defaultWidth,
                height: sticker.defaultHeight,
                rotation: 0,
            });
            onClose();
        } else {
            toast.error("You've reached the maximum number of stickers allowed.");
        }
    }

    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 flex justify-center items-center bg-black/40 p-2 w-full h-full" style={{ zIndex }} onClick={onClose}>
                <motion.main initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="relative bg-white p-4 md:p-5 xl:p-6 rounded-4xl" onClick={(e) => e.stopPropagation()}>

                    <CloseBtn onClose={onClose} title="Close" />

                    <p className="font-bold text-[10px] md:text-[11px] xl:text-xs">Elements</p>
                    <section className="mt-6 md:mt-7 xl:mt-8">
                        <p className="font-medium text-[8px] md:text-[9px] xl:text-[10px] text-accent-foreground/40">Paper (5)</p>
                        <div className="gap-8 grid grid-cols-5 mt-2">
                            {PAPERS.map((paper, index) => (
                                <img onClick={() => setPaper(paper)} key={`paper_${paper}`} src={paper} alt={`paper-${index}`} className="border border-[#E5E7E3] w-10 md:w-12 xl:w-14 h-12 md:h-14 xl:h-16 cursor-pointer" />
                            ))}
                        </div>
                    </section>

                    <section className="mt-6 md:mt-7 xl:mt-8">
                        <p className="font-medium text-[8px] md:text-[9px] xl:text-[10px] text-accent-foreground/40">Image Frame (5) <span className="text-destructive">Coming Soon</span></p>
                        <div className="gap-8 grid grid-cols-5 mt-2">
                            {FRAMES.map((frame, index) => (
                                <img key={`frame_${frame}`} src={frame} alt={`frame-${frame}`} className={`${index === 4 ? "bg-destructive shadow-md border border-[#E5E7E3]" : ""} w-10 md:w-12 xl:w-14 h-12 md:h-14 xl:h-16 cursor-not-allowed`} />
                            ))}
                        </div>
                    </section>

                    <section className="mt-6 md:mt-7 xl:mt-8">
                        <div className="flex justify-between items-center">
                            <p className="font-medium text-[8px] md:text-[9px] xl:text-[10px] text-accent-foreground/40">Stickers (18)</p>
                            <button type='button' onClick={toggleShow} className="font-medium text-[8px] text-destructive md:text-[9px] xl:text-[10px] cursor-pointer">
                                {show ? "Close" : "See all"}
                            </button>
                        </div>
                        <div className="gap-8 grid grid-cols-5 mt-2">
                            {PREV_STICKERS.map((sticker, index) => (
                                <img onClick={() => handleAdd(sticker)} key={`prev_sticker_${sticker.id}`} src={sticker.assetUrl} className="size-12 cursor-pointer" alt={`sticker-${index}`} />
                            ))}
                            {show && OTHER_STICKERS.map((sticker, index) => (
                                <img onClick={() => handleAdd(sticker)} key={`sticker_${sticker.id}`} src={sticker.assetUrl} className="size-12 cursor-pointer" alt={`sticker-${index}`} />
                            ))}
                        </div>
                    </section>
                </motion.main>
            </motion.div>
        </AnimatePresence>
    );
}

export default Element;