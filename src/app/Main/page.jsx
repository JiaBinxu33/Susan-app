"use client";
import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Main() {
  const circleRef = useRef(null);
  const router = useRouter();
  // 记录是否正在转动
  let spinning = false;
  let revertTimeout = null;

  function handleMouseEnter() {
    spinning = true;
    if (circleRef.current) {
      // 进入时启用无限顺时针旋转动画
      circleRef.current.style.animation = "rotateCircle 1.5s linear infinite";
    }
    if (revertTimeout) clearTimeout(revertTimeout);
  }

  function handleMouseLeave() {
    spinning = false;
    if (circleRef.current) {
      // 先获取当前旋转角度
      const computedStyle = window.getComputedStyle(circleRef.current);
      const matrix = computedStyle.transform;
      let angle = 0;
      if (matrix && matrix !== "none") {
        const values = matrix.split("(")[1].split(")")[0].split(",");
        const a = values[0];
        const b = values[1];
        angle = Math.round(Math.atan2(b, a) * (180 / Math.PI));
      }
      // 置为当前角度，移除无限转动动画
      circleRef.current.style.animation = "none";
      circleRef.current.style.transform = `rotate(${angle}deg)`;

      // 触发慢速逆时针动画回到0度
      setTimeout(() => {
        if (!spinning && circleRef.current) {
          circleRef.current.style.transition =
            "transform 1s cubic-bezier(0.6,0,0.2,1)";
          circleRef.current.style.transform = "rotate(0deg)";
          // 动画结束后清理transition
          revertTimeout = setTimeout(() => {
            if (circleRef.current) {
              circleRef.current.style.transition = "";
            }
          }, 1000);
        }
      }, 10);
    }
  }

  function handleClick() {
    router.push("/Catalog");
  }

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "500px",
          height: "500px",
        }}
      >
        {/* 背景图片 */}
        <Image src={"/images/lotus.png"} alt="荷花" fill />

        {/* 张字和半圆 */}
        <div
          style={{
            position: "absolute",
            right: "120px",
            bottom: "200px",
            width: "90px",
            height: "90px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
          }}
          className="half-circle-hover-box"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
        >
          {/* 半圆SVG */}
          <svg
            ref={circleRef}
            className="half-circle"
            width="90"
            height="90"
            viewBox="0 0 90 90"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              pointerEvents: "none",
              transition: "transform 0.2s",
            }}
          >
            <path
              d="M 45 10 A 35 35 0 1 1 45 80"
              fill="none"
              stroke="#222"
              strokeWidth="2"
            />
          </svg>
          {/* 文字 */}
          <span
            style={{
              fontFamily: "汉仪楷体繁, serif",
              fontSize: "48px",
              position: "relative",
              zIndex: 2,
              background: "rgba(255,255,255,0.01)", // 可选
            }}
          >
            张
          </span>
        </div>
        {/* 动画样式 */}
        <style jsx>{`
          .half-circle {
            will-change: transform;
          }
          .half-circle-hover-box:hover .half-circle {
            /* 不用这里加动画，完全用JS控制 */
          }
          @keyframes rotateCircle {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    </div>
  );
}
