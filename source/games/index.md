---
title: 游戏
date: 2026-12-26 09:55:00
description: 这里放着君愿制作的游戏，点击就能直接玩。
top_img: /img/banner.webp
aside: false
comments: false
---

<style>
#article-container .game-zone-title {
  display: inline-flex;
  align-items: center;
  margin: 0 0 24px;
  padding: 10px 26px;
  border: 0;
  border-radius: 12px;
  background: #3b82f6;
  box-shadow: 0 8px 22px rgba(59, 130, 246, 0.28);
  color: #ffffff;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.1em;
}

#article-container .game-zone-title::before {
  display: none !important;
}

#article-container .game-card {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  overflow: hidden;
  border-radius: 20px;
  border: 1px solid rgba(214, 165, 86, 0.35);
  background: linear-gradient(135deg, rgba(15, 22, 19, 0.98), rgba(25, 29, 22, 0.98));
  box-shadow: 0 18px 50px rgba(15, 20, 35, 0.18);
  color: #f7ecd8 !important;
  text-decoration: none !important;
  transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
}

#article-container .game-card:hover {
  transform: translateY(-6px);
  border-color: rgba(229, 184, 103, 0.75);
  box-shadow: 0 24px 60px rgba(15, 20, 35, 0.28);
}

#article-container .game-cover,
#article-container .game-info {
  min-width: 0;
}

#article-container .game-cover {
  position: relative;
  min-height: 320px;
  overflow: hidden;
  background: #0c110e;
}

#article-container .game-cover img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.6s ease;
}

#article-container .game-card:hover .game-cover img {
  transform: scale(1.045);
}

#article-container .game-cover::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 62%, rgba(15, 22, 19, 0.35));
  pointer-events: none;
}

#article-container .game-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 14px;
  padding: 32px 34px 32px 30px;
}

#article-container .game-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border: 1px solid rgba(229, 184, 103, 0.45);
  border-radius: 999px;
  background: rgba(229, 184, 103, 0.08);
  color: #e9c98f;
  font-size: 0.82rem;
  letter-spacing: 0.06em;
}

#article-container .game-title {
  margin: 0;
  padding: 0;
  border: 0;
  color: #fff4df;
  font-size: 2rem;
  line-height: 1.25;
}

#article-container .game-title::before {
  display: none !important;
}

#article-container .game-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

#article-container .game-desc {
  margin: 0;
  color: rgba(247, 236, 216, 0.8);
  font-size: 0.98rem;
  line-height: 1.8;
}

#article-container .game-play {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  padding: 10px 22px;
  border-radius: 999px;
  background: linear-gradient(135deg, #e0b25a, #bf7e36);
  box-shadow: 0 8px 24px rgba(224, 178, 90, 0.25);
  color: #23180d;
  font-weight: 700;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

#article-container .game-card:hover .game-play {
  transform: translateX(4px);
  box-shadow: 0 10px 28px rgba(224, 178, 90, 0.35);
}

@media (max-width: 768px) {
  #article-container .game-card {
    grid-template-columns: minmax(0, 1fr);
  }

  #article-container .game-cover {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }

  #article-container .game-cover::after {
    background: linear-gradient(180deg, transparent 70%, rgba(15, 22, 19, 0.35));
  }

  #article-container .game-info {
    padding: 24px 22px 26px;
  }

  #article-container .game-title {
    font-size: 1.7rem;
  }
}
</style>

<h2 class="game-zone-title">游戏区</h2>

<div class="game-list">
  <a class="game-card" href="liars-bar/" target="_blank" rel="noopener" aria-label="打开游戏：骗子酒馆">
    <div class="game-cover">
      <img src="../img/game-liars-bar.jpg?v=20270101" alt="骗子酒馆的游戏画面" loading="lazy" decoding="async" fetchpriority="low">
    </div>
    <div class="game-info">
      <span class="game-badge">2–6 人 · 单机 / 联机</span>
      <h2 class="game-title">骗子酒馆</h2>
      <p class="game-desc">在酒馆里打一场胆量与演技的牌局：出牌、质疑、翻开真相，输的人要接受左轮手枪的考验。新版加入恶魔牌与经典、双技能、狂欢单 / 双技能模式，支持单机对战和 2–6 人建房联机。</p>
      <span class="game-play">开始游戏 <i class="fas fa-arrow-right"></i></span>
    </div>
  </a>

  <a class="game-card" href="flight-chess/" target="_blank" rel="noopener" aria-label="打开游戏：飞行棋">
    <div class="game-cover">
      <img src="../img/game-flight-chess.jpg" alt="飞行棋的游戏画面" loading="lazy" decoding="async" fetchpriority="low">
    </div>
    <div class="game-info">
      <span class="game-badge">3D 棋盘 · 4 队 · 单机 / 联机</span>
      <h2 class="game-title">飞行棋</h2>
      <p class="game-desc">指挥四色战机穿越星域棋盘，掷骰前进、使用战术卡牌，率先把四架飞机送入终点。支持单人挑战、四人同屏和房间联机。</p>
      <span class="game-play">开始游戏 <i class="fas fa-arrow-right"></i></span>
    </div>
  </a>

  <a class="game-card" href="witch-poison/" target="_blank" rel="noopener" aria-label="打开游戏：女巫的毒药">
    <div class="game-cover">
      <img src="../img/game-witch-poison.jpg" alt="女巫的毒药的游戏画面" loading="lazy" decoding="async" fetchpriority="low">
    </div>
    <div class="game-info">
      <span class="game-badge">1v1 · 人机 / 联机</span>
      <h2 class="game-title">女巫的毒药</h2>
      <p class="game-desc">25 杯清水里藏着女巫的毒药：夜晚下毒与暗中换位，清晨轮流举杯，先赢两局的人获胜。可以一键和电脑对战，也可以输入 4 位房号和朋友联机。</p>
      <span class="game-play">开始游戏 <i class="fas fa-arrow-right"></i></span>
    </div>
  </a>
</div>
