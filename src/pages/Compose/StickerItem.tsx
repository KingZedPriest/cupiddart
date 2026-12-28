import { Maximize4, RotateRight, Trash } from "iconsax-reactjs";
import type { RefObject } from "react";
import { useEffect, useState } from "react";
import { toast } from "react-fox-toast";
import { Rnd } from "react-rnd";

// Stores
import { useEditorStore } from "@/stores/editor.store";

type Props = {
	sticker: Sticker;
	parentRef: RefObject<HTMLDivElement | null>;
};

export default function StickerItem({ sticker, parentRef }: Props) {
	const { updateSticker, removeSticker } = useEditorStore();
	const [edit, setEdit] = useState<boolean>(true);
	const [parentSize, setParentSize] = useState<{
		width: number;
		height: number;
	}>({
		width: 0,
		height: 0,
	});

	// Keep parent dimensions in sync on resize / orientation change
	useEffect(() => {
		const el = parentRef.current;
		if (!el) return;

		const updateSize = () => {
			setParentSize({
				width: el.offsetWidth,
				height: el.offsetHeight,
			});
		};

		updateSize();

		const observer = new ResizeObserver(updateSize);
		observer.observe(el);

		return () => observer.disconnect();
	}, [parentRef]);

	const { width: pw, height: ph } = parentSize;

	if (pw === 0 || ph === 0) return null;

	const toggleEdit = () => setEdit((prev) => !prev);

	const handleRotate = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.stopPropagation();
		updateSticker(sticker.id, {
			rotation: (sticker.rotation + 30) % 360,
		});
	};

	const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.stopPropagation();
		removeSticker(sticker.id);
		toast.success("Sticker removed");
	};

	return (
		<Rnd
			bounds="parent"
			size={{
				width: (sticker.width / 100) * pw,
				height: (sticker.height / 100) * ph,
			}}
			position={{
				x: (sticker.x / 100) * pw,
				y: (sticker.y / 100) * ph,
			}}
			minWidth={40}
			minHeight={40}
			cancel=".sticker-action-btn"
			onDragStop={(_, d) => {
				updateSticker(sticker.id, {
					x: (d.x / pw) * 100,
					y: (d.y / ph) * 100,
				});
			}}
			onResizeStop={(_, __, ref, ___, pos) => {
				updateSticker(sticker.id, {
					width: (ref.offsetWidth / pw) * 100,
					height: (ref.offsetHeight / ph) * 100,
					x: (pos.x / pw) * 100,
					y: (pos.y / ph) * 100,
				});
			}}
			enableResizing={{
				topRight: true,
			}}
			lockAspectRatio
			style={{ zIndex: sticker.zIndex }}
			className={edit ? "border border-primary rounded-md" : ""}
		>
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: <> */}
			{/* biome-ignore lint/a11y/noStaticElementInteractions: <> */}
			<div onClick={toggleEdit} className="relative w-full h-full">
				{edit && (
					<>
						{/* Rotate Button */}
						<button
							type="button"
							aria-label="Rotate sticker"
							onClick={handleRotate}
							onMouseDown={(e) => e.stopPropagation()}
							onTouchStart={(e) => e.stopPropagation()}
							className="sticker-action-btn -top-3 -left-3 z-20 absolute flex justify-center items-center bg-black hover:bg-primary p-1 rounded-full text-white duration-200 cursor-pointer"
						>
							<RotateRight className="size-3.5 md:size-4" />
						</button>

						{/* Resize Indicator (pointer-events-none lets react-rnd's handle underneath work) */}
						<div
							aria-hidden="true"
							className="-top-3 -right-3 z-10 absolute flex justify-center items-center bg-black p-1 rounded-full text-white pointer-events-none"
						>
							<Maximize4 className="size-3.5 md:size-4" />
						</div>

						{/* Remove Button */}
						<button
							type="button"
							aria-label="Remove sticker"
							onClick={handleRemove}
							onMouseDown={(e) => e.stopPropagation()}
							onTouchStart={(e) => e.stopPropagation()}
							className="sticker-action-btn -right-3 -bottom-3 z-20 absolute flex justify-center items-center bg-black hover:bg-destructive p-1 rounded-full text-white duration-200 cursor-pointer"
						>
							<Trash className="size-3.5 md:size-4" />
						</button>
					</>
				)}

				{/* Sticker image */}
				<img
					src={sticker.assetUrl}
					alt=""
					className="w-full h-full object-contain pointer-events-none select-none"
					draggable={false}
					style={{ transform: `rotate(${sticker.rotation}deg)` }}
				/>
			</div>
		</Rnd>
	);
}
