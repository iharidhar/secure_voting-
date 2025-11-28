# Secure Ballot

A secure and modern voting application built with React, TypeScript, and shadcn-ui. This application provides a robust platform for conducting secure online voting with a focus on user experience and security.

## 🚀 Features

- **Secure Authentication** - Built-in authentication system
- **Modern UI** - Clean and responsive interface using shadcn-ui components
- **Real-time Updates** - Live voting results and updates
- **Type Safety** - Built with TypeScript for better developer experience
- **Theming** - Support for light and dark modes
- **Form Handling** - Robust form management with react-hook-form and zod validation

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React Query
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router v6
- **Icons**: Lucide React
- **UI Components**: Radix UI Primitives
- **Animations**: Framer Motion
- **Notifications**: Sonner
- **Date Handling**: date-fns
- **Charts**: Recharts

## 📦 Prerequisites

- Node.js (v16 or later)
- npm (v8 or later) or yarn
- Git

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd secure-ballot
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/         # Custom React hooks
├── lib/           # Utility functions and configurations
├── pages/         # Application pages/routes
├── App.tsx        # Main application component
└── main.tsx       # Application entry point
```

## 🛠 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🔒 Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
VITE_API_BASE_URL=your_api_url_here
# Add other environment variables as needed
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch for your feature (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the amazing component library
- [Vite](https://vitejs.dev/) for the fast development experience
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
