import React from 'react';
import { Drawer, IconButton, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useDnD } from './DnDContext';
import SidebarNode from './SideBarNode'; // novo componente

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
      {/* Utilização do componente SidebarNode para padronizar os nós */}
      <SidebarNode nodeType="input" title="Prompt" onDragStart={onDragStart} />
      <SidebarNode nodeType="default" title="Modelo" onDragStart={onDragStart} />
      <SidebarNode nodeType="output" title="Output Node" onDragStart={onDragStart} />
    </Box>
  );

  return (
    <>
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
