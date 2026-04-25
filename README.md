# 🟢 Orco Interior

> *"Tu espalda se eriza y tus colmillos se asoman."*

**Orco Interior** is a narrative web game built with vanilla JavaScript, HTML and CSS.
You play as an orc who wakes up with no memories — but with something human stirring inside.
Every choice shapes three hidden stats: **Humanity**, **Orchiness** and **Souls**.

> ⚠️ The game is entirely in Spanish, as the translationsare yet to be implemented.

---

## 🎮 Play the Demo

> *[[Click here to play the demo]](https://christian-linhares.github.io/Orco-Interior/)*

---

## 📸 Logo

![Orco Interior Logo]<img width="1024" height="780" alt="Logo-Orco-Interior" src="https://github.com/user-attachments/assets/8f002c4e-c33f-4f49-8167-02ddfaa97126" />

---

## ✨ Features

- Choice-driven narrative with branching scenes
- Three stat axes that track your decisions: Humanity, Orchiness and Souls
- Original pixel art backgrounds and character illustrations
- Dynamic enemy rendering per scene
- Fully browser-based — no install needed

---

## 🧠 How It Works

The game is built around a scene system written in plain JavaScript.
Each scene contains: background image, optional enemy sprites, narrative text, and 2–3 choices.
Choices can apply stat effects and branch conditionally based on current stat values.

```javascript
{ 
  text: "Resistirte", 
  effects: { orchiness: +5 }, 
  next: () => { 
    if (orchiness >= 10) return "escapeBruto"; 
    else return "finDemo"; 
  }
}
```

---

## 🛠️ Tech Stack

- JavaScript (vanilla) — game logic and scene system
- HTML5
- CSS3

No frameworks. No libraries. No build tools.

---

## 📁 Structure
orco-interior/
├── index.html
├── script.js
├── style.css
└── Assets/
├── backgrounds/
└── characters/

---

## 🚧 Status

Currently a playable demo. Full story in development.

---

## 🔮 Planned Features

- **Main menu** — a proper start screen with New Game / Continue options,
  language selection (ES/EN) and resolution settings,
  replacing the current placeholder screen
- **Save system** — automatic save on every decision,
  with a simple load option to continue where you left off
- **Audio** — ambient sound per scene, sound effects,
  and original music to reinforce the tone of each moment
- **Combat system** *(under consideration)* — turn-based or choice-driven
  encounters that go beyond dialogue, integrating the Humanity/Orchiness
  stats into battle outcomes

---

## 👤 Author

Developed by Christian Linhares Casado.
Started as a course project, grown into a personal creative endeavour.

> *Orco Interior takes place in the same dark fantasy world as
> El Dueño de la Voluntad, an original novel currently in development.*
