import { useSortable } from "@dnd-kit/react/sortable";

import Tab from "../Tab/Tab";

export default function SortableTab({ tab, index, onContextMenu }) {
  const group = tab.pinned ? "pinned" : "unpinned";

  const { ref, handleRef, isDragging } = useSortable({
    id: tab.id,
    index,
    type: group,
    accept: group,
  });

  return (
    <Tab tab={tab} onContextMenu={onContextMenu} sortableRef={ref} isDragging={isDragging} handleRef={handleRef} />
  );
}
