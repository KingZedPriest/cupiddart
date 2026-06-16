import { AnimatePresence, motion } from "framer-motion";

import CloseBtn from "@/components/CloseBtn";
import { ANIMATED, COLOURS, STATIC } from "@/constants/editing";
import { useEditorStore } from "@/stores/editor.store";

export default function BackgroundSelector({ zIndex, onClose }: { zIndex: number, onClose: () => void }) {

    const setBackground = useEditorStore((s) => s.setBackground);

    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 flex justify-center items-center bg-black/40 p-2 w-full h-full" style={{ zIndex }} onClick={onClose}>
                <motion.main initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="relative bg-white p-4 md:p-5 xl:p-6 rounded-4xl" onClick={(e) => e.stopPropagation()}>

                    <CloseBtn onClose={onClose} title="Close" />

                    <p className="font-bold text-[10px] md:text-[11px] xl:text-xs">Background Themes</p>

                    <section className="mt-6 md:mt-7 xl:mt-8">
                        <p className="font-medium text-[8px] md:text-[9px] xl:text-[10px] text-accent-foreground/40">Colour</p>
                        <div className="gap-3 sm:gap-5 grid grid-cols-5 mt-2">
                            {COLOURS.map((colour) => (
                                <button type="button" key={`colour_${colour}`} style={{ backgroundColor: colour }} className={`w-full h-10 cursor-pointer rounded-2xl`} onClick={() => setBackground({ type: "color", value: colour })}></button>
                            ))}
                        </div>
                    </section>

                    <section className="mt-6 md:mt-7 xl:mt-8">
                        <p className="font-medium text-[8px] md:text-[9px] xl:text-[10px] text-accent-foreground/40">Static</p>
                        <div className="gap-3 sm:gap-5 grid grid-cols-5 mt-2">
                            {STATIC.map((image) => (
                                <button key={image} type="button" className="p-0 border-0 rounded-2xl w-full h-10 overflow-hidden cursor-pointer" onClick={() => setBackground({ type: "image", assetUrl: image })}>
                                    <img src={image} alt="Background option" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </section>

                    <section className="mt-6 md:mt-7 xl:mt-8">
                        <p className="font-medium text-[8px] md:text-[9px] xl:text-[10px] text-accent-foreground/40">Animated</p>
                        <div className="gap-3 sm:gap-5 grid grid-cols-5 mt-2">
                            {ANIMATED.map((video) => (
                                <button key={video.video} type="button" className="p-0 border-0 rounded-2xl w-full h-10 overflow-hidden cursor-pointer" onClick={() => setBackground({ type: "video", assetUrl: video.video, loop: true })}>
                                    <img src={video.preview} alt="Animated background option" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </section>
                </motion.main>
            </motion.div>
        </AnimatePresence>
    );
}