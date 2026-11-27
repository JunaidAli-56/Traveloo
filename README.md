# Traveloo

A hotel discovery and booking website built with **Next.js 15**, **Framer Motion**, **Lenis** smooth scrolling and **Tailwind CSS v4**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Pages

| Route | What it does |
| --- | --- |
| `/` | Animated hero with parallax and a search bar, destinations, popular hotels with filter tabs, "why us" with counters, guides, testimonial carousel, CTA |
| `/hotels` | Hotel list with search, price slider, star rating, type and amenity filters, sorting, and a mobile filter drawer |
| `/hotels/[id]` | Gallery with lightbox, amenities, room picker, sticky booking widget with live price |
| `/booking/[id]` | 3-step booking (stay → guest details → payment) with an animated confirmation screen |
| `/bookings` | "My trips": your saved bookings, with cancellation |

## Where things live

- `src/lib/data.ts`: hotels, rooms, destinations and testimonials (edit here to add hotels)
- `src/lib/bookings.ts`: bookings store, saved in `localStorage` (no backend yet)
- `src/components/`: Navbar, Footer, HotelCard, SearchBar, Reveal (scroll animations), SmoothScroll (Lenis)
- `public/images/`: the original Traveler artwork
- `legacy/`: the previous static Bootstrap version of the site

Payments are a demo: no money is taken, and bookings are stored only in the browser.
