# Pocket Notes &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [![View it live](https://img.shields.io/badge/Live-Demo-blue)](https://pocket-notes-phi-six.vercel.app/)

Pocket Notes is a lightweight notes app that lets you create **note groups** (with colors) and add **quick notes** inside each group. Notes are **persisted in localStorage**, so your data stays even after refresh.

## Features
- Create multiple **note groups** with a custom **group name + color**
- Add notes inside a group with timestamps
- **Persistent storage** using `localStorage`
- Form validation with clear error messages (Yup)
- Smooth UX:
  - Auto-focus on input
  - Press **Enter** to send, **Shift + Enter** for a new line
  - Auto-scroll to latest note
- Responsive layout:
  - Mobile-friendly navigation with back behavior

## Tech Stack
- React + Vite
- React Router DOM
- Context API (state management)
- Yup (validation)
- CSS Modules

## Getting Started

### Prerequisites
- Node.js (recommended: v18+)
- npm / yarn / pnpm

### Installation
```bash
git clone <your-repo-url>
cd pocket-notes
npm install
```

### Run locally
```bash
npm run dev
```
### Build for production
```bash
npm run build
npm run preview
```
## Project Structure (high-level)
```bash
src/
  components/
    titleNavigation/
    noteSpace/
    createNotesGroupModal/
  context/
    NotesContextProvider.jsx
    clickedContext/
  validations/
    createGroupSchema.js
    validateForm.js
  utilities/
    formatTimeStamp.js
    getAbbreviation.js
```

## How It Works (Data Storage)
Pocket Notes stores everything in the browser using localStorage under the key: note.

#### Example structure:
```JSON
{
  "notesGroupList": [
    { "groupName": "Work", "color": "#0047FF" }
  ],
  "Work": [
    { "note": "Finish API tests", "createdAt": 1710000000000 }
  ]
}
```
