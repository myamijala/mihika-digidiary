
const GALLERIES = {
  la: {
    title: 'Los Angeles',
    folder: 'la',
    photos: [
      {
        file: 'https://github.com/myamijala/mihika-digidiary/blob/main/photos/la/la-01.JPG',
        description: 'Red structure, triangular shape and modernist, against corporate buildings with low sunshine.'
      },
      {
        file: 'la-02.jpg',
        description: 'Bracelets stand in Chinatown, a variety of bracelets in red, green, and brown on vertical and horizontal displays.'
      },
      {
        file: 'la-03.jpg',
        description: 'Red lanterns against green trees next to a pagoda structure in Chinatown, elderly man watering the shorter trees.'
      },
      {
        file: 'la-04.jpg',
        description: 'Sunset in the background of LA traffic, Chinatown street sign on the right with lights of restaurants in the background, pink lights on buildings.'
      },
      {
        file: 'la-05.jpg',
        description: 'Stairs on the left side, LED sign with "COME ON UP!" with a figure of a person walking up the stairs, a woman on the right walking up stairs mirroring motion. '
      },
      {
        file: 'la-06.jpg',
        description: 'At dusk, a woman standing in front of a four-fold black board covered in shining pins and magnets, two other people standing to the right and another person to the left. '
      }
    ]
  },

  nyc: {
    title: 'New York City',
    folder: 'nyc',
    photos: [
      {
        file: 'nyc-01.jpg',
        description: 'The woman in the photo is between walking people and cars at crosswalk, buildings in the background and food cart lights on the left hand side at nighttime.'
      },
      {
        file: 'nyc-02.jpg',
        description: 'Downtown NYC at nighttime traffic toward the left side with visible street and building lights, people on the left hand side walking the direction of traffic.  '
      },
      {
        file: 'nyc-03.jpg',
        description: 'Rockefeller Center at nighttime centered with two buildings on each side, lit with pink lights, at nighttime. '
      },
      {
        file: 'nyc-04.jpg',
        description: 'People lit by pink light at nighttime, heavy on the left and right side, skating at Bryant Park with a Bank of America kiosk on the left and dimly lit buildings in the background.  '
      },
      {
        file: 'nyc-05.jpg',
        description: 'The mans face occupies the left 2/3rd of the frame, an orange background with a row of New York blue and white ornaments in the center right. '
      },
      {
        file: 'nyc-06.jpg',
        description: 'Buildings in the background, traffic at nighttime on the right side and two walking people, in bright blue and green, walking on the left hand side with street lights.'
      }
    ]
  },

  berlin: {
    title: 'Berlin',
    folder: 'berlin',
    photos: [
      {
        file: 'berlin-01.jpg',
        description: 'Marble statue of a man from the side, cherubs and women surrounding him, all in a fountain. Green trees cover the frame, with white flowered bushes in the right corner, with a man biking exactly in front of the statue. '
      },
      {
        file: 'berlin-02.jpg',
        description: 'Brandenburg gate at daytime, cloudy and blue sky in the background looking at the teal horses on top of the marble gate from a worms eye view.'
      },
      {
        file: 'berlin-03.jpg',
        description: 'Holocaust Tower room with metal faces covering the floor, person walking in the center with sunlight bleeding through the concrete background. Small windows line the center. '
      },
      {
        file: 'berlin-04.jpg',
        description: 'The beautiful with multiple apartmeents outside view with balconies and the green glass is just making it more attractive and fascinating. '
      },
      {
        file: 'berlin-05.jpg',
        description: 'Outside the Jewish Museum Berlin at daytime, small tree branches creeping into concrete structures taking up both corners of the photo. The building is centered, and contrasts the concrete slabs with modern, sleek sharp corners and angles. '
      },
      {
        file: 'berlin-06.jpg',
        description: 'Historical building with teal details, brown in color with small paintings under each arch. people and trees in the foreground, bright green, and people at the bottom facing the building. '
      }
    ]
  },

  mumbai: {
    title: 'Mumbai',
    folder: 'mumbai',
    photos: [
      {
        file: 'mumbai-01.jpg',
        description: 'Daytime outside the apartment complex, children playing in the middle surrounded by palm trees with cars lining both sides.'
      },
      {
        file: 'mumbai-02.jpg',
        description: 'Nighttime outside an outdoor shopping complex, on the left hand someone is carrying the box, rest of the frame is shoe vendors and their stands.'
      },
      {
        file: 'mumbai-03.jpg',
        description: 'Five children in the center, with dark black hair and big eyes, wearing bright greens, yellows, and pinks, showing a peace sign to the camera in a crowded street. '
      },
      {
        file: 'mumbai-04.jpg',
        description: 'Three boys sitting, taking a selfie in the right bottom corner with the Mumbai skyline above the water behind them, midday.'
      },
      {
        file: 'mumbai-05.jpg',
        description: 'Two men working in a food truck on the right-hand side, filling Dosa and folding them, wearing red uniforms and hairnets, facing the left.'
      },
      {
        file: 'mumbai-06.jpg',
        description: 'The head of Buddha lying to the left sign on a small half wheel stone structure, Chhatrapati Shivaji Maharaj Vastu Sangrahalaya in the background during sunset. Palmtrees and bright green grass surrounding. '
      }
    ]
  },

  nepal: {
    title: 'Nepal',
    folder: 'nepal',
    photos: [
      {
        file: 'nepal-01.jpg',
        description: 'Swayambhunath temple is centered in front of a blue sky, the temples eyes facing both left and right, with flags hanging from every corner of its golden arch, and white buildings taking up the foreground.  '
      },
      {
        file: 'nepal-02.jpg',
        description: 'Red stairs with people descending them, contrasted by a blue background with figures from the Patale Chhango temple in brown clay following the curvature of the stairs. '
      },
      {
        file: 'nepal-03.jpg',
        description: 'Nepali royal statue in ivory in the center, two columns in its background with two Nepali statues on either side of the center statue and a staircase on each side.'
      },
      {
        file: 'nepal-04.jpg',
        description: 'Ox standing in an open street in daylight, brown black and white in color with horns, on the lefthand side with stores closed up in the background and RedBull advertisements. Two women are eating and watching it on the right-hand side, and a woman is working at the open stand behind them.  '
      },
      {
        file: 'nepal-05.jpg',
        description: 'The corner of a busy street, sunlighted dimmed by the buildings, with country flags hanging across the top of the buildings with stores on either side, people walking to the vertical building in daylight. '
      },
      {
        file: 'nepal-06.jpg',
        description: 'Multicolored flags during sunset hanging across trees at the top of the photo, with red and golden temple arches take up the foreground with people walking between them.'
      }
    ]
  }
};

