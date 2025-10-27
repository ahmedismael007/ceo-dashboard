"use client";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface DndWrapperProps<T> {
  items: T[];
  onDragEnd: (event: DragEndEvent) => void;
  renderItem: (item: T) => React.ReactNode;
  getId: (item: T) => string;
}

export default function DndWrapper<T>({
  items,
  onDragEnd,
  renderItem,
  getId,
}: DndWrapperProps<T>) {
  return (
    <DndContext onDragEnd={onDragEnd}>
      <SortableContext
        items={items.map(getId)}
        strategy={verticalListSortingStrategy}
      >
        {items.map(renderItem)}
      </SortableContext>
    </DndContext>
  );
}
