# 📝 CP6

Aplicativo mobile desenvolvido em **React Native + Expo Router**, utilizando **SQLite** para armazenamento local de notas, **animações com Moti e Reanimated** e integração com **IA da Hugging Face** para sugestão automática de títulos.

Projeto utilizado na disciplina **Mobile Application Development – CP6 (FIAP 2025)**.

---

## 👥 Integrantes do Grupo

- Rafael Rodrigues de Almeida – RM 557837
- Lucas Kenji Miyahira – RM 555368
- Juan Pablo Ruiz de Souza – RM 557727


> Ajuste essa seção com os nomes reais da sua equipe.

---

## 🎯 Funcionalidades Principais

- CRUD completo de notas:
    - Criar nota
    - Listar notas
    - Editar nota
    - Excluir nota
- Armazenamento local com **SQLite** (`expo-sqlite`).
- Integração com **IA (Hugging Face)** para gerar título com base no conteúdo.
- **Animações:**
    - Entradas animadas de campos e botões com **Moti** (`app/add.tsx`, `app/edit/[id].tsx`).
    - Lista de notas com animação de **fade + slide** em cascata.
    - Gestos de swipe para excluir com **Reanimated + Gesture Handler**.
- **Transições entre telas** com `Stack` do **Expo Router**, incluindo:
    - `index` → `add` (slide / modal)
    - `index` → `edit/[id]` (fade + slide)

---

## 🛠️ Tecnologias Utilizadas

- **React Native / Expo**
- **Expo Router**
- **TypeScript**
- **expo-sqlite** (SQLite local)
- **moti** (animações declarativas)
- **react-native-reanimated** + **react-native-gesture-handler**
- **axios**
- **Hugging Face Inference API** (modelo `facebook/bart-large-cnn`)

---

## 🚀 Como Rodar o Projeto

1. Clone o repositório:

```bash
git clone https://github.com/SEU-USUARIO/aulasqlite.git
cd aulasqlite
