import { useEffect, useRef, useState } from "react";

import { useEditorStore } from "@/stores/editor.store";
import Paper from "../../components/Paper";
import StickerItem from "./StickerItem";

const MAX_TITLE = 40;
const MAX_BODY = 1500;

export default function EditorCanvas() {
	const ref = useRef<HTMLDivElement>(null);
	const editorRef = useRef<HTMLDivElement>(null);

	const { layout, setTitle, setBody } = useEditorStore();
	const font = layout.font;

	// Track when canvas has valid dimensions
	const [canvasReady, setCanvasReady] = useState<boolean>(false);

	// Initialize contentEditable once
	// biome-ignore lint/correctness/useExhaustiveDependencies: <>
	useEffect(() => {
		if (editorRef.current && editorRef.current.innerText !== layout.body) {
			editorRef.current.innerText = layout.body;
		}
	}, []);

	// Observe canvas size
	useEffect(() => {
		if (!ref.current) return;

		const observer = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect;
			setCanvasReady(width > 0 && height > 0);
		});

		observer.observe(ref.current);

		return () => observer.disconnect();
	}, []);

	// Handle before input
	const handleBeforeInput = (e: React.SyntheticEvent<HTMLDivElement>) => {
		const el = e.currentTarget;
		if (el.innerText.length >= MAX_BODY) {
			e.preventDefault();
		}
	};

	// Handle Paste
	const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
		e.preventDefault();

		const el = e.currentTarget;
		const selection = window.getSelection();

		if (!selection || selection.rangeCount === 0) return;

		const range = selection.getRangeAt(0);

		// Make sure the selection is inside this editor.
		if (!el.contains(range.commonAncestorContainer)) return;

		const selectedLength = range.toString().length;
		const remaining = MAX_BODY - (el.innerText.length - selectedLength);
		if (remaining <= 0) return;

		const textToInsert = e.clipboardData
			.getData("text/plain")
			.slice(0, remaining);

		range.deleteContents();

		const textNode = document.createTextNode(textToInsert);
		range.insertNode(textNode);
		range.setStartAfter(textNode);
		range.collapse(true);

		selection.removeAllRanges();
		selection.addRange(range);

		setBody(el.innerText.slice(0, MAX_BODY));
	};

	// Handle Input
	const handleInput = (e: React.SyntheticEvent<HTMLDivElement>) => {
		const el = e.currentTarget;
		const text = el.innerText.slice(0, MAX_BODY);
		setBody(text);
	};

	// Handle Enter (Stop Working)
	const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
		}
	};

	return (
		<main className="flex flex-col items-center justify-center w-full h-full min-h-0 px-2 py-1">
			<div
				ref={ref}
				className="relative bg-white rounded-sm border border-[#E5E7E3] w-full max-w-114.75 aspect-459/650 max-h-full flex flex-col overflow-hidden"
			>
				<Paper />

				<section className="relative flex flex-col flex-1 min-h-0 p-3 sm:p-4 md:p-5 xl:p-6">
					<input
						maxLength={MAX_TITLE}
						value={layout.title}
						type="text"
						style={{
							fontFamily: font.fontFamily,
							textAlign: font.horizontalAlign,
						}}
						onChange={(e) => setTitle(e.target.value)}
						className="shrink-0 px-2 sm:px-4 py-1.5 sm:py-2 focus:border focus:border-primary rounded-md outline-0 w-full placeholder:font-semibold placeholder:text-[#DDDDDD] text-sm sm:text-base placeholder:text-sm sm:placeholder:text-base md:text-lg md:placeholder:text-lg xl:text-xl xl:placeholder:text-xl"
						placeholder="Message Title"
					/>

					{/** biome-ignore lint/a11y/useSemanticElements: <> */}
					<div
						ref={editorRef}
						role="textbox"
						tabIndex={0}
						aria-multiline="true"
						contentEditable
						suppressContentEditableWarning
						className="flex-1 min-h-0 p-2 sm:p-4 focus:border focus:border-primary rounded-sm outline-none w-full overflow-y-auto break-normal whitespace-pre-wrap hide-scrollbar editor-body"
						style={{
							fontFamily: font.fontFamily,
							fontSize: font.size,
							justifyContent: font.horizontalAlign,
							display: "flex",
							textAlign: font.horizontalAlign,
							alignItems: font.verticalAlign,
						}}
						data-placeholder="Write A Message"
						onBeforeInput={handleBeforeInput}
						onPaste={handlePaste}
						onInput={handleInput}
						onKeyDown={handleKeyDown}
					/>
				</section>

				{/* Render stickers only when canvas is ready */}
				{canvasReady &&
					layout.stickers.map((s) => (
						<StickerItem key={s.id} sticker={s} parentRef={ref} />
					))}
			</div>

			<p className="relative shrink-0 mt-1.5 font-medium text-[#4F4F4F] text-[10px] md:text-[11px] xl:text-xs text-center">
				Word Count: {layout.body.length}/{MAX_BODY}
			</p>
		</main>
	);
}
