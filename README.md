## Pollution Cities Frontend

A React + TypeScript frontend for the **Most Polluted Cities** project.  
It consumes the backend `/cities` API and displays results in a user‑friendly UI with mobile‑friendly design, animations, search, filtering, and pagination.

---

### 🚀 Features
- Built with **React + TypeScript** and **Vite**.
- UI styled with **TailwindCSS** and **shadcn/ui** components.
- Animations powered by **framer-motion**.
- Local search (no API calls while typing).
- Dropdown to select country.
- Pagination with configurable page/limit.
- Caching layer to avoid redundant API calls.
- Responsive and mobile‑friendly design.
- Thumbnails from Wikipedia integrated into city rows/cards.

---

### 📋 Prerequisites
- Node.js >= 20
- npm or yarn

---

### ⚙️ Installation
```bash
cd frontend
npm install
```

---

### 🔑 Environment Variables
Create a `.env` file in the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:3000
```

- `VITE_API_BASE_URL` should point to your backend serverless API (local or deployed).


---

### 🏃 Running the App (Development)
```bash
npm run dev
```
The app will be available at [http://localhost:5173](http://localhost:5173).

---

### 🏗️ Build for Production
```bash
npm run build
npm run preview
```

---

### 📌 Notes
- The frontend expects the backend to provide `/cities?country=PL&page=1&limit=10`.
- Results include name, country, pollution, description, and thumbnail.
- Thumbnails are displayed in a dedicated column (desktop) and inline (mobile).
