# Project Name

A lightweight webapp to quickly share images in WebP. Useful to share AVIF files in a hurry.

## ✨ Features

- ⚡ **Fast Development & Build:** Powered by Vite with instant HMR.
- 📱 **Installable:** Includes a Web App Manifest (`manifest.webmanifest`) for desktop and mobile installation.
- 🔌 **Offline Support:** Uses Workbox via `vite-plugin-pwa` to cache static assets and enable offline access.
- 🔄 **Auto-Updates:** Automatically checks for and applies new service worker updates.
- 🍦 **Zero Framework Overhead:** Pure HTML, CSS, and modern ES6+ JavaScript.

## 🛠️ Tech Stack

- **Build Tool:** Vite
- **Language:** Vanilla JavaScript (ES Modules)
- **PWA Integration:** [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) (Workbox)

## 📂 Project Structure

```text
├── public/
│   ├── pwa-192x192.png      # Standard PWA icon
│   ├── pwa-512x512.png      # Splash screen / maskable icon
│   └── favicon.ico
├── src/
│   ├── main.js              # App entry point & SW registration
│   ├── style.css            # Global styles
│   └── pwa.js               # Service worker update prompt logic (optional)
├── index.html               # Main HTML entry point
├── vite.config.js           # Vite & VitePWA configuration
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v20.19+ or v22+ recommended)
- `npm`, `pnpm`, or `yarn`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com
   cd project-name
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## 💻 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local development server (`http://localhost:5173`). |
| `npm run build` | Builds the production bundle and generates the service worker & manifest in `dist/`. |
| `npm run preview` | Serves the production build locally to test PWA offline & install features. |

## 🧪 Testing PWA Functionality

Service workers and install prompts are best tested against a production build:

1. Build the project:
   ```bash
   npm run build
   ```
2. Start the preview server:
   ```bash
   npm run preview
   ```
3. Open **Chrome DevTools** (`F12`) -> **Application** tab:
   - Check **Manifest** to verify app metadata and icons.
   - Check **Service Workers** to test **Offline** mode and update cycles.
   - Run a **Lighthouse** audit to verify PWA compliance.

## ⚙️ Configuration

PWA settings (app name, theme colors, icons, and caching strategies) are managed in `vite.config.js` inside the `VitePWA({...})` plugin options.

## 📄 License

This project is licensed under the [MIT License](LICENSE).
