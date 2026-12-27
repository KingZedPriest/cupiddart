import { AnimatePresence, motion } from "framer-motion";
import { Back } from "iconsax-reactjs";
import { useState } from "react";

import Preview from "@/components/Preview";
import Renderer from "@/components/Renderer";
import { useEditorStore } from "@/stores/editor.store";
import { extractSubstring } from "@/utils/format";
import BackgroundLayer from "../../../components/BackgroundLayer";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const Index = () => {
	const { layout, editPreview } = useEditorStore();
	const [open, setOpen] = useState<boolean>(false);

	const PREVIEW_TEXT = extractSubstring(layout.body);

	const toggleOpen = () => setOpen((prev) => !prev);

	return (
		<main className="relative flex flex-col justify-center items-center p-2 w-full h-dvh overflow-hidden">
			<BackgroundLayer />

			<button
				type="button"
				onClick={() => editPreview(false)}
				className="top-4 left-4 z-50 absolute flex items-center gap-x-1.5 bg-white hover:bg-destructive px-4 py-2.5 rounded-4xl font-semibold text-[11px] text-destructive hover:text-white md:text-xs xl:text-sm duration-200 cursor-pointer"
			>
				<Back className="size-4 md:size-4.5 xl:size-5 scale-x-[-1]" />
				Back
			</button>

			<AnimatePresence mode="wait">
				{open ? (
					<motion.div
						key="renderer"
						className="flex flex-col items-center justify-center w-full h-full min-h-0"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0, scale: 0.96 }}
						transition={{ duration: 0.25, ease }}
					>
						<Renderer layout={layout} />
					</motion.div>
				) : (
					<motion.div
						key="preview"
						className="flex flex-col items-center justify-center w-full"
						initial={{ opacity: 0, scale: 0.96, y: 12 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.92, y: -16 }}
						transition={{ duration: 0.3, ease }}
					>
						<Preview toggleOpen={toggleOpen} message={PREVIEW_TEXT} />
					</motion.div>
				)}
			</AnimatePresence>
		</main>
	);
};

export default Index;
