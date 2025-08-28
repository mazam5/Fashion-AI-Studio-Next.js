# ✨ Fashion AI Studio

A Next.js application that lets users upload images, provide a prompt, and choose a style to generate AI-powered fashion designs.

It is a Progressive Web App (PWA). This can be installed on any device and run on any browser. It that uses the Next.js route's API to generate output based on the user's input prompt, style and image.

The backend API returns a response with:

```bash
{
  "id": "123",
  "imageUrl": "<https://example.com/image.png>",
  "prompt": "Streetwear outfit in cyberpunk style",
  "style": "Cyberpunk",
  "createdAt": "2025-08-28T12:34:56Z"
}
```

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/mazam5/fashion-ai-studio-next-js
```

### Install Dependencies

```bash
npm install
# or
yarn
# or
pnpm install
# or
bun install
```

### Start the Development Server

```bash
cd fashion-ai-studio-next-js
```

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open 👉 <http://localhost:3000>
 to see it in action.

## 🌟 How to Use

Upload an image
Provide your fashion prompt & choose a style.

Generate AI design
Get your styled output instantly.

## Run End-to-End (E2E) Tests

Test are defined with the [Playwright](https://playwright.dev/) framework.

```bash
npm run test-e2e
# or
yarn test-e2e
# or
pnpm test-e2e
```

or run the UI tests with:

```bash
npm run test-e2e-ui
# or
yarn test-e2e-ui
# or
pnpm test-e2e-ui
```

## 🛠️ Technologies Used

- ⚡ [Next.js](https://nextjs.org/)
 – React framework for modern web apps

- 🎨 [Tailwind CSS](https://tailwindcss.com/)
 – Utility-first CSS framework

- 🧩 [Shadcn](https://shadcn.com)
 – Reusable UI components

- ▲ [Vercel](https://vercel.com/)
 –  Deployment

## Design Notes

I have developed this web app by using Next.js, Shadcn, and Tailwind CSS.

- Used Next.js for building the app.

- The app is a Progressive Web App (PWA). This can be installed on any device and run on any browser.

- Used Tailwind CSS to create a responsive and visually appealing design.

- Used Shadcn to create reusable UI components.

- Deployed the app with Vercel.

## 🚀 Deployment

- Deployed with Vercel → 🌐 [Live Demo](https://fashion-ai-studio-next-js.vercel.app/)

- 💡 Future Enhancements

- 🎭 Advanced style presets

- Progressive Web App (PWA)
