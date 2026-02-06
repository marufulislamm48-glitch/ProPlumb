# Plumber Home Service Website

A professional, responsive React website for a plumbing service business. Built with Vite, Tailwind CSS (v4), and Lucas Icons.

## Features

- **Emergency CTA**: Prominent call-to-action for urgent 24/7 services.
- **Service List**: Detailed breakdown of services (Leak Repair, Water Heaters, etc.).
- **Booking Form**: Functional form capturing customer details and urgency level.
- **Testimonials**: Trust-building customer reviews.
- **Mobile Optimized**: Fully responsive design for mobile users.

## Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)

### Installation

1.  Clone the repository or download the source.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

To start the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

To create an optimized production build:
```bash
npm run build
```
The output will be in the `dist` folder.

## Troubleshooting

### Windows PowerShell "Scripts is disabled" Error

If you see an error like `File ...\npm.ps1 cannot be loaded because running scripts is disabled`, it means your PowerShell execution policy is restricted.

**Fix:** Run this command in your terminal for the current session:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then try running `npm run dev` again.
