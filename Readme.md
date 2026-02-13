# MatchFlow - AI-Powered Influencer Marketplace

A complete full-stack application for connecting brands with authentic influencers through AI-powered matching.

## 📁 Project Structure

```
matchflow/
├── App.jsx                 # Main application component with routing
├── LandingPage.jsx         # Public landing page
├── BrandSignup.jsx         # Brand registration page
├── CreatorSignup.jsx       # Creator registration page
├── BrandDashboard.jsx      # Brand dashboard (creator discovery)
├── CreatorDashboard.jsx    # Creator dashboard (brand opportunities)
└── index.html             # HTML entry point (standalone demo)
```

## 🎯 Features

### Landing Page
- Hero section with dual CTAs (Brand/Creator)
- Feature highlights
- Statistics showcase
- Separate flows for brands and creators
- Responsive design

### Brand Flow
1. **Signup Page**
   - Company information collection
   - Industry and size selection
   - Split-screen design with benefits showcase

2. **Dashboard**
   - AI-powered creator search
   - Category filtering
   - Creator cards with:
     - Authenticity scores (0-100)
     - Engagement rates
     - Estimated ROI
     - Multi-platform presence
     - Match score percentage
   - "Start Campaign" CTAs

### Creator Flow
1. **Signup Page**
   - Personal profile setup
   - Niche selection
   - Platform integration
   - Follower count ranges

2. **Dashboard**
   - Brand opportunity listings
   - Campaign requirements
   - Budget ranges
   - Match scores
   - Application CTAs
   - Portfolio stats

## 🚀 How to Use

### Option 1: Standalone HTML (Quick Demo)
1. Open `index.html` directly in a browser
2. This includes a simplified version of the landing page

### Option 2: Full React Application
1. Set up a React project with the component files
2. Install dependencies: `npm install react react-dom lucide-react`
3. Import App.jsx as your main component
4. The app uses localStorage for simple state persistence

## 🎨 Design Philosophy

- **Minimalist & Clean**: White backgrounds, subtle borders, generous spacing
- **Professional**: Business-focused aesthetic suitable for B2B platform
- **Accessible**: High contrast, clear hierarchy, readable typography
- **Consistent**: Unified color scheme (grays and black for accent)

## 📊 Key Metrics Displayed

### For Brands
- Authenticity Score (0-100)
- Engagement Rate (%)
- Estimated ROI (multiplier)
- Match Score (%)
- Multi-platform follower counts

### For Creators
- Active opportunities count
- Campaign budget ranges
- Match percentage
- Application deadlines
- Required deliverables

## 🔄 User Flows

### Brand User Journey
```
Landing → Brand Signup → Brand Dashboard → Creator Discovery → Campaign Start
```

### Creator User Journey
```
Landing → Creator Signup → Creator Dashboard → Opportunity Browse → Apply
```

## 💾 Data Persistence

The application uses `localStorage` to:
- Store user type (brand/creator)
- Save registration data
- Persist login state
- Enable auto-login on return visits

## 🎯 MVP Features Implemented

✅ Dual-sided marketplace (brands + creators)
✅ Separate signup flows
✅ AI-powered search (simulated)
✅ Authenticity scoring
✅ ROI predictions
✅ Match score algorithms
✅ Multi-platform support
✅ Category filtering
✅ Responsive design
✅ Clean, professional UI

## 🚧 Future Enhancements

- Campaign management system
- Real-time messaging
- Payment processing
- Contract generation
- Performance analytics
- Portfolio builder
- Review system
- Advanced AI matching

## 📱 Responsive Design

All pages are fully responsive:
- Desktop: Full multi-column layouts
- Tablet: Adjusted grid systems
- Mobile: Stacked single-column views

## 🎨 Color Palette

- Primary: Gray-900 (#111827)
- Background: White (#FFFFFF)
- Secondary Background: Gray-50 (#F9FAFB)
- Borders: Gray-200 (#E5E7EB)
- Text: Gray-600 to Gray-900
- Accent: Black for CTAs

## 📦 Dependencies

- React 18
- React DOM 18
- Lucide React (icons)
- Tailwind CSS (styling)

## 🔧 Technical Notes

- No external API calls (MVP uses mock data)
- Client-side routing via state management
- Component-based architecture
- Reusable UI patterns
- Clean separation of concerns

---

Built with React + Tailwind CSS