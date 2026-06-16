// Plant Disease Detection System Database
// Fills out the knowledge library and analytics dashboard

const PLANT_DATABASE = {
  "tomato": {
    "name": "Tomato (Solanum lycopersicum)",
    "diseases": {
      "healthy": {
        "name": "Healthy Tomato",
        "scientificName": "N/A",
        "type": "Healthy",
        "symptoms": [
          "Vibrant green leaves with no spots or discoloration",
          "Strong, upright stems",
          "Turgid foliage, indicating adequate hydration",
          "Clean development of yellow blossoms or red fruit"
        ],
        "severity": "Low",
        "organic": [
          "Maintain regular watering at the base of the plant.",
          "Apply organic compost or well-rotted manure to feed the soil."
        ],
        "chemical": [
          "None required. Maintain natural soil balance."
        ],
        "prevention": [
          "Practice crop rotation every 3 years.",
          "Ensure spacing of at least 24 inches between plants for proper airflow.",
          "Mulch around the base to prevent soil splashback."
        ]
      },
      "early_blight": {
        "name": "Early Blight",
        "scientificName": "Alternaria solani",
        "type": "Fungal",
        "symptoms": [
          "Concentric rings or 'target-like' dark brown spots on older leaves",
          "Yellowing surrounding leaf lesions",
          "Lower leaves dropping off prematurely",
          "Dark, sunken lesions on stems near the soil line"
        ],
        "severity": "Moderate",
        "organic": [
          "Prune lower leaves (up to 12-18 inches from ground) to reduce soil contact.",
          "Apply organic copper fungicide or Bacillus subtilis early in the season.",
          "Spray neem oil or baking soda solution to inhibit fungal growth."
        ],
        "chemical": [
          "Apply Chlorothalonil or Mancozeb sprays at the first sign of disease, repeating every 7-10 days."
        ],
        "prevention": [
          "Water using drip irrigation to keep foliage dry.",
          "Rotate crops out of Solanaceae family for at least two years.",
          "Sterilize tools after working on infected plants."
        ]
      },
      "late_blight": {
        "name": "Late Blight",
        "scientificName": "Phytophthora infestans",
        "type": "Oomycete",
        "symptoms": [
          "Large, irregular water-soaked dark green/brown lesions on leaves",
          "White, fuzzy growth on the undersides of leaves in wet weather",
          "Large, greasy-looking, golden-brown spots on green fruit",
          "Rapid rotting and collapse of entire plant within days"
        ],
        "severity": "High",
        "organic": [
          "Destroy and discard infected plant material (do not compost).",
          "Use copper-based organic fungicides preemptively when humidity is high."
        ],
        "chemical": [
          "Spray protectant fungicides containing Chlorothalonil, Copper Hydroxide, or Mancozeb immediately upon local weather warnings."
        ],
        "prevention": [
          "Plant resistant cultivars (e.g., Mountain Merit, Defiant).",
          "Avoid overhead sprinkling; water leaves only early in morning.",
          "Keep air movement high by weeding around crops."
        ]
      }
    }
  },
  "potato": {
    "name": "Potato (Solanum tuberosum)",
    "diseases": {
      "healthy": {
        "name": "Healthy Potato",
        "scientificName": "N/A",
        "type": "Healthy",
        "symptoms": [
          "Lush green bushy foliage",
          "No spots, wilting, or yellowing on stems or leaves",
          "Firm, sturdy stems"
        ],
        "severity": "Low",
        "organic": [
          "Ensure balanced soil organic matter.",
          "Maintain deep hilling to protect developing tubers."
        ],
        "chemical": [
          "None required."
        ],
        "prevention": [
          "Plant certified disease-free seed potatoes.",
          "Ensure loose, well-draining sandy loam soil."
        ]
      },
      "early_blight": {
        "name": "Early Blight",
        "scientificName": "Alternaria solani",
        "type": "Fungal",
        "symptoms": [
          "Small, dark brown spots showing concentric rings (target pattern) on lower leaves",
          "Leaves turn yellow, dry up, and hang down on the stem",
          "Dark, dry, and leathery shallow decay on tubers"
        ],
        "severity": "Moderate",
        "organic": [
          "Apply sulfur or copper sprays if the weather forecast is humid and warm.",
          "Provide adequate nitrogen fertilization to maintain vine vigor."
        ],
        "chemical": [
          "Apply preventive fungicides containing Chlorothalonil or Mancozeb."
        ],
        "prevention": [
          "Practice crop rotation.",
          "Avoid bruising tubers during harvest, which allows fungal spores to enter."
        ]
      },
      "late_blight": {
        "name": "Late Blight",
        "scientificName": "Phytophthora infestans",
        "type": "Oomycete",
        "symptoms": [
          "Pale green, water-soaked spots on leaves expanding rapidly into dark brown lesions",
          "White moldy growth on leaf margins under moist conditions",
          "Reddish-brown, dry, granular rot extending into the tuber flesh"
        ],
        "severity": "High",
        "organic": [
          "Uproot and destroy the entire crop if late blight is widespread.",
          "Apply liquid copper sprays as a preventive protectant."
        ],
        "chemical": [
          "Treat with systemic fungicides (such as Metalaxyl or Mefenoxam) to manage early infections, though resistance can occur."
        ],
        "prevention": [
          "Hill soil around potatoes deep to prevent spores washing down to tubers.",
          "Harvest only after vines have been dead for 2 weeks to ensure skin set."
        ]
      }
    }
  },
  "corn": {
    "name": "Corn / Maize (Zea mays)",
    "diseases": {
      "healthy": {
        "name": "Healthy Corn",
        "scientificName": "N/A",
        "type": "Healthy",
        "symptoms": [
          "Vibrant green, long ribbon-like leaves",
          "Thick, sturdy central stalks with no boring holes",
          "Strong root anchorage (brace roots)"
        ],
        "severity": "Low",
        "organic": [
          "Amend soil with compost to supply high nitrogen.",
          "Ensure consistent soil moisture."
        ],
        "chemical": [
          "None."
        ],
        "prevention": [
          "Incorporate crop residues into soil post-harvest to speed up decomposition.",
          "Use nitrogen-fixing cover crops in the off-season."
        ]
      },
      "common_rust": {
        "name": "Common Rust",
        "scientificName": "Puccinia sorghi",
        "type": "Fungal",
        "symptoms": [
          "Elongated golden-brown to cinnamon-brown pustules on both leaf surfaces",
          "Pustules rupture to release powdery spores that rub off easily",
          "Leaves turn yellow and dry up when infection is severe"
        ],
        "severity": "Moderate",
        "organic": [
          "Apply neem oil or sulfur powder to leaves in high-risk conditions.",
          "Destruction of wild Oxalis (wood sorrel) species near corn fields (it is an alternate host)."
        ],
        "chemical": [
          "Fungicides (Pyraclostrobin or Azoxystrobin) are effective but rarely economical unless crop yield value is high."
        ],
        "prevention": [
          "Plant resistant hybrids (the most effective control method).",
          "Plant early in the season to avoid peak spore loads."
        ]
      },
      "northern_leaf_blight": {
        "name": "Northern Corn Leaf Blight",
        "scientificName": "Exserohilum turcicum",
        "type": "Fungal",
        "symptoms": [
          "Long, cigar-shaped, grayish-green to tan lesions (1-6 inches long)",
          "Lesions start on lower leaves and progress upwards",
          "Fuzzy dark dustings of fungal spores within mature lesions during damp conditions"
        ],
        "severity": "High",
        "organic": [
          "Thoroughly plow down crop residue after harvest.",
          "Rotate out of corn for 1-2 years to reduce spore survival."
        ],
        "chemical": [
          "Apply triazole or strobilurin-based fungicides if lesions appear before silking stage."
        ],
        "prevention": [
          "Select hybrids with high resistance scores.",
          "Maintain good drainage to reduce humidity in the crop canopy."
        ]
      }
    }
  },
  "apple": {
    "name": "Apple (Malus domestica)",
    "diseases": {
      "healthy": {
        "name": "Healthy Apple",
        "scientificName": "N/A",
        "type": "Healthy",
        "symptoms": [
          "Clean, oval green leaves with serrated margins",
          "Smooth, healthy bark on branches",
          "Crisp, clear skin on fruit without pitting or spots"
        ],
        "severity": "Low",
        "organic": [
          "Apply spring compost mulch around the tree drip line.",
          "Prune tree in winter to maintain open canopy."
        ],
        "chemical": [
          "None required."
        ],
        "prevention": [
          "Maintain pruning schedules.",
          "Clear fallen orchard leaves in autumn."
        ]
      },
      "apple_scab": {
        "name": "Apple Scab",
        "scientificName": "Venturia inaequalis",
        "type": "Fungal",
        "symptoms": [
          "Olive-green, velvety spots on leaves that turn dark brown to black",
          "Puckering, curling, and premature dropping of infected leaves",
          "Sunken, corky brown scabby spots on fruit, which may crack"
        ],
        "severity": "Moderate",
        "organic": [
          "Spray liquid sulfur, lime-sulfur, or copper fungicides at green tip and petal fall stages.",
          "Compost or shred leaves in autumn to disrupt the overwintering cycle."
        ],
        "chemical": [
          "Apply preventive fungicides (e.g., Captan or Myclobutanil) starting at bud break until dry summer conditions."
        ],
        "prevention": [
          "Plant scab-resistant cultivars (e.g., Liberty, Freedom, Enterprise).",
          "Space trees to maximize sunlight and rapid leaf drying after rain."
        ]
      },
      "cedar_apple_rust": {
        "name": "Cedar Apple Rust",
        "scientificName": "Gymnosporangium juniperi-virginianae",
        "type": "Fungal",
        "symptoms": [
          "Bright yellow-orange spots (rust colored) on the upper surface of leaves",
          "Tiny black dots (pycnia) inside the orange spots",
          "Tube-like projections (aecia) on the leaf underside, releasing orange spores",
          "Raised orange circles on fruit"
        ],
        "severity": "Moderate",
        "organic": [
          "Remove nearby Juniper/Red Cedar trees within a 1-mile radius (alternate host).",
          "Prune and destroy rust galls on junipers in late winter."
        ],
        "chemical": [
          "Apply fungicides containing Myclobutanil or Chlorothalonil from bud break until petal fall."
        ],
        "prevention": [
          "Choose rust-resistant varieties.",
          "Apply preventive neem oil sprays early in the wet spring seasons."
        ]
      }
    }
  }
};

