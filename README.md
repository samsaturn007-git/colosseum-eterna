# Colosseum · Eterna

An interactive festival site built around a scroll-controlled film. The opening title gives way to a full-screen animation, then visitors can explore the event lineup and plan their day.

![A frame from the scroll sequence with neon branches surrounding a path through the scene](docs/screenshots/sequence.png)

## From scroll position to a frame

[HeroScroll](src/components/Hero/HeroScroll.tsx) builds a frame index across 19 image sequences. GSAP ScrollTrigger maps progress to a frame, and a Canvas draws it at the current viewport size. Scroll back to see the sequence reverse.

![Colosseum opening title with the festival dates and links into the event site](docs/screenshots/opening.png)

[Opening typography](src/components/Hero/HeroContent.tsx) · [Event browser](src/components/Events/) · [Schedule](src/components/Schedule/) · [Design notes](design-notes.md)

## Run locally

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Allow the sequence assets to load before testing fast scrolls. Use `npm run build` followed by `npm start` to check the production bundle.

## Update the festival

Change the lineup in [events.json](src/data/events.json) and timings in [schedule.json](src/data/schedule.json). Keep event names and venues aligned so a visitor can find the same event in both views.

### Event format

Use the existing keys for each event.
```json
{
  "id": "unique-id",
  "title": "Event Name",
  "category": "Hackathon",
  "description": "Full description...",
  "date": "March 15",
  "time": "9:00 AM - 6:00 PM",
  "venue": "Location",
  "teamSize": "2-4 members",
  "prize": "50,000",
  "tags": ["tag1", "tag2"]
}
```

## Design and performance

The [global stylesheet](src/app/globals.css) defines the color and type treatments. When changing the sequence, update its manifest with the actual frame counts. Check the title, the transition to the last frame and the event dialog on a narrow viewport. Test keyboard navigation and reduced-motion preferences separately.
