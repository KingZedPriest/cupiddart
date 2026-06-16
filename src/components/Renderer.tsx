import { motion } from "framer-motion";

// UIs
import Paper from "@/components/Paper";


const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Renderer = ({ layout }: { layout: LetterLayout }) => {

    const font = layout.font;

    return (
        <section className="relative mx-auto mt-20 w-full max-w-114.75 h-162.5">
            <motion.section className="relative bg-white shadow-lg border border-[#E5E7E3] rounded-sm w-full h-full overflow-hidden"
                initial={{ opacity: 0, y: 24, scale: 0.985, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease, }}>

                <Paper />

                {/** biome-ignore lint/suspicious/noExplicitAny: <> */}
                {layout.stickers.map((s: any) => (
                    <img key={s.id} src={s.assetUrl} alt="" draggable={false} className="absolute object-contain pointer-events-none select-none"
                        style={{
                            left: `${s.x}%`,
                            top: `${s.y}%`,
                            width: `${s.width}%`,
                            height: `${s.height}%`,
                            transform: `rotate(${s.rotation}deg)`,
                            zIndex: s.zIndex,
                        }} />
                ))}

                <section className="relative p-4 md:p-5 xl:p-6">

                    {layout.title && (
                        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4, ease, }}
                            className="px-4 py-2 font-semibold text-base md:text-lg xl:text-xl"
                            style={{ fontFamily: font.fontFamily, textAlign: font.horizontalAlign }}>
                            {layout.title}
                        </motion.h1>
                    )}

                    {layout.body && (
                        <motion.div initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6, ease }}
                            className="px-4 py-2 h-140 overflow-y-auto text-sm md:text-base xl:text-lg hide-scrollbar"
                            style={{
                                fontFamily: font.fontFamily, fontSize: font.size,
                                whiteSpace: "pre-wrap", display: "flex", alignItems: font.verticalAlign,
                                textAlign: font.horizontalAlign, justifyContent: font.horizontalAlign
                            }}>
                            {layout.body}
                        </motion.div>
                    )}

                </section>
            </motion.section>
        </section>
    );
}
export default Renderer;