// Simulated historic scanner data over the last 6 months
const MOCK_ANALYTICS_DATA = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  plantDetections: {
    tomato: [120, 145, 190, 240, 310, 280],
    potato: [85, 95, 110, 150, 185, 160],
    corn: [60, 80, 115, 170, 210, 290],
    apple: [40, 50, 75, 130, 160, 140]
  },
  diseaseDistribution: {
    labels: ["Fungal", "Oomycete (Blight)", "Bacterial / Viral", "Nutrient Deficiency", "Healthy"],
    values: [42, 28, 12, 8, 10]
  },
  monthlyOutbreakSeverity: {
    low: [80, 95, 120, 110, 145, 150],
    moderate: [120, 150, 180, 260, 310, 290],
    high: [40, 60, 70, 120, 180, 170]
  },
  topDiseases: [
    { name: "Late Blight (Oomycete)", count: 284, trend: "up", plant: "Potato / Tomato" },
    { name: "Early Blight (Fungal)", count: 212, trend: "stable", plant: "Tomato / Potato" },
    { name: "Common Rust (Fungal)", count: 185, trend: "up", plant: "Corn" },
    { name: "Apple Scab (Fungal)", count: 130, trend: "down", plant: "Apple" }
  ]
};

// Sample Images available for the user to select and test
const SAMPLE_LEAF_IMAGES = [
  {
    id: "sample_tomato_early_blight",
    name: "Tomato - Early Blight",
    plant: "tomato",
    disease: "early_blight",
    url: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=400&q=80", // Leaf with yellow/brown spots
    boundingBoxes: [
      { x: 25, y: 30, w: 20, h: 18, label: "Necrotic Lesion (23%)" },
      { x: 55, y: 45, w: 15, h: 15, label: "Chlorotic Margin (45%)" },
      { x: 40, y: 70, w: 25, h: 20, label: "Target Spot (34%)" }
    ]
  },
  {
    id: "sample_tomato_healthy",
    name: "Tomato - Healthy Leaf",
    plant: "tomato",
    disease: "healthy",
    url: "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=400&q=80", // Clean tomato leaves
    boundingBoxes: []
  },
  {
    id: "sample_potato_late_blight",
    name: "Potato - Late Blight",
    plant: "potato",
    disease: "late_blight",
    url: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=400&q=80", // Infected potato foliage
    boundingBoxes: [
      { x: 15, y: 20, w: 45, h: 40, label: "Water-soaked lesion (65%)" },
      { x: 60, y: 55, w: 30, h: 25, label: "Late stage rot (80%)" }
    ]
  },
  {
    id: "sample_corn_rust",
    name: "Corn - Common Rust",
    plant: "corn",
    disease: "common_rust",
    url: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80", // Yellow-orange textured field/foliage
    boundingBoxes: [
      { x: 30, y: 10, w: 12, h: 60, label: "Rust Pustules (72%)" },
      { x: 55, y: 25, w: 10, h: 50, label: "Spore Ruptures (68%)" }
    ]
  },
  {
    id: "sample_apple_scab",
    name: "Apple - Apple Scab",
    plant: "apple",
    disease: "apple_scab",
    url: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80", // Apple branch / spotted leaves
    boundingBoxes: [
      { x: 45, y: 35, w: 15, h: 15, label: "Velvety Spot (55%)" },
      { x: 20, y: 50, w: 22, h: 22, label: "Scab Scar (62%)" }
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PLANT_DATABASE, MOCK_ANALYTICS_DATA, SAMPLE_LEAF_IMAGES };
}
