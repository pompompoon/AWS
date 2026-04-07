import { useState } from "react";

const Box = ({ x, y, w, h, fill, stroke, rx = 8, opacity = 1, dash }) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={2} opacity={opacity} strokeDasharray={dash} />
);

const Label = ({ x, y, children, size = 14, weight = 600, fill = "#232f3e" }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor="middle" fontFamily="'IBM Plex Mono', monospace">{children}</text>
);

const Arrow = ({ x1, y1, x2, y2, color = "#545b64" }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2} markerEnd="url(#arrow)" />
);

const Icon = ({ x, y, type }) => {
  if (type === "ec2") return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-18} y={-18} width={36} height={36} rx={6} fill="#ED7100" />
      <rect x={-10} y={-10} width={20} height={20} rx={3} fill="none" stroke="#fff" strokeWidth={2} />
      <circle cx={0} cy={0} r={4} fill="#fff" />
    </g>
  );
  if (type === "rds") return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-18} y={-18} width={36} height={36} rx={6} fill="#3B48CC" />
      <ellipse cx={0} cy={-5} rx={10} ry={5} fill="none" stroke="#fff" strokeWidth={2} />
      <path d="M-10,-5 v10 a10,5 0 0,0 20,0 v-10" fill="none" stroke="#fff" strokeWidth={2} />
    </g>
  );
  if (type === "igw") return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-18} y={-18} width={36} height={36} rx={6} fill="#8C4FFF" />
      <circle cx={0} cy={0} r={10} fill="none" stroke="#fff" strokeWidth={2} />
      <path d="M-5,-5 L5,5 M5,-5 L-5,5" stroke="#fff" strokeWidth={2} />
    </g>
  );
  if (type === "user") return (
    <g transform={`translate(${x},${y})`}>
      <circle cx={0} cy={-8} r={8} fill="#545b64" />
      <path d="M-12,10 Q0,-2 12,10" fill="#545b64" />
    </g>
  );
  return null;
};

