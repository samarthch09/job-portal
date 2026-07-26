export const tableCustomStyles = {
  table: {
    style: { borderRadius: '1rem', overflow: 'hidden' },
  },
  headRow: {
    style: {
      backgroundColor: '#f8f7ff',
      borderBottomWidth: '1px',
      borderBottomColor: '#eeecff',
      minHeight: '48px',
    },
  },
  headCells: {
    style: {
      fontSize: '0.75rem',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.03em',
      color: '#5b34f0',
    },
  },
  rows: {
    style: {
      fontSize: '0.875rem',
      minHeight: '56px',
      '&:not(:last-of-type)': { borderBottomColor: '#f3f4f6' },
    },
    highlightOnHoverStyle: {
      backgroundColor: '#f8f7ff',
      transitionDuration: '0.15s',
    },
  },
  pagination: {
    style: { borderTopColor: '#f3f4f6' },
  },
}
