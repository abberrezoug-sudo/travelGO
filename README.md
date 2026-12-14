# TravelGo

TravelGo is a polished, frontend-only travel discovery and booking experience. It helps travelers find a destination, save favorites, and plan a simulated trip with a clear price summary. No payment is processed.

## Features

- Responsive home, explore, destination detail, booking, favorites, and My Trips pages
- 20 destinations spanning six continents, with continent, budget, rating, and sorting controls
- Search, favorites, simulated booking confirmation, and cancellation
- Booking validation and live traveler-based estimate
- Browser LocalStorage persistence for saved places and trips
- Newsletter form with client-side validation and feedback

## Technologies

React, JavaScript, Vite, React Router, Lucide React, CSS, and LocalStorage.

## Screenshots

Add screenshots of the home page and destination discovery flow here.

## Project structure

```text
src/
  components/  Shared navigation, footer, cards, newsletter
  context/     Favorites and trip state
  data/        Local destination catalog
  pages/       Route-level page components
  styles/      Global design system and responsive layouts
```

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Main interactions

Search places from the landing page or Explore. Filter by continent, price, and rating; sort by popularity, price, or rating. Use a destination's heart to save it. Plan a trip from its detail page, choose dates and travelers, and submit to add a simulated booking to My Trips. Trips can be cancelled there. Saved places and trips persist in the current browser.

## Future improvements

- Add trip comparison and itinerary customization
- Add additional destination photography and editorial travel guides
- Add currency and language preferences
- Connect to a real booking service if the project scope later allows a backend