export default function AWSArchDiagram() {
  const [hover, setHover] = useState(null);

  const tips = {
    vpc: "10.0.0.0/16 — 全リソースを包含するプライベートネットワーク",
    pubsub: "10.0.1.0/24 — EC2を配置。IGW経由でインターネット接続",
    privsub1: "10.0.2.0/24 (AZ-a) — RDSプライマリ配置",
    privsub2: "10.0.3.0/24 (AZ-c) — RDS Multi-AZ用スタンバイ",
    ec2: "t3.micro — Webアプリサーバー (Amazon Linux 2023)",
    rds: "db.t3.micro — PostgreSQL 15, Multi-AZ対応",
    igw: "Internet Gateway — VPCとインターネットを接続",
  };

  return (
    <div style={{ background: "#0d1117", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'IBM Plex Mono', monospace" }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
      <h1 style={{ color: "#f0f6fc", fontSize: 22, marginBottom: 8, letterSpacing: 1 }}>AWS VPC + EC2 + RDS 構成図</h1>
      <p style={{ color: "#7d8590", fontSize: 13, marginBottom: 20 }}>各要素をホバーすると詳細が表示されます</p>

      <svg viewBox="0 0 720 520" width="100%" style={{ maxWidth: 720, background: "#161b22", borderRadius: 16, border: "1px solid #30363d" }}>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#545b64" />
          </marker>
        </defs>

        {/* VPC */}
        <g onMouseEnter={() => setHover("vpc")} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
          <Box x={60} y={80} w={600} h={400} fill="none" stroke={hover === "vpc" ? "#58a6ff" : "#238636"} dash="8 4" />
          <Label x={360} y={105} fill="#58a6ff" size={16}>VPC 10.0.0.0/16</Label>
        </g>

        {/* Public Subnet */}
        <g onMouseEnter={() => setHover("pubsub")} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
          <Box x={90} y={130} w={250} h={160} fill={hover === "pubsub" ? "#0d419d22" : "#0d419d11"} stroke="#1f6feb" rx={10} />
          <Label x={215} y={155} fill="#58a6ff" size={12}>Public Subnet 10.0.1.0/24</Label>
          <Label x={215} y={172} fill="#7d8590" size={10} weight={400}>AZ: ap-northeast-1a</Label>
        </g>

        {/* EC2 */}
        <g onMouseEnter={() => setHover("ec2")} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
          <Icon x={215} y={230} type="ec2" />
          <Label x={215} y={268} fill="#f0f6fc" size={13}>EC2</Label>
        </g>

        {/* Private Subnet 1 */}
        <g onMouseEnter={() => setHover("privsub1")} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
          <Box x={380} y={130} w={250} h={150} fill={hover === "privsub1" ? "#23863622" : "#23863611"} stroke="#238636" rx={10} />
          <Label x={505} y={155} fill="#3fb950" size={12}>Private Subnet 10.0.2.0/24</Label>
          <Label x={505} y={172} fill="#7d8590" size={10} weight={400}>AZ: ap-northeast-1a</Label>
        </g>

        {/* Private Subnet 2 */}
        <g onMouseEnter={() => setHover("privsub2")} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
          <Box x={380} y={310} w={250} h={150} fill={hover === "privsub2" ? "#23863622" : "#23863611"} stroke="#238636" rx={10} />
          <Label x={505} y={335} fill="#3fb950" size={12}>Private Subnet 10.0.3.0/24</Label>
          <Label x={505} y={352} fill="#7d8590" size={10} weight={400}>AZ: ap-northeast-1c</Label>
        </g>

        {/* RDS */}
        <g onMouseEnter={() => setHover("rds")} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
          <Icon x={505} y={230} type="rds" />
          <Label x={505} y={268} fill="#f0f6fc" size={13}>RDS (PostgreSQL)</Label>
        </g>

        {/* IGW */}
        <g onMouseEnter={() => setHover("igw")} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
          <Icon x={30} y={210} type="igw" />
          <Label x={30} y={248} fill="#d2a8ff" size={11}>IGW</Label>
        </g>

        {/* User */}
        <Icon x={30} y={120} type="user" />
        <Label x={30} y={155} fill="#7d8590" size={11}>User</Label>

        {/* Arrows */}
        <Arrow x1={30} y1={140} x2={30} y2={188} color="#7d8590" />
        <Arrow x1={50} y1={210} x2={88} y2={210} color="#8C4FFF" />
        <Arrow x1={92} y1={230} x2={195} y2={230} color="#1f6feb" />
        <Arrow x1={240} y1={230} x2={485} y2={230} color="#ED7100" />

        {/* SG labels */}
        <rect x={110} y={195} width={80} height={18} rx={4} fill="#da3633" opacity={0.15} />
        <Label x={150} y={208} fill="#f85149" size={9} weight={400}>SG: 22,80</Label>
        <rect x={330} y={220} width={100} height={18} rx={4} fill="#da3633" opacity={0.15} />
        <Label x={380} y={233} fill="#f85149" size={9} weight={400}>SG: 5432 (EC2)</Label>

        {/* Multi-AZ arrow */}
        <line x1={505} y1={258} x2={505} y2={320} stroke="#238636" strokeWidth={1.5} strokeDasharray="4 3" />
        <Label x={555} y={298} fill="#3fb950" size={9} weight={400}>Multi-AZ</Label>
      </svg>

      {/* Tooltip */}
      <div style={{ marginTop: 16, minHeight: 40, padding: "10px 20px", background: "#21262d", borderRadius: 10, border: "1px solid #30363d", color: "#c9d1d9", fontSize: 13, maxWidth: 600, textAlign: "center", transition: "opacity .2s", opacity: hover ? 1 : 0.4 }}>
        {hover ? tips[hover] : "要素にカーソルを合わせてください"}
      </div>
    </div>
  );
}
