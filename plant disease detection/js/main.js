// main.js - Core application controller

document.addEventListener("DOMContentLoaded", () => {
  // --- State Variables ---
  let currentScanImage = null;
  let activeTab = "scanner";
  let scanProgressInterval = null;
  let dashboardCharts = {};
  let stats = {
    totalScans: 1424,
    accuracy: 94.8,
    healthyRatio: 64.2,
    activeAlerts: 3
  };

  // --- DOM Elements ---
  const tabButtons = document.querySelectorAll(".nav-tab");
  const tabViews = document.querySelectorAll(".tab-content");
  const uploadInput = document.getElementById("leaf-upload");
  const uploadContainer = document.getElementById("upload-dropzone");
  const scannerViewport = document.getElementById("scanner-viewport");
  const scanStage = document.getElementById("scan-stage");
  const scrawledImage = document.getElementById("scanned-leaf-image");
  const laserLine = document.getElementById("laser-line");
  const progressBarContainer = document.getElementById("progress-bar-container");
  const progressBar = document.getElementById("progress-bar");
  const consoleLogs = document.getElementById("console-logs");
  const diagnosticsPanel = document.getElementById("diagnostics-panel");
  const resetBtn = document.getElementById("reset-scan-btn");
  
  // Sample leaf cards
  const sampleCards = document.querySelectorAll(".sample-card");

  // --- Initializing Stats ---
  updateDashboardStats();

  // --- Tab Routing Management ---
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tab;
      switchTab(tabId);
    });
  });

  // Switch tabs
  function switchTab(tabId) {
    activeTab = tabId;
    tabButtons.forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    tabViews.forEach(view => {
      view.classList.toggle("active", view.id === `${tabId}-tab`);
    });

    if (tabId === "dashboard") {
      // Small timeout to allow DOM layout to settle before rendering charts
      setTimeout(renderDashboardCharts, 50);
    }
  }

  // --- Upload / Scanner Simulation ---

  // Handle Drag Over
  uploadContainer.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadContainer.classList.add("dragover");
  });

  uploadContainer.addEventListener("dragleave", () => {
    uploadContainer.classList.remove("dragover");
  });

  uploadContainer.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadContainer.classList.remove("dragover");
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleImageUpload(files[0]);
    }
  });

  // Handle Input File Upload
  uploadInput.addEventListener("change", (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleImageUpload(files[0]);
    }
  });

  // Select Sample Card
  sampleCards.forEach(card => {
    card.addEventListener("click", () => {
      const sampleId = card.dataset.sampleId;
      const sample = SAMPLE_LEAF_IMAGES.find(img => img.id === sampleId);
      
      // Update active sample highlight
      sampleCards.forEach(c => c.classList.toggle("active", c === card));
      
      if (sample) {
        loadAndScanImage(sample.url, sample.plant, sample.disease, sample.boundingBoxes);
      }
    });
  });

  // Handle Reset Scan
  resetBtn.addEventListener("click", (e) => {
    e.preventDefault();
    resetScanner();
  });

  // Reset Scanner UI
  function resetScanner() {
    // Clear intervals
    clearInterval(scanProgressInterval);
    
    // Clear boxes
    const boxes = scanStage.querySelectorAll(".bounding-box");
    boxes.forEach(b => b.remove());

    // Reset Viewport
    laserLine.style.display = "none";
    progressBarContainer.style.display = "none";
    progressBar.style.width = "0%";
    consoleLogs.innerHTML = "";
    
    scannerViewport.style.display = "none";
    diagnosticsPanel.style.display = "none";
    uploadContainer.style.display = "flex";
    
    // Clear file input value
    uploadInput.value = "";
    sampleCards.forEach(c => c.classList.remove("active"));
  }

  // File Upload Router
  function handleImageUpload(file) {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (PNG, JPG, WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target.result;
      
      // Heuristic analysis of the file name to give it a smart diagnostic
      const filename = file.name.toLowerCase();
      let plant = "tomato";
      let disease = "early_blight";
      let mockBoxes = [
        { x: 30, y: 35, w: 20, h: 20, label: "Lesion Area (42%)" }
      ];

      if (filename.includes("potato")) {
        plant = "potato";
        disease = filename.includes("healthy") ? "healthy" : "late_blight";
      } else if (filename.includes("corn") || filename.includes("maize")) {
        plant = "corn";
        disease = filename.includes("healthy") ? "healthy" : "common_rust";
      } else if (filename.includes("apple")) {
        plant = "apple";
        disease = filename.includes("healthy") ? "healthy" : "apple_scab";
      } else if (filename.includes("tomato")) {
        plant = "tomato";
        disease = filename.includes("healthy") ? "healthy" : "early_blight";
      } else {
        // Randomly select one for custom uploads
        const keys = Object.keys(PLANT_DATABASE);
        plant = keys[Math.floor(Math.random() * keys.length)];
        const diseases = Object.keys(PLANT_DATABASE[plant].diseases);
        // Exclude healthy 30% of the time, make it unhealthy mostly for demonstration
        disease = diseases[Math.floor(Math.random() * diseases.length)];
      }

      // If healthy, clear bounding boxes
      if (disease === "healthy") {
        mockBoxes = [];
      } else if (mockBoxes.length > 0) {
        mockBoxes[0].label = `${PLANT_DATABASE[plant].diseases[disease].name} Spot (76%)`;
      }

      loadAndScanImage(imageUrl, plant, disease, mockBoxes);
    };
    reader.readAsDataURL(file);
  }

  // Load and scan image
  function loadAndScanImage(imageUrl, plant, disease, boundingBoxes) {
    // Switch visibility
    uploadContainer.style.display = "none";
    scannerViewport.style.display = "flex";
    diagnosticsPanel.style.display = "none";
    
    scrawledImage.src = imageUrl;
    
    // Clear boxes
    const boxes = scanStage.querySelectorAll(".bounding-box");
    boxes.forEach(b => b.remove());

    // Start Simulation Process
    runScannerSimulation(plant, disease, boundingBoxes);
  }

  // Scanner Simulator Engine
  function runScannerSimulation(plant, disease, boundingBoxes) {
    laserLine.style.display = "block";
    progressBarContainer.style.display = "block";
    progressBar.style.width = "0%";
    consoleLogs.innerHTML = "";
    
    const steps = [
      { prg: 10, text: "Initializing diagnostic scanning systems...", type: "system" },
      { prg: 22, text: "Image dimensions loaded. Running RGB pixel histograms...", type: "info" },
      { prg: 38, text: "Extracting leaf contour boundary lines. Splitting color channels...", type: "info" },
      { prg: 55, text: `Analyzing plant species: Detected Solanaceae/Gramineae phenotype characteristics...`, type: "info" },
      { prg: 68, text: `Plant taxonomy confirmed: ${PLANT_DATABASE[plant].name}`, type: "success" },
      { prg: 80, text: "Comparing lesion clusters against trained agricultural weights...", type: "info" },
      { prg: 90, text: "Bounding boxes generated. Compiling confidence indexes...", type: "info" },
      { prg: 100, text: "Diagnosis successfully completed.", type: "success" }
    ];

    let currentStepIdx = 0;
    let currentPercent = 0;

    // Output logs and animate progress bar
    scanProgressInterval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        const step = steps[currentStepIdx];
        
        if (currentPercent >= step.prg) {
          addLogLine(step.text, step.type);
          currentStepIdx++;
        }
      }
      
      if (currentPercent < 100) {
        currentPercent += 2;
        progressBar.style.width = `${currentPercent}%`;
      } else {
        clearInterval(scanProgressInterval);
        setTimeout(() => {
          laserLine.style.display = "none";
          renderBoundingBoxes(boundingBoxes, disease === "healthy");
          showDiagnosisReport(plant, disease);
          
          // Increment scan stat count
          stats.totalScans++;
          if (disease !== "healthy") {
            stats.activeAlerts = Math.min(10, stats.activeAlerts + 1);
          }
          updateDashboardStats();
        }, 600);
      }
    }, 60);
  }

  // Write a single console log line
  function addLogLine(text, type) {
    const line = document.createElement("div");
    line.className = `log-line ${type || ''}`;
    
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    
    line.innerHTML = `<span style="color: var(--text-muted); font-size:0.75rem;">[${timeStr}]</span> ${text}`;
    consoleLogs.appendChild(line);
    consoleLogs.scrollTop = consoleLogs.scrollHeight;
  }

  // Draw Bounding Boxes dynamically
  function renderBoundingBoxes(boxes, isHealthy) {
    boxes.forEach(box => {
      const el = document.createElement("div");
      el.className = `bounding-box ${isHealthy ? 'healthy-box' : ''}`;
      el.style.left = `${box.x}%`;
      el.style.top = `${box.y}%`;
      el.style.width = `${box.w}%`;
      el.style.height = `${box.h}%`;
      
      const tag = document.createElement("span");
      tag.className = "bounding-box-tag";
      tag.innerText = box.label;
      
      el.appendChild(tag);
      scanStage.appendChild(el);
    });
  }

  // Populate Diagnostics Panel
  function showDiagnosisReport(plant, diseaseKey) {
    const plantInfo = PLANT_DATABASE[plant];
    const disease = plantInfo.diseases[diseaseKey];
    
    diagnosticsPanel.style.display = "flex";
    
    // Set text contents
    document.getElementById("diag-plant-name").innerText = plantInfo.name;
    
    const nameEl = document.getElementById("diag-disease-name");
    nameEl.innerText = disease.name;
    if (diseaseKey === "healthy") {
      nameEl.style.color = "var(--primary)";
    } else {
      nameEl.style.color = "var(--danger)";
    }

    document.getElementById("diag-scientific-name").innerText = disease.scientificName !== "N/A" 
      ? `(${disease.scientificName})` 
      : "";
      
    // Severity Badge
    const badge = document.getElementById("diag-severity-badge");
    badge.className = `severity-badge ${disease.severity.toLowerCase()}`;
    badge.innerText = `Severity: ${disease.severity}`;
    
    // Symptoms List
    const symptomsList = document.getElementById("diag-symptoms-list");
    symptomsList.innerHTML = "";
    disease.symptoms.forEach(sym => {
      const li = document.createElement("li");
      li.innerText = sym;
      symptomsList.appendChild(li);
    });
    
    // Prevention List
    const preventionList = document.getElementById("diag-prevention-list");
    preventionList.innerHTML = "";
    disease.prevention.forEach(prev => {
      const li = document.createElement("li");
      li.innerText = prev;
      preventionList.appendChild(li);
    });
    
    // Remedies
    const organicRemedies = document.getElementById("diag-organic-remedies");
    organicRemedies.innerHTML = "";
    disease.organic.forEach(o => {
      const div = document.createElement("div");
      div.innerText = o;
      organicRemedies.appendChild(div);
    });
    
    const chemicalRemedies = document.getElementById("diag-chemical-remedies");
    chemicalRemedies.innerHTML = "";
    disease.chemical.forEach(c => {
      const div = document.createElement("div");
      div.innerText = c;
      chemicalRemedies.appendChild(div);
    });

    // Scroll diagnostics into view smoothly
    diagnosticsPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Update Hero Statistics values
  function updateDashboardStats() {
    document.getElementById("stat-total-scans").innerText = stats.totalScans.toLocaleString();
    document.getElementById("stat-accuracy").innerText = `${stats.accuracy}%`;
    document.getElementById("stat-healthy-ratio").innerText = `${stats.healthyRatio}%`;
    document.getElementById("stat-active-alerts").innerText = stats.activeAlerts;
  }

  // --- Chart.js Integrations ---
  function renderDashboardCharts() {
    // Check if Chart.js is loaded
    if (typeof Chart === "undefined") {
      console.warn("Chart.js library not loaded yet.");
      return;
    }

    const months = MOCK_ANALYTICS_DATA.months;

    // 1. Detection Trends Line Chart
    const trendCtx = document.getElementById("detection-trend-chart");
    if (trendCtx) {
      if (dashboardCharts.trend) {
        dashboardCharts.trend.destroy();
      }
      dashboardCharts.trend = new Chart(trendCtx, {
        type: "line",
        data: {
          labels: months,
          datasets: [
            {
              label: "Tomato",
              data: MOCK_ANALYTICS_DATA.plantDetections.tomato,
              borderColor: "#10b981",
              backgroundColor: "rgba(16, 185, 129, 0.05)",
              borderWidth: 2,
              tension: 0.35,
              fill: true
            },
            {
              label: "Potato",
              data: MOCK_ANALYTICS_DATA.plantDetections.potato,
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59, 130, 246, 0.05)",
              borderWidth: 2,
              tension: 0.35,
              fill: true
            },
            {
              label: "Corn",
              data: MOCK_ANALYTICS_DATA.plantDetections.corn,
              borderColor: "#f59e0b",
              backgroundColor: "rgba(245, 158, 11, 0.05)",
              borderWidth: 2,
              tension: 0.35,
              fill: true
            },
            {
              label: "Apple",
              data: MOCK_ANALYTICS_DATA.plantDetections.apple,
              borderColor: "#ec4899",
              backgroundColor: "rgba(236, 72, 153, 0.05)",
              borderWidth: 2,
              tension: 0.35,
              fill: true
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: "#94a3b8", font: { family: "Outfit" } }
            }
          },
          scales: {
            x: {
              grid: { color: "rgba(255,255,255,0.03)" },
              ticks: { color: "#94a3b8", font: { family: "Outfit" } }
            },
            y: {
              grid: { color: "rgba(255,255,255,0.03)" },
              ticks: { color: "#94a3b8", font: { family: "Outfit" } }
            }
          }
        }
      });
    }

    // 2. Outbreak Type Distribution (Pie/Doughnut Chart)
    const distCtx = document.getElementById("disease-dist-chart");
    if (distCtx) {
      if (dashboardCharts.dist) {
        dashboardCharts.dist.destroy();
      }
      dashboardCharts.dist = new Chart(distCtx, {
        type: "doughnut",
        data: {
          labels: MOCK_ANALYTICS_DATA.diseaseDistribution.labels,
          datasets: [{
            data: MOCK_ANALYTICS_DATA.diseaseDistribution.values,
            backgroundColor: [
              "rgba(245, 158, 11, 0.8)", // Fungal (Yellow)
              "rgba(239, 68, 68, 0.8)",  // Blight (Red)
              "rgba(6, 182, 212, 0.8)",  // Bacterial/Viral (Cyan)
              "rgba(139, 92, 246, 0.8)", // Nutrient (Purple)
              "rgba(16, 185, 129, 0.8)"  // Healthy (Green)
            ],
            borderColor: "rgba(15, 23, 42, 0.8)",
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "right",
              labels: { color: "#94a3b8", font: { family: "Outfit" } }
            }
          }
        }
      });
    }

    // 3. Outbreak Severity Trends (Stacked Bar Chart)
    const severityCtx = document.getElementById("severity-trend-chart");
    if (severityCtx) {
      if (dashboardCharts.severity) {
        dashboardCharts.severity.destroy();
      }
      dashboardCharts.severity = new Chart(severityCtx, {
        type: "bar",
        data: {
          labels: months,
          datasets: [
            {
              label: "Low Severity",
              data: MOCK_ANALYTICS_DATA.monthlyOutbreakSeverity.low,
              backgroundColor: "rgba(16, 185, 129, 0.7)"
            },
            {
              label: "Moderate Severity",
              data: MOCK_ANALYTICS_DATA.monthlyOutbreakSeverity.moderate,
              backgroundColor: "rgba(245, 158, 11, 0.7)"
            },
            {
              label: "High Severity",
              data: MOCK_ANALYTICS_DATA.monthlyOutbreakSeverity.high,
              backgroundColor: "rgba(239, 68, 68, 0.7)"
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: "#94a3b8", font: { family: "Outfit" } }
            }
          },
          scales: {
            x: {
              stacked: true,
              grid: { color: "rgba(255,255,255,0.03)" },
              ticks: { color: "#94a3b8", font: { family: "Outfit" } }
            },
            y: {
              stacked: true,
              grid: { color: "rgba(255,255,255,0.03)" },
              ticks: { color: "#94a3b8", font: { family: "Outfit" } }
            }
          }
        }
      });
    }

    // 4. Load Top Diseases Table
    const tableBody = document.getElementById("top-diseases-table-body");
    if (tableBody && tableBody.children.length === 0) {
      MOCK_ANALYTICS_DATA.topDiseases.forEach(dis => {
        const row = document.createElement("tr");
        
        let trendIcon = "→";
        if (dis.trend === "up") trendIcon = "▲";
        if (dis.trend === "down") trendIcon = "▼";

        row.innerHTML = `
          <td>${dis.name}</td>
          <td>${dis.plant}</td>
          <td style="font-family: var(--font-mono); font-weight:600;">${dis.count}</td>
          <td><span class="trend-badge ${dis.trend}">${trendIcon} ${dis.trend.toUpperCase()}</span></td>
        `;
        tableBody.appendChild(row);
      });
    }
  }

  // --- Library Filtering & Rendering ---
  const searchInput = document.getElementById("library-search");
  const filterPills = document.querySelectorAll(".filter-pill");
  const libraryGrid = document.getElementById("library-grid");
  let activeLibraryFilter = "all";

  // Initial Library Render
  renderLibrary();

  // Search filter keyup
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderLibrary();
    });
  }

  // Filter Pills Click
  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeLibraryFilter = pill.dataset.filter;
      renderLibrary();
    });
  });

  // Render Library Cards
  function renderLibrary() {
    if (!libraryGrid) return;
    
    libraryGrid.innerHTML = "";
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    
    // Gather all diseases across all plants
    let list = [];
    Object.keys(PLANT_DATABASE).forEach(plantKey => {
      const plant = PLANT_DATABASE[plantKey];
      
      // Filter out plantKey if pill filter is set
      if (activeLibraryFilter !== "all" && activeLibraryFilter !== plantKey) {
        return;
      }
      
      Object.keys(plant.diseases).forEach(diseaseKey => {
        const dis = plant.diseases[diseaseKey];
        
        // Search text matching
        const matchesQuery = dis.name.toLowerCase().includes(query) || 
                             dis.scientificName.toLowerCase().includes(query) ||
                             dis.type.toLowerCase().includes(query) ||
                             plant.name.toLowerCase().includes(query);
                             
        if (matchesQuery) {
          // Find a sample image URL from sample leaf list or use fallback
          let sampleImg = "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=400&q=80"; // standard green forest leaf
          const foundSample = SAMPLE_LEAF_IMAGES.find(img => img.plant === plantKey && img.disease === diseaseKey);
          if (foundSample) {
            sampleImg = foundSample.url;
          }
          
          list.push({
            plantKey,
            diseaseKey,
            plantName: plant.name,
            name: dis.name,
            scientificName: dis.scientificName,
            type: dis.type,
            severity: dis.severity,
            symptoms: dis.symptoms,
            organic: dis.organic,
            chemical: dis.chemical,
            prevention: dis.prevention,
            image: sampleImg
          });
        }
      });
    });

    if (list.length === 0) {
      libraryGrid.innerHTML = `
        <div style="grid-column: span 3; text-align: center; padding: 4rem; color: var(--text-secondary);">
          <p style="font-size: 1.2rem; margin-bottom: 0.5rem;">No matching plant diseases found</p>
          <p style="font-size: 0.88rem; color: var(--text-muted);">Try searching for a different keyword or checking your spelling.</p>
        </div>
      `;
      return;
    }

    list.forEach(item => {
      const card = document.createElement("div");
      card.className = "library-card";
      
      const badgeClass = item.type.toLowerCase().split(' ')[0]; // oomycete, healthy, fungal

      card.innerHTML = `
        <div class="library-card-header">
          <img class="library-card-image" src="${item.image}" alt="${item.name}">
          <span class="library-badge ${badgeClass}">${item.type}</span>
        </div>
        <div class="library-card-body">
          <div class="library-card-meta">
            <h4>${item.name}</h4>
            <div class="library-card-scientific">${item.scientificName !== "N/A" ? item.scientificName : ""}</div>
          </div>
          <p class="library-card-desc">${item.symptoms[0]}. Severity index is ${item.severity}.</p>
          <div class="library-card-footer">
            <span class="library-plant-origin">${item.plantName.split(' ')[0]}</span>
            <button class="library-view-more" data-plant="${item.plantKey}" data-disease="${item.diseaseKey}">
              View Remedies 
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>
      `;
      
      libraryGrid.appendChild(card);
    });

    // View remedies click binding
    document.querySelectorAll(".library-view-more").forEach(btn => {
      btn.addEventListener("click", () => {
        const pKey = btn.dataset.plant;
        const dKey = btn.dataset.disease;
        openLibraryDetailModal(pKey, dKey);
      });
    });
  }

  // --- Library Detailed Modal Overlay ---
  const modalOverlay = document.getElementById("library-detail-modal");
  const modalBody = document.getElementById("modal-details-body");
  const modalClose = document.getElementById("modal-close-btn");

  if (modalClose) {
    modalClose.addEventListener("click", () => {
      modalOverlay.style.display = "none";
    });
  }

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.style.display = "none";
    }
  });

  function openLibraryDetailModal(plantKey, diseaseKey) {
    const plant = PLANT_DATABASE[plantKey];
    const dis = plant.diseases[diseaseKey];
    
    modalBody.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="severity-badge ${dis.severity.toLowerCase()}" style="float: right; margin-top: 5px;">Severity: ${dis.severity}</span>
        <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.2rem;">${dis.name}</h2>
        <div style="font-style: italic; color: var(--text-secondary); margin-bottom: 0.2rem;">${dis.scientificName !== "N/A" ? dis.scientificName : ""}</div>
        <div style="color: var(--primary); font-size: 0.85rem; text-transform: uppercase; font-weight:600; letter-spacing:1px;">Host Plant: ${plant.name}</div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 1.5rem; margin-bottom: 1.5rem;">
        <div>
          <h4 style="font-size:1rem; font-weight:700; margin-bottom:0.75rem; color: var(--text-primary);">Leaf Symptoms</h4>
          <ul style="list-style: none; padding: 0; display:flex; flex-direction:column; gap:0.5rem;">
            ${dis.symptoms.map(s => `<li style="position:relative; padding-left:1.25rem; font-size:0.88rem; color:var(--text-secondary);"><span style="position:absolute; left:0; color:var(--primary);">•</span>${s}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h4 style="font-size:1rem; font-weight:700; margin-bottom:0.75rem; color: var(--text-primary);">Preventative Control</h4>
          <ul style="list-style: none; padding: 0; display:flex; flex-direction:column; gap:0.5rem;">
            ${dis.prevention.map(p => `<li style="position:relative; padding-left:1.25rem; font-size:0.88rem; color:var(--text-secondary);"><span style="position:absolute; left:0; color:var(--primary);">•</span>${p}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:1.25rem; border-top:1px solid rgba(255,255,255,0.08); padding-top:1.5rem;">
        <div>
          <h5 style="font-weight:700; font-size:0.95rem; margin-bottom:0.5rem;">Organic Remedies</h5>
          <div style="background:rgba(16, 185, 129, 0.04); border:1px solid rgba(16, 185, 129, 0.1); border-radius:8px; padding:1rem; font-size:0.88rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:0.5rem;">
            ${dis.organic.map(o => `<div>${o}</div>`).join('')}
          </div>
        </div>
        <div>
          <h5 style="font-weight:700; font-size:0.95rem; margin-bottom:0.5rem;">Chemical / Preventive Treatments</h5>
          <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.04); border-radius:8px; padding:1rem; font-size:0.88rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:0.5rem;">
            ${dis.chemical.map(c => `<div>${c}</div>`).join('')}
          </div>
        </div>
      </div>
    `;
    
    modalOverlay.style.display = "flex";
  }

});
