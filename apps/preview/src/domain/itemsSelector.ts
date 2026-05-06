import { Item, Status, UploadStatus } from '@/domain/items';

export type ItemsSelectorIcon = 'noVideo' | 'approved' | 'pending' | 'rejected';

export type ItemsSelectorRow = {
  id: string;
  label: string;
  icon: ItemsSelectorIcon;
  status: Status;
  downloadUrl: string;
  isSelected: boolean;
};

export function itemHasPlayableVideo(item: Item): boolean {
  return (
    Boolean(item.video?.src?.trim()) &&
    item.video.uploadStatus.status === UploadStatus.SUCCESS
  );
}

export function isItemApproved(item: Item): boolean {
  return item.status === Status.APPROVED;
}

export function isItemRejected(item: Item): boolean {
  return item.status === Status.CLIENT_REJECTED;
}

export function getItemsSelectorIcon(item: Item): ItemsSelectorIcon {
  if (!itemHasPlayableVideo(item)) return 'noVideo';
  if (isItemApproved(item)) return 'approved';
  if (isItemRejected(item)) return 'rejected';
  return 'pending';
}

/** View-model for the list: keep domain `Item` free of UI-only fields (avoids circular imports). */
export function mapItemsToSelectorRows(
  items: Item[],
  selectedItemId: string,
): ItemsSelectorRow[] {
  return [...items]
    .sort((a, b) => {
      const aHas = itemHasPlayableVideo(a);
      const bHas = itemHasPlayableVideo(b);
      if (aHas === bHas) return 0;
      return aHas ? -1 : 1;
    })
    .map((item) => ({
      id: item.id,
      label: item.ItemList,
      icon: getItemsSelectorIcon(item),
      status: item.status,
      isSelected: item.id === selectedItemId,
      downloadUrl: item.video?.src,
    }));
}
