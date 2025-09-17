"use client";
import { useState } from "react";

// 假设 BELLB.TTF 放在 public/fonts/BELLB.TTF
const chapters = [
  {
    label: "CHAPTER",
    number: "一",
    children: ["二级章节A", "二级章节B", "二级章节C"],
  },
  {
    label: "CHAPTER",
    number: "二",
    children: ["子章节1", "子章节2"],
  },
  {
    label: "CHAPTER",
    number: "三",
    children: ["内容甲", "内容乙", "内容丙"],
  },
  {
    label: "CHAPTER",
    number: "四",
    children: ["第1节", "第2节", "第3节", "第4节"],
  },
];

export default function CatalogPage() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <style jsx global>{`
        @font-face {
          font-family: "BELLB";
          src: url("/fonts/BELLB.TTF") format("truetype");
          font-display: swap;
        }
        body {
          background: #f9f9f7;
          margin: 0;
        }
      `}</style>
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center", // 保持这行，它是对齐的关键
            padding: "0 4vw",
          }}
        >
          {/* 左侧两章 */}
          <div style={{ display: "flex", gap: "5vw" }}>
            {chapters.slice(0, 2).map((ch, idx) => (
              <ChapterNav
                key={idx}
                label={ch.label}
                number={ch.number}
                childrenChapters={ch.children}
                hovered={hovered === idx}
                onHover={(v) => setHovered(v ? idx : null)}
              />
            ))}
          </div>

          {/* 中央旋转圆 */}
          <div
            style={{
              width: 340,
              height: 340,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              flexShrink: 0,
            }}
          >
            <img
              src="/images/circle.png" // 请确保这个图片路径是正确的
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                animation: "slowspin 18s linear infinite",
                pointerEvents: "none",
                userSelect: "none",
              }}
              draggable={false}
            />
            <span
              style={{
                fontFamily: "BELLB",
                fontSize: 36,
                letterSpacing: 2,
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%,-50%)",
                color: "#222",
                pointerEvents: "none",
              }}
            >
              CATALOG
            </span>
          </div>

          {/* 右侧两章 */}
          <div style={{ display: "flex", gap: "5vw" }}>
            {chapters.slice(2).map((ch, idx) => (
              <ChapterNav
                key={idx + 2}
                label={ch.label}
                number={ch.number}
                childrenChapters={ch.children}
                hovered={hovered === idx + 2}
                onHover={(v) => setHovered(v ? idx + 2 : null)}
              />
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes slowspin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}

// --- 主要修改在这里 ---
function ChapterNav({ label, number, childrenChapters, hovered, onHover }) {
  return (
    <div
      style={{
        minWidth: 110,
        textAlign: "center",
        cursor: "pointer",
        position: "relative", // 必须是 relative，为子元素的 absolute 定位提供基准
        fontFamily: "BELLB",
        fontSize: 28,
        letterSpacing: 2,
        color: "#222",
        lineHeight: 1.2,
        userSelect: "none",
      }}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      {/* 主标题和章节编号，这部分的高度将决定组件在布局中的高度 */}
      <div>
        <span>{label}</span>
        <span style={{ marginLeft: 12 }}>{number}</span>
      </div>

      {/* 下方 hover 出现的所有内容，现在被包裹在一个绝对定位的容器里 */}
      <div
        style={{
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.35s ease-in-out",
          pointerEvents: hovered ? "auto" : "none", // hover时可交互，否则忽略
          position: "absolute",
          top: "100%", // 从父元素底部开始
          left: "50%", // 水平居中
          transform: "translateX(-50%)", // 水平居中
          marginTop: 25, // 与上方 "CHAPTER" 的间距
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* 黑色小球 */}
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#222",
            boxShadow: "0 0 2px #222",
          }}
        />
        {/* 竖棍 */}
        <div
          style={{
            width: 2,
            height: 52,
            background: "#222",
            borderRadius: 1,
            margin: "16px 0", // 控制与小球和二级菜单的间距
          }}
        />
        {/* 二级章节 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontSize: 19,
            color: "#222",
            fontFamily: "BELLB",
            fontWeight: 400,
            whiteSpace: "nowrap", // 防止二级标题换行
          }}
        >
          {childrenChapters.map((sub) => (
            <div
              key={sub}
              style={{
                display: "flex",
                alignItems: "center",
                margin: "4px 0",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#222",
                  marginRight: 10,
                  flexShrink: 0,
                }}
              />
              <span>{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
