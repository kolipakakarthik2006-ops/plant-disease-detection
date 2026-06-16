# System Documentation: PhytoScan AI

## 1. Executive Summary
The **Plant Disease Detection and Analytics Platform (PhytoScan AI)** is designed to assist agriculturalists in identifying crop diseases and understanding regional crop vulnerability patterns.

By combining:
- A responsive, animated leaf diagnostic interface.
- A fully client-side image analyzer.
- Dynamic data dashboards.
- Detailed organic, chemical, and preventive treatment options.

The system serves as a powerful coding, design, and analytics dashboard.

---

## 2. Technical Architecture
The application is structured as a single-page application (SPA) running entirely client-side. This ensures zero hosting requirements, fast page loading, and absolute user privacy.

```mermaid
graph TD
    A[index.html APP SHELL] --> B[Router & Layout Managers]
    B --> C[Foliage Scanner Tab]
    B --> D[Analytics Dashboard Tab]
    B --> E[Pathology Library Tab]
    
    F[js/data.js DATABASE] --> G[js/main.js CONTROLLER]
    G -->|Populates| C
    G -->|Feeds data into Chart.js| D
    G -->|Filters list view| E
    
    H[data/disease_trends.csv] -.-> I[research/analysis_notebook.ipynb]
```

### Components Overview
1. **App Shell (`index.html`)**: Semantic HTML markup containing navigation triggers, hidden view containers, scanning viewport stage, and pop-up details modal.
2. **Design System (`styles.css`)**: Dark Obsidian styling utilizing CSS variables, responsive grid grids, backdrop blurring (`backdrop-filter: blur()`), bounding-box styling, and linear sweep scanning line transitions.
3. **Database (`js/data.js`)**: Static JSON structure cataloging host plants, pathologies, scientific naming conventions, severity indexes, organic remedies, and preset sample coordinates.
4. **App Controller (`js/main.js`)**: Coordinates the upload actions, triggers the console log time delays, appends percentages to bounding boxes, compiles ChartJS configurations, and queries search text inputs.

---

## 3. Code Walkthrough

### Leaf Scan Animation Timeline
When a leaf image is loaded (either via custom upload or selection from the sample bar), the following actions take place in `js/main.js`:

```
[Start Scan] -> Show Viewport -> Start Laser Line Sweep -> Output Step Logs to Console
     |
     v
[Progress Bar 0% to 100%] -> Draw dashed absolute bounding boxes over leaves
     |
     v
Reveal Diagnostics Panel -> Populate Remedies -> Scroll Report into view
```

### CSS Design Features
- **Glassmorphism Base**:
  ```css
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(16px);
  ```
- **Laser Scan Line Sweep**:
  ```css
  animation: laser-sweep 2s ease-in-out infinite;
  ```
- **Responsive Grids**:
  Utilizes standard grid fractions (`grid-template-columns: repeat(auto-fill, minmax(320px, 1fr))`) to wrap cards beautifully on smartphones, tablets, and wide screens.

---

## 4. Data Science Logs Analysis
To demonstrate quantitative analytics pipelines, the platform contains historical datasets:
- **`data/disease_trends.csv`**: Logs 1,000 crop scans including temperature, humidity, and location metadata.
- **`research/analysis_notebook.ipynb`**: Demonstrates:
  1. Data loading via `pandas`.
  2. Species distribution histograms with `seaborn`.
  3. Temperature vs Humidity scatterplots mapping pathogen clusters.
  4. CNN training layout utilizing transfer learning with `MobileNetV2` to extract high-level leaf features.

---

## 5. Deployment and Verification
To run the project locally:
1. Double-click the `index.html` file to launch it directly in your web browser, or serve it using a local server (e.g., Python's `http.server` or VS Code Live Server).
2. Click on any **Sample Leaf** to verify the simulated scanner, console terminal, and diagnostics reports.
3. Go to the **Analytics Dashboard** tab to confirm Chart.js paints the line, bar, and doughnut graphs.
4. Open the **Disease Library** tab and type "Tomato" or "Rust" into the search bar to test card filtering.
