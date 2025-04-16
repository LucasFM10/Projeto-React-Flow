import React from 'react';

const SidebarNode = ({ nodeType, title, onDragStart }) => {
  return (
    <div
      className={`dndnode ${nodeType !== 'default' ? nodeType : ''}`}
      draggable
      onDragStart={(event) => onDragStart(event, nodeType)}
      style={{
        marginBottom: 10,
        padding: 4,
        borderRadius: 20,
        cursor: 'grab'
      }}
    >
      {title}
    </div>
  );
};

export default SidebarNode;
