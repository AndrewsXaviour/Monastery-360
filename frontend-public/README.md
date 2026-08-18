# Monastery360 - Frontend Public Website

A modern, responsive frontend application for exploring Sikkim's sacred monasteries through immersive digital experiences.

![Monastery360](https://img.shields.io/badge/Monastery360-Sacred%20Heritage-orange)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-teal)

## 🌟 Features

- **🏯 Monastery Explorer**: Browse and discover detailed information about Sikkim's monasteries
- **🗺️ Interactive Map**: Explore monastery locations with Leaflet.js mapping
- **📅 Festival Calendar**: View upcoming and past cultural events and celebrations
- **🌐 360° Virtual Tours**: Immersive Three.js-powered panoramic experiences
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **⚡ Performance Optimized**: SWR data fetching with caching and error handling
- **🎨 Modern UI**: Beautiful interface with TailwindCSS and Lucide icons

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Data Fetching**: SWR for caching and synchronization
- **Maps**: Leaflet.js with React-Leaflet
- **3D/VR**: Three.js for 360° tours
- **Icons**: Lucide React
- **Deployment**: Docker-ready with standalone output

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Environment Setup

Create a \`.env.local\` file in the root directory:

\`\`\`bash
# Copy the example file
cp .env.local.example .env.local
\`\`\`

Update the API URL in \`.env.local\`:

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:4000
\`\`\`

### 3. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

\`\`\`
frontend-public/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── about/             # About page
│   │   ├── festivals/         # Festivals listing
│   │   ├── map/               # Interactive map
│   │   ├── monasteries/       # Monastery pages
│   │   └── tours/             # 360° virtual tours
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # Base UI components
│   │   ├── Navbar.tsx        # Navigation component
│   │   ├── Footer.tsx        # Footer component
│   │   ├── Hero.tsx          # Homepage hero section
│   │   ├── MonasteryCard.tsx # Monastery display card
│   │   ├── FestivalCard.tsx  # Festival display card
│   │   ├── HighlightCard.tsx # Feature highlight card
│   │   ├── MonasteryMap.tsx  # Leaflet map component
│   │   └── PanoramaViewer.tsx # Three.js 360° viewer
│   ├── hooks/                 # Custom React hooks
│   │   └── useApi.ts         # SWR API hooks
│   ├── lib/                   # Utility libraries
│   │   └── api.ts            # API client configuration
│   └── types/                 # TypeScript type definitions
│       └── index.ts          # Shared interfaces
├── public/                    # Static assets
├── Dockerfile                 # Docker configuration
├── docker-compose.yml        # Docker Compose setup
└── Readme.md                 # This file
\`\`\`

## 🌐 API Integration

This frontend connects to the **Phase 2 Monastery360 Backend** APIs:

### Required API Endpoints

- \`GET /monasteries\` - List all monasteries
- \`GET /monasteries/:id\` - Get monastery details
- \`GET /festivals\` - List all festivals
- \`GET /festivals/:id\` - Get festival details
- \`GET /media/:id\` - Get media file
- \`GET /media/monastery/:monasteryId\` - Get monastery media

### API Response Format

The frontend expects responses in this format:

\`\`\`typescript
// Single item response
{
  data: T,
  message: string,
  statusCode: number
}

// Paginated list response
{
  data: T[],
  pagination: {
    page: number,
    limit: number,
    total: number,
    totalPages: number
  },
  message: string,
  statusCode: number
}
\`\`\`

## 🎨 Pages Overview

### Home Page (\`/\`)
- Hero section with call-to-action buttons
- Feature highlights grid
- Featured monasteries carousel
- Upcoming festivals preview

### Monasteries (\`/monasteries\`)
- Grid view of all monasteries
- Search and filter functionality
- Sort by name or founded year

### Monastery Detail (\`/monasteries/[id]\`)
- Comprehensive monastery information
- Image gallery with navigation
- History, architecture, and rituals sections
- Related festivals
- 360° tour integration

### Interactive Map (\`/map\`)
- Leaflet.js map with monastery markers
- Clickable popups with quick info
- Search and filter controls
- Optional sidebar list view

### Festivals (\`/festivals\`)
- List of all festivals
- Filter by upcoming/past events
- Search functionality
- Festival details with monastery links

### Virtual Tours (\`/tours/[id]\`)
- Immersive 360° panoramic viewer
- Three.js-powered navigation controls
- Full-screen support
- Touch/mouse interaction

### About (\`/about\`)
- Mission and heritage information
- Technology overview
- Cultural background
- Contact information

## 🐳 Docker Deployment

### Build Docker Image

\`\`\`bash
docker build -t monastery360-frontend .
\`\`\`

### Run Container

\`\`\`bash
docker run -p 3000:3000 -e NEXT_PUBLIC_API_URL=http://your-api-url monastery360-frontend
\`\`\`

### Using Docker Compose

\`\`\`bash
# Development
docker-compose up

# Production with nginx
docker-compose --profile production up
\`\`\`

## 🔧 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run start\` - Start production server
- \`npm run lint\` - Run ESLint
- \`npm run type-check\` - TypeScript type checking

## 🎯 Development Guidelines

### Component Structure
- Use functional components with TypeScript
- Implement proper props interfaces
- Follow React best practices with hooks

### Styling
- Use TailwindCSS utility classes
- Maintain responsive design principles
- Follow the established color scheme (orange primary, supporting colors)

### Data Fetching
- Use SWR hooks from \`useApi.ts\`
- Implement proper loading and error states
- Cache API responses appropriately

### 360° Tours
- Three.js components should be client-side only
- Handle WebGL compatibility gracefully
- Provide fallback content for unsupported devices

## 🔄 Integration with Backend

Ensure your Phase 2 backend is running on the configured API URL. The frontend handles:

- **CORS**: Backend should allow frontend domain
- **Error Handling**: Graceful degradation for API failures
- **Loading States**: Skeleton screens during data fetching
- **Caching**: SWR handles response caching automatically

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Customization

### Theming
Colors can be customized in \`tailwind.config.js\`:
- Primary: Orange (\`#ea580c\`)
- Secondary: Purple, Blue, Green
- Neutral: Gray scale

### Adding New Pages
1. Create page component in \`src/app/\`
2. Add navigation link in \`Navbar.tsx\`
3. Update footer links if needed

### Adding New API Endpoints
1. Add function to \`src/lib/api.ts\`
2. Create SWR hook in \`src/hooks/useApi.ts\`
3. Update TypeScript types in \`src/types/index.ts\`

## 🤝 Contributing

1. Follow the established code structure
2. Maintain TypeScript type safety
3. Test on multiple devices and browsers
4. Document any new features or APIs

## 📄 License

This project is part of the Monastery360 cultural heritage initiative.

---

**Built with ❤️ for preserving and sharing Sikkim's sacred heritage**