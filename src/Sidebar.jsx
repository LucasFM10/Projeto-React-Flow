import React from 'react';
import { Drawer, IconButton, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useDnD } from './DnDContext';

const Sidebar = ({ open, setOpen }) => {
  const [_, setType] = useDnD();

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const onDragStart = (event, nodeType) => {
    setType(nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const drawerContent = (
    <Box sx={{ padding: 2 }}>
      <div style={{ marginBottom: 10 }}>
        <IconButton onClick={handleDrawerClose}>
          <MenuIcon />
        </IconButton>
      </div>
      <div className="description" style={{ marginBottom: 10 }}>
        Você pode arrastar estes nós para o painel à direita.
      </div>
      <div
        className="dndnode input"
        draggable
        onDragStart={(event) => onDragStart(event, 'input')}
        style={{
          marginBottom: 10,
          padding: 4,
          border: '1px solid #1a192b',
          borderRadius: 2,
          cursor: 'grab',
        }}
      >
        Input Node
      </div>
      <div
        className="dndnode"
        draggable
        onDragStart={(event) => onDragStart(event, 'default')}
        style={{
          marginBottom: 10,
          padding: 4,
          border: '1px solid #1a192b',
          borderRadius: 2,
          cursor: 'grab',
        }}
      >
        Default Node
      </div>
      <div
        className="dndnode output"
        draggable
        onDragStart={(event) => onDragStart(event, 'output')}
        style={{
          marginBottom: 10,
          padding: 4,
          border: '1px solid #1a192b',
          borderRadius: 2,
          cursor: 'grab',
        }}
      >
        Output Node
      </div>
    </Box>
  );

  return (
    <>
      {/* Botão de abertura aparece somente se o drawer estiver fechado */}
      {!open && (
        <IconButton
          onClick={handleDrawerOpen}
          edge="start"
          color="inherit"
          aria-label="open drawer"
          sx={{ position: 'absolute', top: 10, left: 10, zIndex: 1100 }}
        >
          <MenuIcon />
        </IconButton>
      )}
      <Drawer
        variant="persistent"
        anchor="left"
        open={open}
        sx={{
          '& .MuiDrawer-paper': { width: 250, boxSizing: 'border-box' },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
