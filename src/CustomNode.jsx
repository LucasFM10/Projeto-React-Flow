import React from 'react';
import { Handle, Position, useReactFlow } from '@xyflow/react';

const CustomNode = ({ id, data }) => {
  const { setNodes } = useReactFlow();

  const onChange = (e) => {
    const value = e.target.value;
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id
          ? { ...node, data: { ...node.data, label: value } }
          : node
      )
    );
  };

  return (
    <div style={{ padding: 10, border: '1px solid #ddd', borderRadius: 4, background: '#fff' }}>
      {/* Handle de entrada */}
      <Handle type="target" position={Position.Top} style={{ background: '#555' }} />
      {/* Campo de texto */}
      <input
        type="text"
        value={data.label || ''}
        onChange={onChange}
        placeholder="Digite aqui..."
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '4px',
          fontSize: '12px',
        }}
      />
      {/* Handle de saída */}
      <Handle type="source" position={Position.Bottom} style={{ background: '#555' }} />
    </div>
  );
};

export default CustomNode;
