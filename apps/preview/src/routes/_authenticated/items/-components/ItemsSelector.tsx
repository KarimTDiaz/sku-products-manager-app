import { Status } from '@/domain/items';
import type { ItemsSelectorIcon, ItemsSelectorRow } from '@/domain/itemsSelector';
import { Cancel, CheckCircle, Download, Movie, VideocamOff } from '@mui/icons-material';
import { IconButton, ListItemIcon, ListItemText, MenuItem, MenuList, Paper, styled } from '@mui/material';
import { Link } from '@tanstack/react-router';

type ItemsSelectorProps = {
  items: ItemsSelectorRow[];
  requestId: string;
};

export const ItemsSelector = ({ items, requestId }: ItemsSelectorProps) => {

  return (
    <ItemsSelectorContainer>
      <MenuList>
        {items.map((item) => (
          <MenuItem
            key={item.id}
            component={Link}
            to={`/items/${requestId}/${item.id}`}
            selected={item.isSelected}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <SelectorRowIcon icon={item.icon} />
            </ListItemIcon>
            <ListItemText primary={item.label} />
            {item.status === Status.APPROVED && <DownloadButton item={item} />}
          </MenuItem>
        ))}
      </MenuList>
    </ItemsSelectorContainer>
  );
};

function SelectorRowIcon({ icon }: { icon: ItemsSelectorIcon }) {
  switch (icon) {
    case 'noVideo':
      return <VideocamOff fontSize="small" color="disabled" />;
    case 'approved':
      return <CheckCircle fontSize="small" color="success" />;
    case 'rejected':
      return <Cancel fontSize="small" color="error" />
    case 'pending':
    default:
      return <Movie fontSize="small" />;
  }
}

const DownloadButton = ({ item }: { item: ItemsSelectorRow }) => {

  const handleDownload = async () => {
    const response = await fetch(item.downloadUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.label + '.' + item.downloadUrl.split('.').pop();
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <IconButton onClick={handleDownload}>
      <Download fontSize="small" />
    </IconButton>
  )
}

const ItemsSelectorContainer = styled(Paper)({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
  overflowY: 'auto',
  '&::-webkit-scrollbar': {
    width: '6px',
  },
  '&::-webkit-scrollbar-track': {
    background: 'transparent',
    marginTop: '4px',
    marginBottom: '4px',
  },
  '&::-webkit-scrollbar-thumb': {
    background: 'rgba(255, 255, 255, 0.747)',
    borderRadius: '4px',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: 'rgba(255, 255, 255, 0.25)',
  },
  scrollbarWidth: 'thin',
  scrollbarColor: 'rgba(255, 255, 255, 0.822) transparent',
  borderRadius: '0',
});
