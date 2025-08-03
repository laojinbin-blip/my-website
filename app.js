// Application data with failure modes
const testData = {
  "old_design": {
    "peak_torque_max": 10,
    "peak_torque_min": 8,
    "peak_torque_mean": 8.75,
    "peak_torque_std": 0.70,
    "peak_rotation_mean": 14.03,
    "peak_rotation_std": 2.33,
    "samples": {
      "S1": {"peak_torque": 9, "peak_rotation": 18.5, "failure_mode": "拉桿滑牙"},
      "S2": {"peak_torque": 9, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S3": {"peak_torque": 8, "peak_rotation": 13.0, "failure_mode": "拉桿滑牙"},
      "S4": {"peak_torque": 9, "peak_rotation": 17.0, "failure_mode": "拉桿滑牙"},
      "S5": {"peak_torque": 8, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S6": {"peak_torque": 9, "peak_rotation": 16.5, "failure_mode": "拉桿滑牙"},
      "S7": {"peak_torque": 10, "peak_rotation": 16.0, "failure_mode": "拉桿滑牙"},
      "S8": {"peak_torque": 10, "peak_rotation": 16.0, "failure_mode": "拉桿滑牙"},
      "S9": {"peak_torque": 8, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S10": {"peak_torque": 9, "peak_rotation": 15.5, "failure_mode": "拉桿滑牙"},
      "S11": {"peak_torque": 8, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S12": {"peak_torque": 8, "peak_rotation": 14.5, "failure_mode": "膠片斷裂"},
      "S13": {"peak_torque": 8, "peak_rotation": 13.0, "failure_mode": "膠片斷裂"},
      "S14": {"peak_torque": 9, "peak_rotation": 14.0, "failure_mode": "膠片斷裂"},
      "S15": {"peak_torque": 9, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S16": {"peak_torque": 9, "peak_rotation": 14.0, "failure_mode": "膠片斷裂"},
      "S17": {"peak_torque": 9, "peak_rotation": 13.5, "failure_mode": "拉桿滑牙"},
      "S18": {"peak_torque": 8, "peak_rotation": 15.5, "failure_mode": "拉桿滑牙"},
      "S19": {"peak_torque": 10, "peak_rotation": 16.0, "failure_mode": "拉桿滑牙"},
      "S20": {"peak_torque": 8, "peak_rotation": 9.0, "failure_mode": "拉桿滑牙"}
    },
    "sample_count": 20
  },
  "new_design": {
    "peak_torque_max": 7,
    "peak_torque_min": 5,
    "peak_torque_mean": 5.95,
    "peak_torque_std": 0.50,
    "peak_rotation_mean": 11.75,
    "peak_rotation_std": 1.03,
    "samples": {
      "S1": {"peak_torque": 7, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S2": {"peak_torque": 6, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S3": {"peak_torque": 6, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S4": {"peak_torque": 6, "peak_rotation": 10.0, "failure_mode": "膠片斷裂"},
      "S5": {"peak_torque": 6, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S6": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S7": {"peak_torque": 7, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S8": {"peak_torque": 5, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S9": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S10": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S11": {"peak_torque": 6, "peak_rotation": 13.0, "failure_mode": "膠片斷裂"},
      "S12": {"peak_torque": 5, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S13": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S14": {"peak_torque": 6, "peak_rotation": 9.5, "failure_mode": "膠片斷裂"},
      "S15": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"},
      "S16": {"peak_torque": 6, "peak_rotation": 14.5, "failure_mode": "膠片斷裂"},
      "S17": {"peak_torque": 6, "peak_rotation": 12.5, "failure_mode": "膠片斷裂"},
      "S18": {"peak_torque": 6, "peak_rotation": 11.5, "failure_mode": "膠片斷裂"},
      "S19": {"peak_torque": 5, "peak_rotation": 11.0, "failure_mode": "膠片斷裂"},
      "S20": {"peak_torque": 6, "peak_rotation": 12.0, "failure_mode": "膠片斷裂"}
    },
    "sample_count": 20
  },
  "comparison": {
    "torque_diff": 2.8,
    "stability_improvement": 0.20
  }
};

// DOM Elements
let navToggle, navLinks, oldSamplesTable, newSamplesTable;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  // Get DOM elements
  navToggle = document.getElementById('navToggle');
  navLinks = document.querySelector('.nav-links');
  oldSamplesTable = document.getElementById('oldSamples');
  newSamplesTable = document.getElementById('newSamples');
  
  // Initialize functionality
  setupNavigation();
  populateSampleTables();
  setupSmoothScrolling();
  setupActiveNavHighlight();
  
  console.log('Application initialized successfully');
});

// Navigation toggle for mobile
function setupNavigation() {
  if (!navToggle || !navLinks) {
    console.warn('Navigation elements not found');
    return;
  }
  
  navToggle.addEventListener('click', function(e) {
    e.preventDefault();
    navLinks.classList.toggle('active');
    console.log('Mobile navigation toggled');
  });

  // Close navigation when clicking outside
  document.addEventListener('click', function(event) {
    if (!navToggle.contains(event.target) && !navLinks.contains(event.target)) {
      navLinks.classList.remove('active');
    }
  });

  // Close navigation when clicking on a link
  const navLinkItems = navLinks.querySelectorAll('a');
  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Populate sample data tables
function populateSampleTables() {
  if (!oldSamplesTable || !newSamplesTable) {
    console.warn('Sample table elements not found');
    return;
  }
  
  // Clear existing content
  oldSamplesTable.innerHTML = '';
  newSamplesTable.innerHTML = '';
  
  // Populate old design table
  Object.entries(testData.old_design.samples).forEach(([sampleId, data]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${sampleId}</td>
      <td>${data.peak_torque.toFixed(2)}</td>
      <td>${data.peak_rotation.toFixed(1)}</td>
      <td>${data.failure_mode}</td>
    `;
    oldSamplesTable.appendChild(row);
  });
  
  // Populate new design table
  Object.entries(testData.new_design.samples).forEach(([sampleId, data]) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${sampleId}</td>
      <td>${data.peak_torque.toFixed(2)}</td>
      <td>${data.peak_rotation.toFixed(1)}</td>
      <td>${data.failure_mode}</td>
    `;
    newSamplesTable.appendChild(row);
  });
  
  // Add container classes for styling
  const oldContainer = oldSamplesTable.closest('.samples-container');
  const newContainer = newSamplesTable.closest('.samples-container');
  
  if (oldContainer) oldContainer.classList.add('old-samples');
  if (newContainer) newContainer.classList.add('new-samples');
  
  console.log(`Populated ${Object.keys(testData.old_design.samples).length} old samples and ${Object.keys(testData.new_design.samples).length} new samples`);
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
  const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');
  
  if (navLinkItems.length === 0) {
    console.warn('No navigation links found for smooth scrolling');
    return;
  }
  
  navLinkItems.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const navMenuElement = document.querySelector('.nav-menu');
        const navHeight = navMenuElement ? navMenuElement.offsetHeight : 0;
        const targetPosition = targetSection.offsetTop - navHeight - 20;
        
        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: 'smooth'
        });
        
        console.log(`Scrolling to section: ${targetId}`);
      } else {
        console.warn(`Target section not found: ${targetId}`);
      }
    });
  });
  
  console.log(`Setup smooth scrolling for ${navLinkItems.length} navigation links`);
}

// Highlight active navigation item based on scroll position
function setupActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinkItems = document.querySelectorAll('.nav-links a[href^="#"]');
  
  if (sections.length === 0 || navLinkItems.length === 0) {
    console.warn('Sections or navigation links not found for active highlighting');
    return;
  }
  
  function updateActiveNav() {
    const scrollPosition = window.scrollY + 150; // Offset for better detection
    
    let activeSection = null;
    
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        activeSection = sectionId;
      }
    });
    
    // Update navigation highlighting
    navLinkItems.forEach(link => {
      link.classList.remove('active');
      const linkHref = link.getAttribute('href').substring(1); // Remove #
      if (linkHref === activeSection) {
        link.classList.add('active');
      }
    });
  }
  
  // Listen for scroll events with throttling
  let scrollTimeout;
  window.addEventListener('scroll', function() {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(updateActiveNav, 10);
  });
  
  // Initial call
  setTimeout(updateActiveNav, 100);
  
  console.log(`Setup active navigation highlighting for ${sections.length} sections`);
}

