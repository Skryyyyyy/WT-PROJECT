import React from "react";
import { Handle, Position } from "reactflow";

const CustomNode = ({ data }) => {
  const IconComponent = data.icon;

  return (
    <div
      style={{
        background: "#1e2128",
        border: `2px solid ${data.color}`,
        borderRadius: "8px",
        minWidth: "220px",
        color: "white",
      }}
    >
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: data.color }}
      />

      <div
        style={{
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            color: data.color,
            display: "flex",
            alignItems: "center",
            fontSize: "20px",
          }}
        >
          {IconComponent && <IconComponent size={20} />}
        </div>

        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: "600",
              lineHeight: "1.3",
              marginBottom: "2px",
            }}
          >
            {data.label}
          </div>
          <div
            style={{
              fontSize: "11px",
              color: "#6b7280",
              lineHeight: "1.3",
            }}
          >
            {data.sublabel}
          </div>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        style={{ background: data.color }}
      />
    </div>
  );
};

export default CustomNode;
