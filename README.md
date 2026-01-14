<div align="center">

# 🚀 Mayur Waykar - Portfolio Website

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

<p align="center">
  <i>A modern, responsive portfolio showcasing my journey as a Full Stack Developer</i>
</p>

[🌐 Live Demo](https://your-portfolio-url.com) • [📧 Contact](mailto:your-email@example.com) • [💼 LinkedIn](https://linkedin.com/in/your-profile)

</div>

---

## ✨ Features

- 🎨 **Dynamic Theme System** - Switch between light/dark modes with 4 color schemes (Blue, Red, Purple, Green)
- 🎭 **Smooth Animations** - Beautiful transitions and effects using Framer Motion
- 📱 **Fully Responsive** - Optimized for all devices from mobile to desktop
- ⚡ **Lightning Fast** - Built with Next.js 15 for optimal performance
- 🎯 **Interactive UI** - Engaging user experience with smooth scrolling and animations
- 🎬 **Project Showcase** - Featured projects with live demos and video demonstrations
- 📊 **Skills Visualization** - Interactive skills display with technology stacks
- 📝 **Experience Timeline** - Professional journey and work experience
- 📧 **Contact Form** - Integrated contact form with toast notifications
- 🎥 **YouTube Integration** - Embedded project demos and tutorials

---

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 15** - React framework with App Router
- **React 18** - UI library with hooks
- **TypeScript** - Type-safe development

### Styling & Animation
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Custom CSS Animations** - Floating background effects

### UI Components
- **Lucide Icons** - Modern icon library
- **Typewriter Effect** - Dynamic text animations
- **Custom Components** - Reusable UI elements

### Development Tools
- **ESLint** - Code linting and quality
- **PostCSS** - CSS processing
- **Next.js Image Optimization** - Automatic image optimization

---

## 📂 Project Structure

```
portfolio/
├── src/
│   └── app/
│       ├── components/           # Reusable React components
│       │   ├── Header.tsx        # Navigation header
│       │   ├── Hero.tsx          # Landing section
│       │   ├── About.tsx         # About me section
│       │   ├── Experience.tsx    # Work experience
│       │   ├── Skills.tsx        # Technical skills
│       │   ├── Projects.tsx      # Project showcase
│       │   ├── Youtube.tsx       # YouTube videos
│       │   ├── Contact.tsx       # Contact form
│       │   ├── BackgroundAnimation.tsx
│       │   ├── ToastProvider.tsx
│       │   └── ui/               # UI components
│       ├── layout.tsx            # Root layout
│       ├── page.tsx              # Home page
│       └── globals. css           # Global styles
├── lib/
│   ├── data. ts                   # Portfolio data & projects
│   ├── theme. tsx                 # Theme provider & context
│   └── utils.ts                  # Utility functions
├── public/                       # Static assets
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm**, **yarn**, **pnpm**, or **bun**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mayur2410-tech/Portfolio.git
   cd Portfolio/portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see your portfolio

### Build for Production

```bash
npm run build
npm start
```

---

## 🎨 Customization

### Update Personal Information

Edit `lib/data.ts` to add your projects, skills, and experience:

```typescript
export const projects = [
  {
    title: "Your Project Name",
    description: "Project description",
    image: "image-url",
    technologies: ["React", "Node.js"],
    category: "mern",
    github: "github-url",
    demo: "live-demo-url",
    featured: true,
  },
  // Add more projects...
];
```

### Change Theme Colors

Modify theme colors in `lib/theme.tsx`:

```typescript
const themeColors = {
  yourColor: {
    primary: "from-color-500 to-color-400",
    // ... more color configurations
  }
};
```

### Update Components

- **Hero Section**:  Edit `src/app/components/Hero.tsx`
- **About Section**: Edit `src/app/components/About. tsx`
- **Contact Form**: Edit `src/app/components/Contact.tsx`

---

## 📦 Featured Projects

### 🧺 Laundry Management System
Full-stack MERN application for digitizing laundry services with real-time order tracking.

### 🤖 AI Career Coach Platform
AI-powered platform bridging students and employers using Next.js and NeonDB.

### 🏨 Hostel Mess Management App
React Native mobile app for daily mess menu with SQL backend. 

### ✈️ AI Travel Planner
Google Gemini-powered mobile app creating personalized travel itineraries. 

---

## 🌐 Deployment

### Deploy on Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/mayur2410-tech/Portfolio)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with one click! 

### Other Platforms

- **Netlify**:  Connect your repo and deploy
- **AWS Amplify**: Deploy via AWS console
- **Railway**: Deploy from GitHub

---

## 📸 Screenshots

<div align="center">

| Hero Section | Projects |
|: ---:|:---:|
| ![Hero](https://via.placeholder.com/400x250?text=Hero+Section) | ![Projects](https://via.placeholder.com/400x250?text=Projects) |

| Skills | Contact |
|:---:|:---:|
| ![Skills](https://via.placeholder.com/400x250?text=Skills) | ![Contact](https://via.placeholder.com/400x250?text=Contact) |

</div>

---

## 📝 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_EMAIL_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAIL_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAIL_PUBLIC_KEY=your_public_key
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Mayur Waykar**

- 🌐 Portfolio: [your-portfolio-url.com](https://your-portfolio-url.com)
- 💼 LinkedIn: [linkedin.com/in/mayur-waykar](https://linkedin.com/in/your-profile)
- 🐙 GitHub: [@mayur2410-tech](https://github.com/mayur2410-tech)
- 📧 Email: your. email@example.com

---

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
- [Vercel](https://vercel.com/) for hosting

---

<div align="center">

### ⭐ Star this repo if you found it helpful! 

Made with ❤️ and ☕ by [Mayur Waykar](https://github.com/mayur2410-tech)

</div>
