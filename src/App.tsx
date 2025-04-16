import React, { useState, useRef, useCallback } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  useReactFlow,
  Background,
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';

import Sidebar from './Sidebar';
import CustomNode from './CustomNode';
import TextNode from './TextNode';
import { DnDProvider, useDnD } from './DnDContext';

let id = 0;
const getId = () => `dndnode_${id++}`;

const DnDFlow = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const { screenToFlowPosition } = useReactFlow();
  const [type] = useDnD();

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type,                // ex.: 'input', 'default', 'output'
        position,
        data: { label: '' }, // inicia com campo vazio
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, type]
  );

  const nodeTypes = {
    input: CustomNode,
    default: CustomNode,
    output: CustomNode,
  };

  const drawerWidth = 250;

  return (
    <div className="dndflow" style={{ display: 'flex', height: '100%' }}>
      <Sidebar open={drawerOpen} setOpen={setDrawerOpen} />
      <div
        ref={reactFlowWrapper}
        style={{
          flexGrow: 1,
          transition: 'margin 0.3s',
          marginLeft: drawerOpen ? drawerWidth : 0,
        }}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          nodeTypes={nodeTypes}  // registra o CustomNode para todos os tipos
          style={{ backgroundColor: '#F7F9FB', height: '100%' }}
          deleteKeyCode={"Delete"}
        >
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
};

export default () => (
  <ReactFlowProvider>
    <DnDProvider>
      <DnDFlow />
    </DnDProvider>
  </ReactFlowProvider>
);
