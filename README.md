# SkillSwap

A skill-exchange web app where people trade what they know for what they want to learn. No money changes hands: offer a skill, find someone who teaches what you need, and propose a swap.

## Features

- **Browse skills** with search, category chips and an Offering / Wanted filter
- **Post a skill** you can teach or want to learn, with category and level
- **Propose a swap** on any listing (sign-in required, duplicate and self-requests are blocked)
- **My swaps** page to track and cancel your requests
- **Demo sign-in** with name and email
- **Light and dark mode** that remembers your choice
- **Toast notifications** for every action
- Responsive layout with keyboard-accessible controls

## Tech stack

- [React 19](https://react.dev/) and TypeScript
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- `clsx` and `tailwind-merge` for class handling

## Getting started

**Requirements:** Node.js 18 or newer.

```bash
git clone https://github.com/<your-username>/skillswap.git
cd skillswap
npm install
npm run dev
```

Open the URL printed in the terminal, usually `http://localhost:5173`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
├── App.tsx              # Views: browse, post, swaps, account
├── main.tsx             # App entry and providers
├── index.css            # Tailwind setup and theme tokens
├── data.ts              # Categories, levels and sample listings
├── context/
│   ├── AuthContext.tsx  # Demo sign-in state
│   ├── ThemeContext.tsx # Light/dark theme
│   └── ToastContext.tsx # Toast notifications
├── lib/
│   ├── store.ts         # localStorage-backed state hook
│   └── utils.ts         # cn, formatDate, getInitials
└── types/index.ts       # Shared TypeScript types
```

## How data is stored

SkillSwap is currently frontend only. Accounts, skills and swap requests are saved in your browser's `localStorage`, so nothing is shared between users or devices, and clearing site data resets the app to the sample listings.

## Roadmap

- [ ] Real backend and authentication (for example Supabase or Firebase)
- [ ] Messaging between users
- [ ] Ratings and reviews after a completed swap
- [ ] User profiles with skills offered and wanted
- [ ] Matching suggestions (someone who wants what you offer)

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you'd like to change.

## License

[MIT](LICENSE)