// Utility functions for data analysis
function calculateStatistics(data) {
  const n = data.length;
  const mean = data.reduce((sum, value) => sum + value, 0) / n;
  const variance = data.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / n;
  const standardDeviation = Math.sqrt(variance);
  const min = Math.min(...data);
  const max = Math.max(...data);
  
  return {
    count: n,
    mean: mean,
    standardDeviation: standardDeviation,
    min: min,
    max: max,
    variance: variance
  };
}

// Performance analytics
function getPerformanceMetrics() {
  const oldDesign = testData.old_design;
  const newDesign = testData.new_design;
  
  return {
    torqueImprovement: ((newDesign.peak_torque_mean - oldDesign.peak_torque_mean) / oldDesign.peak_torque_mean * 100).toFixed(1),
    stabilityImprovement: ((oldDesign.peak_torque_std - newDesign.peak_torque_std) / oldDesign.peak_torque_std * 100).toFixed(1),
    rotationDifference: (newDesign.peak_rotation_mean - oldDesign.peak_rotation_mean).toFixed(1),
    consistencyImprovement: ((oldDesign.peak_rotation_std - newDesign.peak_rotation_std) / oldDesign.peak_rotation_std * 100).toFixed(1)
  };
}

// Export functions for potential future use
window.testAnalysis = {
  data: testData,
  calculateStatistics: calculateStatistics,
  getPerformanceMetrics: getPerformanceMetrics
};