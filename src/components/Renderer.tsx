import { motion } from "framer-motion";

// UIs
import Paper from "@/components/Paper";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const foldEase: [number, number, number, number] = [0.32, 0.72, 0, 1];
const spring = { type: "spring" as const, stiffness: 280, damping: 22 };

const Renderer = ({ layout }: { layout: LetterLayout }) => {
	const font = layout.font;

	return (
		<section
			className="relative flex flex-col items-center justify-center w-full h-full min-h-0 px-2 pt-14 pb-4"
			style={{ perspective: 1800 }}
		>
			{/* Floating container locked to EditorCanvas aspect ratio */}
			<motion.div
				className="relative w-full max-w-114.75 aspect-459/650 max-h-full"
				initial={{ opacity: 0, y: 50, scale: 0.92 }}
				animate={{ opacity: 1, y: 0, scale: 1 }}
				transition={{ duration: 0.65, ease }}
			>
				{/* ───────── FULL SEAMLESS LETTER (sits underneath, ready at 100% opacity) ───────── */}
				<motion.section
					className="relative flex flex-col bg-white shadow-md border border-[#E5E7E3] rounded-sm w-full h-full overflow-hidden z-10"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.15, delay: 1.2 }}
				>
					<Paper />

					{/* Faint horizontal tri-fold creases that gently relax away */}
					<motion.div
						aria-hidden="true"
						className="absolute left-0 right-0 top-1/3 h-px bg-black/10 pointer-events-none z-40"
						initial={{ opacity: 0.8 }}
						animate={{ opacity: 0 }}
						transition={{ duration: 1.1, delay: 1.45, ease }}
					/>
					<motion.div
						aria-hidden="true"
						className="absolute left-0 right-0 top-2/3 h-px bg-black/10 pointer-events-none z-40"
						initial={{ opacity: 0.8 }}
						animate={{ opacity: 0 }}
						transition={{ duration: 1.1, delay: 1.5, ease }}
					/>

					{/* Stickers pop onto the flattened paper */}
					{/** biome-ignore lint/suspicious/noExplicitAny: <> */}
					{layout.stickers.map((s: any, index: number) => (
						<motion.img
							key={s.id}
							src={s.assetUrl}
							alt=""
							draggable={false}
							className="absolute object-contain pointer-events-none select-none"
							initial={{
								opacity: 0,
								scale: 0.45,
								y: -8,
								rotate: s.rotation - 18,
							}}
							animate={{
								opacity: 1,
								scale: 1,
								y: 0,
								rotate: s.rotation,
							}}
							transition={{
								...spring,
								delay: 1.38 + index * 0.08,
							}}
							style={{
								left: `${s.x}%`,
								top: `${s.y}%`,
								width: `${s.width}%`,
								height: `${s.height}%`,
								zIndex: s.zIndex,
							}}
						/>
					))}

					{/* Letter Content */}
					<section className="relative flex flex-col flex-1 min-h-0 p-3 sm:p-4 md:p-5 xl:p-6 z-10">
						{layout.title && (
							<motion.h1
								initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
								animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
								transition={{ duration: 0.5, delay: 1.35, ease }}
								className="shrink-0 px-2 sm:px-4 py-1.5 sm:py-2 font-semibold text-sm sm:text-base md:text-lg xl:text-xl"
								style={{
									fontFamily: font.fontFamily,
									textAlign: font.horizontalAlign,
								}}
							>
								{layout.title}
							</motion.h1>
						)}

						{layout.body && (
							<motion.div
								initial={{
									opacity: 0,
									y: 14,
									clipPath: "inset(0% 0% 100% 0%)",
								}}
								animate={{
									opacity: 1,
									y: 0,
									clipPath: "inset(0% 0% 0% 0%)",
								}}
								transition={{
									duration: 0.8,
									delay: 1.48,
									ease,
								}}
								className="flex-1 min-h-0 px-2 sm:px-4 py-1.5 sm:py-2 overflow-y-auto text-xs sm:text-sm md:text-base xl:text-lg hide-scrollbar"
								style={{
									fontFamily: font.fontFamily,
									fontSize: font.size,
									whiteSpace: "pre-wrap",
									display: "flex",
									alignItems: font.verticalAlign,
									textAlign: font.horizontalAlign,
									justifyContent: font.horizontalAlign,
								}}
							>
								{layout.body}
							</motion.div>
						)}
					</section>
				</motion.section>

				{/* ───────── 3D TRI-FOLD PAPER SHELL (fades out cleanly on top) ───────── */}
				<motion.div
					aria-hidden="true"
					className="absolute inset-0 flex flex-col w-full h-full pointer-events-none z-20"
					style={{ transformStyle: "preserve-3d" }}
					initial={{ opacity: 1 }}
					animate={{ opacity: 0 }}
					transition={{ duration: 0.25, delay: 1.45, ease }}
				>
					{/* TOP PANEL */}
					<motion.div
						className="relative w-full h-1/3 overflow-hidden bg-white border border-b-0 border-[#E5E7E3] rounded-t-sm origin-bottom shadow-md"
						initial={{ rotateX: -172 }}
						animate={{ rotateX: 0 }}
						transition={{
							duration: 0.75,
							delay: 0.25,
							ease: foldEase,
						}}
						style={{
							transformStyle: "preserve-3d",
							backfaceVisibility: "hidden",
						}}
					>
						<div className="absolute top-0 left-0 w-full h-[300%]">
							<Paper />
						</div>
						<motion.div
							className="absolute inset-0 bg-linear-to-t from-black/20 via-black/5 to-transparent"
							initial={{ opacity: 1 }}
							animate={{ opacity: 0 }}
							transition={{ duration: 0.7, delay: 0.3, ease }}
						/>
						<motion.div
							className="absolute inset-0 bg-[#f6f5f2] flex items-center justify-center border-b border-black/5"
							initial={{ opacity: 0.95 }}
							animate={{ opacity: 0 }}
							transition={{ duration: 0.35, delay: 0.4 }}
						/>
					</motion.div>

					{/* MIDDLE PANEL */}
					<div className="relative w-full h-1/3 overflow-hidden bg-white border-x border-[#E5E7E3] shadow-lg">
						<div className="absolute -top-full left-0 w-full h-[300%]">
							<Paper />
						</div>
						<motion.div
							className="absolute inset-x-0 top-0 h-5 bg-linear-to-b from-black/15 to-transparent"
							initial={{ opacity: 1 }}
							animate={{ opacity: 0 }}
							transition={{ duration: 0.7, delay: 0.45 }}
						/>
						<motion.div
							className="absolute inset-x-0 bottom-0 h-5 bg-linear-to-t from-black/15 to-transparent"
							initial={{ opacity: 1 }}
							animate={{ opacity: 0 }}
							transition={{ duration: 0.7, delay: 0.85 }}
						/>
					</div>

					{/* BOTTOM PANEL */}
					<motion.div
						className="relative w-full h-1/3 overflow-hidden bg-white border border-t-0 border-[#E5E7E3] rounded-b-sm origin-top shadow-xl"
						initial={{ rotateX: 172 }}
						animate={{ rotateX: 0 }}
						transition={{
							duration: 0.8,
							delay: 0.65,
							ease: foldEase,
						}}
						style={{
							transformStyle: "preserve-3d",
							backfaceVisibility: "hidden",
						}}
					>
						<div className="absolute -top-[200%] left-0 w-full h-[300%]">
							<Paper />
						</div>
						<motion.div
							className="absolute inset-0 bg-linear-to-b from-black/20 via-black/5 to-transparent"
							initial={{ opacity: 1 }}
							animate={{ opacity: 0 }}
							transition={{ duration: 0.75, delay: 0.7, ease }}
						/>
					</motion.div>
				</motion.div>
			</motion.div>
		</section>
	);
};

export default Renderer;
