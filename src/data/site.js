// Everything you are likely to edit lives in this file.

// The GitHub repository that holds the downloadable files.
export const REPO = 'https://github.com/bigmorgs/schoolsdragsters-files';

// The wind tunnel app's source code and releases.
export const SOFTWARE = 'https://github.com/bigmorgs/dragster-wind-tunnel';

export const CONTACT_EMAIL = ''; // shown in the footer when filled in

// Videos: paste the YouTube video id (the part after "v=") and a caption.
export const VIDEOS = [
  // { id: 'dQw4w9WgXcQ', caption: 'Race day, December 2026' },
];

// Photo captions are optional. Key = file name in src/assets/gallery.
export const CAPTIONS = {
  // 'start-line.jpg': 'Two cars on the launcher',
};

// Downloads. Leave url as '' and the item shows as "Coming soon".
// Use a full link, e.g. `${REPO}/releases/latest` or `${REPO}/tree/main/track`.
export const DOWNLOADS = [
  {
    group: 'Regulations',
    items: [
      { title: 'Technical regulations and competition rules (Seniors)', note: 'Car dimensions, scrutineering, scoring and the engineering portfolio.', type: 'PDF', url: `${REPO}/raw/main/regulations/regulations-seniors.pdf` },
      { title: 'Required parts: roll cage and helmet', note: 'The two parts every car must include.', type: 'STEP', url: '' },
      { title: 'Scrutineering gauges', note: 'Printable gauges for checking cars before racing.', type: 'STEP', url: '' },
    ],
  },
  {
    group: 'Wind tunnel software',
    items: [
      { title: 'Dragster Wind Tunnel for Mac', note: 'Test a car exported from your CAD software as a STEP file, see the airflow and predict its race time. Needs an Apple Silicon Mac with macOS 14 or later.', type: 'DMG', url: `${SOFTWARE}/releases/latest` },
      { title: 'Source code', note: 'Built on OpenFOAM. GPL-3 licence.', type: 'GitHub', url: SOFTWARE },
    ],
  },
  {
    group: 'Track and launcher',
    items: [
      { title: 'Track setup and build guide for teachers', note: 'How to build, set up and run the track.', type: 'PDF', url: '' },
      { title: 'Track surface and stand drawings', note: 'Drawings of a track section and a track stand, with a STEP model of the stand for a manufacturer.', type: 'PDF', url: `${REPO}/tree/main/track/track-build` },
      { title: 'Launcher and firing guide', note: 'Printed parts and drawings for the start mechanism.', type: 'STEP', url: `${REPO}/tree/main/track/firing-guide` },
      { title: 'Gantries and button holders', note: 'Printed parts for the start and finish.', type: 'STEP', url: '' },
      { title: 'Calibration car and chamber fit-test piece', note: 'A reference car for calibrating your track, and a test print for the cartridge chamber.', type: 'STEP', url: `${REPO}/tree/main/track/calibration` },
    ],
  },
  {
    group: 'Timing system',
    items: [
      { title: 'Arduino wiring and code', note: 'Start buttons, finish sensors and race timing.', type: 'GitHub', url: '' },
    ],
  },
  {
    group: 'Teaching resources',
    items: [
      { title: 'Lesson plans', note: 'A unit of lessons for designing and racing a car.', type: 'PDF', url: '' },
      { title: 'Aerodynamics worksheet', note: 'For use with the wind tunnel software.', type: 'PDF', url: '' },
    ],
  },
];
