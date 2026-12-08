#  Mihika's DigiDiary

## 1. Project Description

Mihika's Digi Diary is an interactive travel diary website built using HTML, CSS, and JavaScript. It presents five destinations through a bulletin board, allowing users to explore photo galleries and read descriptions of different places.

The project combines a scrapbook-inspired design with interactive features to create a personal and engaging way to explore travel memories.

## 2. Concept

The idea behind Places I Keep is to bring the feeling of a personal travel scrapbook to a website. Instead of displaying all photographs on a single page, each destination has its own note on the bulletin board.

The five destinations are Los Angeles, New York City, Berlin, Mumbai, and Nepal. Selecting a note opens its gallery, where users can explore the photographs and their descriptions.

## 3. Intended User Experience

I wanted the website to feel like browsing a personal collection of travel memories. Users can choose a destination, explore its photographs, and discover more about each image at their own pace.

The experience is designed to be simple, visual, and easy to navigate on both desktop and mobile devices. The bulletin board provides a clear starting point, while the galleries allow users to explore each destination individually.

## 4. Three Primary Interactions

### 1. Selecting a Destination

**User action:** The user clicks or taps a destination note on the bulletin board.

**Code response:** JavaScript identifies the selected destination and opens its corresponding photo gallery.

**Design purpose:** The bulletin board acts as the main navigation system and connects the visual concept with the website's functionality.

**User experience:** Users can choose where to begin and explore different destinations without navigating through a long, static page.

### 2. Browsing Photographs

**User action:** The user moves between photographs using the on-screen arrows, keyboard controls, or photo interaction.

**Code response:** JavaScript updates the displayed photograph and its related information as the user navigates.

**Design purpose:** The gallery creates a consistent way to explore photographs from different destinations.

**User experience:** Users can browse at their own pace, revisit images, and control how they move through the travel diary.

### 3. Exploring Photo Descriptions

**User action:** The user reads a photograph's description or uses the description control to access additional text.

**Code response:** JavaScript displays the description associated with the current photograph and manages the description panel.

**Design purpose:** Written descriptions add context to the photographs and support the project's storytelling approach.

**User experience:** Users can understand more about the places and moments represented in the images.

## 5. Technologies Used

- **HTML:** Defines the structure and content of the website.
- **CSS:** Controls the visual design, typography, layout, and responsive styling.
- **JavaScript:** Handles destination selection, photo navigation, and dynamic descriptions.
- **GitHub:** Stores and manages the project's source code.
- **GitHub Pages:** Publishes the website for public access.

The project uses plain HTML, CSS, and JavaScript without requiring a framework or build step.

## 6. Responsive Design Approach

The website is designed to adapt to different screen sizes while keeping the main experience consistent.

- **Flexible bulletin board:** The destination notes and board layout adapt to narrower screens so users can continue selecting destinations on mobile devices.
- **Responsive gallery:** Photographs, captions, descriptions, and navigation controls adjust to the available screen space.
- **Touch-friendly navigation:** Users can interact with the gallery using touch controls on mobile devices, alongside supported keyboard and mouse interactions.
- **Readable content:** Typography and spacing are adjusted to help keep the content clear across different viewport sizes.

The intended mobile testing range is approximately 390–430 pixels wide, alongside desktop testing.

## 7. Accessibility Decisions

Accessibility and usability are important considerations in the project.

- **Descriptive content:** Written photo descriptions provide additional context for users exploring the gallery.
- **Keyboard interaction:** Supported keyboard controls provide an alternative to mouse-based navigation.
- **Visible focus:** Focus styling helps users identify which interactive element is selected when navigating by keyboard.
- **Readable captions:** Text overlays and descriptions are styled to remain legible over photographs.
- **Reduced motion:** The website supports reduced-motion preferences for users who prefer less animation.
- **Clear navigation:** The destination notes, gallery controls, and close button provide recognizable ways to move through the experience.

These features help make the website more comfortable to use across different devices and interaction preferences.

## 8. Course Concept / Reading Connection

This project connects with **user-centered design and interaction design**.

The bulletin board gives users a clear way to choose a destination, while the gallery controls allow them to explore photographs at their own pace. The responsive layout also considers how the experience changes between desktop and mobile screens.

These decisions demonstrate how the structure and behavior of an interface can support the needs of its users.

The project can also be connected to a specific course reading or concept discussed during the semester, where relevant.

## 9. Credits

- **Project concept and development:** Mihika's DigiDiary: Travel Bulletin Board.
- **Technologies:** HTML, CSS, and JavaScript.
- **Visual assets:** Images and other assets used in the project should be credited to their original creators or sources, as applicable.
- **Development resources:** Any external tutorials, resources, or tools used should be acknowledged where appropriate.

## 10. AI Use Note

AI tools were used as a supporting resource during parts of the project development process.

**Estimated AI assistance: approximately 20% of the overall project work.** This is a self-reported estimate of the assistance received.

ChatGPT was used to assist with brainstorming, refining CSS styling ideas, organizing project documentation. AI suggestions were reviewed and adapted to the project's requirements.


## Running the Project Locally

1. Download or extract the project files.
2. Open the project folder in a code editor such as VS Code.
3. Open `index.html` in a modern browser. If needed, use the Live Server extension in VS Code.
4. Select a destination note to open its gallery.
5. Use the available controls to browse photographs.
6. Use the close button or the supported Escape key control to return to the bulletin board.

## Project Structure

The photographs are organized into folders by destination:

```text
photos/
  la/
  nyc/
  berlin/
  mumbai/
  nepal/
```

The gallery content and associated descriptions are managed in `script.js`. Image filenames and folder paths should match the actual project assets.

## Deployment

The website is intended to be published using GitHub Pages.

**Live website:** 

**Public repository:** 
