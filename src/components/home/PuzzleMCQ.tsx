"use client";

import React, { useState } from "react";
import {
  DndContext,
  useDraggable,
  useDroppable,
  DragEndEvent,
} from "@dnd-kit/core";

type Option = {
  id: string;
  value: string;
};

const options: Option[] = [
  { id: "1", value: "3" },
  { id: "2", value: "4" },
  { id: "3", value: "5" },
];

const correctAnswer = "4";

// Draggable Option
function DraggableOption({ option }: { option: Option }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: option.value,
  });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="px-4 py-2 bg-blue-500 text-white rounded-xl cursor-grab active:cursor-grabbing shadow-md"
    >
      {option.value}
    </div>
  );
}

// Drop Zone
function DropZone({
  dropped,
  isCorrect,
}: {
  dropped: string | null;
  isCorrect: boolean | null;
}) {
  const { setNodeRef } = useDroppable({
    id: "drop-zone",
  });

  return (
    <div
      ref={setNodeRef}
      className={`w-60 h-32 flex items-center justify-center border-2 rounded-xl text-lg font-semibold transition
      ${
        isCorrect === true
          ? "border-green-500 bg-green-100"
          : isCorrect === false
          ? "border-red-500 bg-red-100"
          : "border-dashed border-gray-400"
      }`}
    >
      {dropped ? dropped : "Drop Answer Here"}
    </div>
  );
}

export default function PuzzleMCQ() {
  const [dropped, setDropped] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event;

    if (over?.id === "drop-zone") {
      const value = active.id as string;
      setDropped(value);

      if (value === correctAnswer) {
        setIsCorrect(true);
      } else {
        setIsCorrect(false);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <h2 className="text-2xl font-bold">Solve the Puzzle 🎯</h2>

      <p className="text-lg">What is 2 + 2?</p>

      <DndContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4">
          {options.map((opt) => (
            <DraggableOption key={opt.id} option={opt} />
          ))}
        </div>

        <DropZone dropped={dropped} isCorrect={isCorrect} />
      </DndContext>

      {isCorrect === true && (
        <p className="text-green-600 font-bold">🎉 Correct Answer!</p>
      )}
      {isCorrect === false && (
        <p className="text-red-600 font-bold">❌ Try Again!</p>
      )}
    </div>
  );
}