const $ = id => document.getElementById(id);

const board = $('board-screen');
const galleryScreen = $('gallery-screen');
const photo = $('gallery-photo');

let activeLocation = null;
let activeIndex = 0;
let lastSelectedNote = null;

function openGallery(key, trigger) {
  const g = GALLERIES[key];

  if (!g) return;

  activeLocation = key;
  activeIndex = 0;

  lastSelectedNote =
    trigger || document.querySelector(`[data-location="${key}"]`);

  board.hidden = true;
  galleryScreen.hidden = false;

  $('gallery-title').textContent = g.title;
  $('gallery-subtitle').textContent = g.subtitle;

  $('photo-total').textContent = String(g.photos.length).padStart(2, '0');

  renderPhoto();

  $('close-gallery').focus();
}

function closeGallery() {
  galleryScreen.hidden = true;
  board.hidden = false;

  $('description-panel').hidden = true;

  $('description-toggle').setAttribute('aria-expanded', 'false');

  if (lastSelectedNote) {
    lastSelectedNote.focus();
  }
}

function renderPhoto() {
  const g = GALLERIES[activeLocation];
  const item = g.photos[activeIndex];

  photo.src = `photos/${g.folder}/${item.file}`;
  photo.alt = `${g.title}: ${item.description}`;

  $('photo-current').textContent =
    String(activeIndex + 1).padStart(2, '0');

  $('photo-location-label').textContent =
    `${g.title.toUpperCase()} / ${String(activeIndex + 1).padStart(2, '0')}`;

  $('photo-description').textContent = item.description;
  $('description-panel-text').textContent = item.description;

  $('description-panel').hidden = true;

  $('description-toggle').setAttribute('aria-expanded', 'false');

  const dots = $('progress-dots');

  dots.replaceChildren();

  g.photos.forEach((_, i) => {
    const b = document.createElement('button');

    b.type = 'button';

    b.className = `progress-dot${i === activeIndex ? ' active' : ''}`;

    b.setAttribute(
      'aria-label',
      `Show photo ${i + 1} of ${g.photos.length}`
    );

    if (i === activeIndex) {
      b.setAttribute('aria-current', 'true');
    }

    b.addEventListener('click', () => {
      activeIndex = i;
      renderPhoto();
    });

    dots.appendChild(b);
  });
}

function movePhoto(step) {
  if (!activeLocation || galleryScreen.hidden) return;

  const n = GALLERIES[activeLocation].photos.length;

  activeIndex = (activeIndex + step + n) % n;

  renderPhoto();
}

document.querySelectorAll('.note').forEach(note => {
  note.addEventListener('click', () => {
    openGallery(note.dataset.location, note);
  });
});

$('close-gallery').addEventListener('click', closeGallery);

$('next-photo').addEventListener('click', () => {
  movePhoto(1);
});

$('previous-photo').addEventListener('click', () => {
  movePhoto(-1);
});

$('photo-stage').addEventListener('click', e => {
  if (!e.target.closest('button')) {
    movePhoto(1);
  }
});

$('description-toggle').addEventListener('click', () => {
  const panel = $('description-panel');
  const open = panel.hidden;

  panel.hidden = !open;

  $('description-toggle').setAttribute(
    'aria-expanded',
    String(open)
  );
});

document.addEventListener('keydown', e => {
  if (galleryScreen.hidden) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closeGallery();
  } else if (e.code === 'Space') {
    e.preventDefault();
    movePhoto(1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    movePhoto(1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    movePhoto(-1);
  }
});

photo.addEventListener('error', () => {
  photo.alt =
    'Photo could not be loaded. Check the filename and folder path in script.js.';
});
