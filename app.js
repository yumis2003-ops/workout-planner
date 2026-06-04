// RPE-based 1RM Percentage Chart (Reactive Training Systems/Mike Tuchscherer Chart)
// Key: RPE value, Value: Array of percentages for reps 1 to 12
const RPE_CHART = {
  10:  [100, 96, 92, 89, 86, 84, 81, 78, 75, 72, 69, 66],
  9.5: [98,  94, 91, 88, 85, 82, 79, 76, 73, 70, 67, 64],
  9:   [96,  92, 89, 86, 83, 80, 77, 74, 71, 68, 65, 62],
  8.5: [94,  91, 88, 85, 82, 79, 76, 73, 70, 67, 64, 61],
  8:   [92,  89, 86, 83, 80, 77, 74, 71, 68, 65, 62, 59],
  7.5: [91,  88, 85, 82, 79, 76, 73, 70, 67, 64, 61, 58],
  7:   [89,  86, 83, 80, 77, 74, 71, 68, 65, 62, 59, 56],
  6.5: [88,  85, 82, 79, 76, 73, 70, 67, 64, 61, 58, 55],
  6:   [86,  83, 80, 77, 74, 71, 68, 65, 62, 59, 56, 53]
};

// Calculate Estimated 1RM
function calculateE1RM(weight, reps, rpe) {
  if (!weight || !reps || !rpe) return 0;
  weight = parseFloat(weight);
  reps = parseInt(reps);
  rpe = parseFloat(rpe);

  if (isNaN(weight) || isNaN(reps) || isNaN(rpe) || weight <= 0 || reps <= 0) return 0;

  // Use chart if within boundaries
  if (rpe >= 6 && rpe <= 10 && reps >= 1 && reps <= 12) {
    const row = RPE_CHART[rpe];
    if (row) {
      const percentage = row[reps - 1];
      if (percentage) {
        return Math.round((weight / (percentage / 100)) * 100) / 100;
      }
    }
  }

  // Fallback / out of bounds: Adjusted Brzycki equation
  // Effective reps = reps + (10 - RPE)
  const effectiveReps = reps + (10 - rpe);
  if (effectiveReps <= 0) return weight;
  
  // Brzycki: 1RM = weight / (1.0278 - 0.0278 * reps)
  const factor = 1.0278 - (0.0278 * effectiveReps);
  if (factor <= 0.1) return weight; // Avoid division by zero/extreme value
  return Math.round((weight / factor) * 100) / 100;
}

// Initial Sample Data (for premium visual experience on first load)
const SAMPLE_SESSIONS = [
  {
    id: "sample-1",
    date: "2026-05-10",
    exercise: "Bench Press",
    sets: [
      { weight: 80, reps: 5, rpe: 8, estimated1RM: 100 },
      { weight: 80, reps: 5, rpe: 8.5, estimated1RM: 97.6 },
      { weight: 80, reps: 4, rpe: 9, estimated1RM: 93 }
    ]
  },
  {
    id: "sample-2",
    date: "2026-05-14",
    exercise: "Squat",
    sets: [
      { weight: 120, reps: 5, rpe: 7.5, estimated1RM: 151.9 },
      { weight: 125, reps: 5, rpe: 8.5, estimated1RM: 152.4 },
      { weight: 125, reps: 5, rpe: 9, estimated1RM: 150.6 }
    ]
  },
  {
    id: "sample-3",
    date: "2026-05-17",
    exercise: "Bench Press",
    sets: [
      { weight: 82.5, reps: 5, rpe: 8, estimated1RM: 103.1 },
      { weight: 82.5, reps: 5, rpe: 8, estimated1RM: 103.1 },
      { weight: 82.5, reps: 5, rpe: 8.5, estimated1RM: 100.6 }
    ]
  },
  {
    id: "sample-4",
    date: "2026-05-21",
    exercise: "Squat",
    sets: [
      { weight: 125, reps: 5, rpe: 8, estimated1RM: 156.3 },
      { weight: 127.5, reps: 5, rpe: 8.5, estimated1RM: 155.5 },
      { weight: 127.5, reps: 4, rpe: 8, estimated1RM: 153.6 }
    ]
  },
  {
    id: "sample-5",
    date: "2026-05-24",
    exercise: "Bench Press",
    sets: [
      { weight: 85, reps: 5, rpe: 8, estimated1RM: 106.3 },
      { weight: 87.5, reps: 3, rpe: 8.5, estimated1RM: 108 },
      { weight: 87.5, reps: 3, rpe: 9, estimated1RM: 105.4 }
    ]
  },
  {
    id: "sample-6",
    date: "2026-05-28",
    exercise: "Squat",
    sets: [
      { weight: 130, reps: 5, rpe: 8, estimated1RM: 162.5 },
      { weight: 132.5, reps: 4, rpe: 8.5, estimated1RM: 161.6 },
      { weight: 135, reps: 3, rpe: 9, estimated1RM: 160.7 }
    ]
  },
  {
    id: "sample-7",
    date: "2026-05-31",
    exercise: "Bench Press",
    sets: [
      { weight: 87.5, reps: 5, rpe: 8.5, estimated1RM: 106.7 },
      { weight: 90, reps: 3, rpe: 8.5, estimated1RM: 111.1 },
      { weight: 90, reps: 2, rpe: 9, estimated1RM: 108.7 }
    ]
  },
  {
    id: "sample-8",
    date: "2026-06-03",
    exercise: "Squat",
    sets: [
      { weight: 132.5, reps: 5, rpe: 8, estimated1RM: 165.6 },
      { weight: 135, reps: 4, rpe: 8.5, estimated1RM: 164.6 },
      { weight: 140, reps: 2, rpe: 8, estimated1RM: 162.8 }
    ]
  },
  {
    id: "sample-9",
    date: "2026-06-03",
    exercise: "Deadlift",
    sets: [
      { weight: 160, reps: 5, rpe: 8, estimated1RM: 200 },
      { weight: 170, reps: 3, rpe: 8.5, estimated1RM: 209.9 },
      { weight: 175, reps: 2, rpe: 9, estimated1RM: 210.8 }
    ]
  }
];

// State Management
let sessions = [];
let chartInstance = null;
let currentChartPeriod = 'ALL'; // 1M, 3M, 6M, ALL
let selectedExerciseFilter = 'Bench Press';

// DOM Elements
const logForm = document.getElementById('log-form');
const exerciseSelect = document.getElementById('exercise-select');
const newExerciseInput = document.getElementById('new-exercise-input');
const setsContainer = document.getElementById('sets-container');
const addSetBtn = document.getElementById('add-set-btn');
const historyList = document.getElementById('history-list');
const filterExerciseSelect = document.getElementById('filter-exercise-select');
const periodButtons = document.querySelectorAll('.segment-btn');
const csvExportBtn = document.getElementById('csv-export');
const csvImportInput = document.getElementById('csv-import');
const notificationToast = document.getElementById('notification-toast');
const notificationMessage = document.getElementById('notification-message');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  populateExerciseDropdowns();
  
  // Set default exercise filter to the most frequent one or Bench Press
  if (sessions.length > 0) {
    const exercises = getUniqueExercises();
    if (exercises.includes('Bench Press')) {
      selectedExerciseFilter = 'Bench Press';
    } else if (exercises.length > 0) {
      selectedExerciseFilter = exercises[0];
    }
  }
  filterExerciseSelect.value = selectedExerciseFilter;

  // Add initial set rows to form
  resetSetsForm();
  
  // Initialize Chart
  updateChart();

  // Render History
  renderHistory();

  // Set up event listeners
  setupEventListeners();
});

// Load data from LocalStorage
function loadData() {
  const stored = localStorage.getItem('workout_planner_sessions');
  if (stored) {
    try {
      sessions = JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse sessions from local storage, loading sample data.", e);
      sessions = [...SAMPLE_SESSIONS];
    }
  } else {
    // Fresh start: load samples for WOW factor
    sessions = [...SAMPLE_SESSIONS];
    saveData();
  }
}

// Save data to LocalStorage
function saveData() {
  localStorage.setItem('workout_planner_sessions', JSON.stringify(sessions));
}

// Get unique exercises sorted alphabetically
function getUniqueExercises() {
  const exercises = new Set(sessions.map(s => s.exercise));
  // Add some defaults if not present
  ['Bench Press', 'Squat', 'Deadlift', 'Overhead Press'].forEach(ex => exercises.add(ex));
  return Array.from(exercises).sort();
}

// Populate Dropdown Menus
function populateExerciseDropdowns() {
  const exercises = getUniqueExercises();
  
  // Exercise Selection in Form
  const val = exerciseSelect.value;
  exerciseSelect.innerHTML = '<option value="">-- select exercise --</option>';
  exercises.forEach(ex => {
    const opt = document.createElement('option');
    opt.value = ex;
    opt.textContent = ex;
    exerciseSelect.appendChild(opt);
  });
  // Add option for custom entry
  const optCustom = document.createElement('option');
  optCustom.value = '__CUSTOM__';
  optCustom.textContent = '+ ADD NEW EXERCISE';
  exerciseSelect.appendChild(optCustom);
  
  if (val && Array.from(exerciseSelect.options).some(o => o.value === val)) {
    exerciseSelect.value = val;
  }

  // Filter Exercise Selection
  const filterVal = filterExerciseSelect.value;
  filterExerciseSelect.innerHTML = '';
  exercises.forEach(ex => {
    const opt = document.createElement('option');
    opt.value = ex;
    opt.textContent = ex;
    filterExerciseSelect.appendChild(opt);
  });
  
  if (filterVal && Array.from(filterExerciseSelect.options).some(o => o.value === filterVal)) {
    filterExerciseSelect.value = filterVal;
    selectedExerciseFilter = filterVal;
  }
}

// Reset the set builder section in the form
function resetSetsForm() {
  setsContainer.innerHTML = '';
  addSetRow(1);
  addSetRow(2);
  addSetRow(3);
}

// Add a single Set Row
function addSetRow(num = null) {
  const rowCount = setsContainer.querySelectorAll('.set-row').length;
  const setNum = num || (rowCount + 1);
  
  const row = document.createElement('div');
  row.className = 'set-row';
  row.dataset.setIndex = setNum;
  
  row.innerHTML = `
    <div class="set-number">${setNum}</div>
    <div class="form-group">
      <input type="number" class="set-weight" placeholder="kg" min="0" step="any" required>
    </div>
    <div class="form-group">
      <input type="number" class="set-reps" placeholder="reps" min="1" step="1" required>
    </div>
    <div class="form-group">
      <select class="set-rpe" required>
        <option value="" disabled selected>RPE</option>
        <option value="10">10</option>
        <option value="9.5">9.5</option>
        <option value="9">9</option>
        <option value="8.5">8.5</option>
        <option value="8">8</option>
        <option value="7.5">7.5</option>
        <option value="7">7</option>
        <option value="6.5">6.5</option>
        <option value="6">6</option>
        <option value="5.5">&lt; 6</option>
      </select>
    </div>
    <div class="set-e1rm">-</div>
    <div>
      <button type="button" class="btn btn-danger-ghost btn-icon-only remove-set-btn">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  `;
  
  setsContainer.appendChild(row);
  
  // Attach listeners to input values for real-time calculations
  const weightInput = row.querySelector('.set-weight');
  const repsInput = row.querySelector('.set-reps');
  const rpeSelect = row.querySelector('.set-rpe');
  const e1rmEl = row.querySelector('.set-e1rm');
  
  const calcRowE1RM = () => {
    const w = weightInput.value;
    const r = repsInput.value;
    const rpe = rpeSelect.value;
    const val = calculateE1RM(w, r, rpe);
    e1rmEl.textContent = val > 0 ? `${val} kg` : '-';
  };
  
  weightInput.addEventListener('input', calcRowE1RM);
  repsInput.addEventListener('input', calcRowE1RM);
  rpeSelect.addEventListener('change', calcRowE1RM);
  
  // Attach delete button listener
  row.querySelector('.remove-set-btn').addEventListener('click', () => {
    if (setsContainer.querySelectorAll('.set-row').length > 1) {
      row.remove();
      renumberSets();
    } else {
      showNotification("AT LEAST ONE SET IS REQUIRED");
    }
  });
}

// Renumber sets after removing a row
function renumberSets() {
  const rows = setsContainer.querySelectorAll('.set-row');
  rows.forEach((row, index) => {
    const num = index + 1;
    row.dataset.setIndex = num;
    row.querySelector('.set-number').textContent = num;
  });
}

// Event Listeners Setup
function setupEventListeners() {
  // Exercise Selection Custom input toggle
  exerciseSelect.addEventListener('change', () => {
    if (exerciseSelect.value === '__CUSTOM__') {
      newExerciseInput.style.display = 'block';
      newExerciseInput.required = true;
      newExerciseInput.focus();
    } else {
      newExerciseInput.style.display = 'none';
      newExerciseInput.required = false;
      newExerciseInput.value = '';
    }
  });

  // Add Set Button
  addSetBtn.addEventListener('click', () => addSetRow());

  // Form Submit
  logForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const date = document.getElementById('log-date').value;
    let exercise = exerciseSelect.value;
    
    if (exercise === '__CUSTOM__') {
      exercise = newExerciseInput.value.trim();
      if (!exercise) {
        showNotification("PLEASE ENTER AN EXERCISE NAME");
        return;
      }
    }
    
    if (!exercise) {
      showNotification("PLEASE SELECT AN EXERCISE");
      return;
    }
    
    const sets = [];
    const rows = setsContainer.querySelectorAll('.set-row');
    
    rows.forEach(row => {
      const weight = parseFloat(row.querySelector('.set-weight').value);
      const reps = parseInt(row.querySelector('.set-reps').value);
      const rpe = parseFloat(row.querySelector('.set-rpe').value);
      const e1RM = calculateE1RM(weight, reps, rpe);
      
      sets.push({ weight, reps, rpe, estimated1RM: e1RM });
    });
    
    const session = {
      id: 'session-' + Date.now(),
      date,
      exercise,
      sets
    };
    
    sessions.push(session);
    saveData();
    
    // Refresh Dropdowns
    populateExerciseDropdowns();
    
    // Default selection to logged exercise
    filterExerciseSelect.value = exercise;
    selectedExerciseFilter = exercise;
    
    // Reset Form
    logForm.reset();
    document.getElementById('log-date').valueAsDate = new Date();
    newExerciseInput.style.display = 'none';
    newExerciseInput.required = false;
    resetSetsForm();
    
    // Refresh Views
    updateChart();
    renderHistory();
    showNotification("WORKOUT SAVED SUCCESSFULLY");
  });

  // Filter Exercise Selection
  filterExerciseSelect.addEventListener('change', () => {
    selectedExerciseFilter = filterExerciseSelect.value;
    updateChart();
  });

  // Period Buttons Tabs
  periodButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      periodButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentChartPeriod = btn.dataset.period;
      updateChart();
    });
  });

  // CSV Export
  csvExportBtn.addEventListener('click', exportCSV);

  // CSV Import
  csvImportInput.addEventListener('change', importCSV);
}

// Show Toast Notification
function showNotification(message) {
  notificationMessage.textContent = message;
  notificationToast.style.display = 'flex';
  
  setTimeout(() => {
    notificationToast.style.opacity = '1';
  }, 10);

  setTimeout(() => {
    notificationToast.style.opacity = '0';
    setTimeout(() => {
      notificationToast.style.display = 'none';
    }, 300);
  }, 3000);
}

// Render Workout History List
function renderHistory() {
  historyList.innerHTML = '';
  
  if (sessions.length === 0) {
    historyList.innerHTML = '<div class="empty-state">NO WORKOUTS RECORDED YET.</div>';
    return;
  }
  
  // Sort sessions: Newest first
  const sortedSessions = [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  sortedSessions.forEach(session => {
    const card = document.createElement('div');
    card.className = 'history-card';
    card.id = `card-${session.id}`;
    
    // Find best e1RM in session
    const bestE1RM = Math.max(...session.sets.map(s => s.estimated1RM));
    
    card.innerHTML = `
      <div class="history-card-header">
        <div class="history-card-info">
          <span class="history-date">${session.date}</span>
          <span class="history-exercise">${session.exercise}</span>
        </div>
        <div class="history-card-meta">
          <span class="history-best-e1rm">BEST: ${bestE1RM} kg</span>
          <svg class="history-chevron" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
      <div class="history-card-details">
        <table class="history-table">
          <thead>
            <tr>
              <th style="width: 60px;">SET</th>
              <th class="num-col">WEIGHT</th>
              <th class="num-col">REPS</th>
              <th class="num-col">RPE</th>
              <th class="num-col">EST. 1RM</th>
            </tr>
          </thead>
          <tbody>
            ${session.sets.map((set, idx) => `
              <tr>
                <td style="font-family: var(--font-mono); color: var(--text-muted);">${idx + 1}</td>
                <td class="num-col">${set.weight} kg</td>
                <td class="num-col">${set.reps}</td>
                <td class="num-col">${set.rpe}</td>
                <td class="num-col" style="font-weight: 500;">${set.estimated1RM} kg</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="history-card-actions">
          <button type="button" class="btn btn-danger-ghost" onclick="deleteSession('${session.id}')">
            DELETE SESSION
          </button>
        </div>
      </div>
    `;
    
    // Accordion Toggle
    const header = card.querySelector('.history-card-header');
    header.addEventListener('click', () => {
      card.classList.toggle('expanded');
    });
    
    historyList.appendChild(card);
  });
}

// Delete Session
window.deleteSession = function(id) {
  if (confirm("ARE YOU SURE YOU WANT TO DELETE THIS SESSION?")) {
    sessions = sessions.filter(s => s.id !== id);
    saveData();
    populateExerciseDropdowns();
    updateChart();
    renderHistory();
    showNotification("SESSION DELETED");
  }
};

// Filter Data by Exercise and Timeframe
function getFilteredChartData() {
  // Filter by exercise
  let data = sessions.filter(s => s.exercise === selectedExerciseFilter);
  
  // Sort chronologically (oldest first for line charts)
  data.sort((a, b) => new Date(a.date) - new Date(b.date));
  
  // Filter by period
  if (currentChartPeriod !== 'ALL') {
    const now = new Date();
    let cutoff = new Date();
    
    if (currentChartPeriod === '1M') {
      cutoff.setMonth(now.getMonth() - 1);
    } else if (currentChartPeriod === '3M') {
      cutoff.setMonth(now.getMonth() - 3);
    } else if (currentChartPeriod === '6M') {
      cutoff.setMonth(now.getMonth() - 6);
    }
    
    data = data.filter(s => new Date(s.date) >= cutoff);
  }
  
  // Group by date (keep best e1RM for each day)
  const groupedData = {};
  data.forEach(session => {
    const dateStr = session.date;
    const bestE1RM = Math.max(...session.sets.map(s => s.estimated1RM));
    
    if (!groupedData[dateStr] || bestE1RM > groupedData[dateStr].bestE1RM) {
      groupedData[dateStr] = {
        date: dateStr,
        bestE1RM: bestE1RM,
        session: session
      };
    }
  });
  
  return Object.values(groupedData).sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Draw/Update Chart
function updateChart() {
  const chartData = getFilteredChartData();
  const canvas = document.getElementById('e1rm-chart');
  
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  if (chartData.length === 0) {
    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
    // Draw empty state inside canvas container
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    ctx.font = "14px 'Geist Mono', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("NO DATA POINTS AVAILABLE FOR THIS FILTER", canvas.width / 2, canvas.height / 2);
    return;
  }

  const labels = chartData.map(d => d.date);
  const values = chartData.map(d => d.bestE1RM);
  
  // Custom HTML Tooltip container
  const tooltipEl = document.getElementById('chart-tooltip');

  const data = {
    labels: labels,
    datasets: [{
      label: 'Estimated 1RM',
      data: values,
      borderColor: '#ffffff',
      borderWidth: 1.5,
      pointBackgroundColor: '#1f2228',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 1.5,
      pointRadius: 4,
      pointHoverRadius: 6,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#ffffff',
      pointHoverBorderWidth: 0,
      tension: 0.1,
      spanGaps: true
    }]
  };

  const config = {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          enabled: false, // Disable native tooltip, use custom HTML instead
          external: function(context) {
            const {chart, tooltip} = context;
            
            if (tooltip.opacity === 0) {
              tooltipEl.style.display = 'none';
              return;
            }
            
            const index = tooltip.dataPoints[0].dataIndex;
            const item = chartData[index];
            const session = item.session;
            
            if (session) {
              let html = `<div class="tooltip-title">${session.date}</div>`;
              html += `<div><strong>${session.exercise}</strong></div>`;
              session.sets.forEach((set, idx) => {
                html += `
                  <div class="tooltip-row">
                    <span>SET ${idx + 1}: ${set.weight}kg x ${set.reps} @ RPE ${set.rpe}</span>
                    <span class="tooltip-e1rm">${set.estimated1RM} kg</span>
                  </div>
                `;
              });
              
              tooltipEl.innerHTML = html;
              tooltipEl.style.display = 'block';
              
              const positionY = chart.canvas.offsetTop;
              const positionX = chart.canvas.offsetLeft;
              
              // Prevent tooltip from going offscreen
              const tooltipWidth = tooltipEl.offsetWidth;
              const canvasWidth = chart.canvas.offsetWidth;
              let leftPos = positionX + tooltip.caretX + 16;
              if (leftPos + tooltipWidth > canvasWidth + positionX) {
                leftPos = positionX + tooltip.caretX - tooltipWidth - 16;
              }
              
              tooltipEl.style.left = leftPos + 'px';
              tooltipEl.style.top = (positionY + tooltip.caretY - tooltipEl.offsetHeight / 2) + 'px';
            }
          }
        }
      },
      scales: {
        x: {
          type: 'category',
          grid: {
            color: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.5)',
            font: {
              family: "'Geist Mono', monospace",
              size: 10
            },
            maxRotation: 45,
            minRotation: 45
          }
        },
        y: {
          grid: {
            color: 'rgba(255, 255, 255, 0.05)',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.5)',
            font: {
              family: "'Geist Mono', monospace",
              size: 10
            },
            callback: function(value) {
              return value + ' kg';
            }
          }
        }
      }
    }
  };

  if (chartInstance) {
    chartInstance.destroy();
  }
  chartInstance = new Chart(ctx, config);
}

// Export data to CSV
function exportCSV() {
  if (sessions.length === 0) {
    showNotification("NO DATA TO EXPORT");
    return;
  }
  
  let csvContent = "data:text/csv;charset=utf-8,";
  // CSV Headers
  csvContent += "ID,Date,Exercise,Set,Weight,Reps,RPE,Estimated1RM\n";
  
  sessions.forEach(session => {
    session.sets.forEach((set, index) => {
      const row = [
        session.id,
        session.date,
        `"${session.exercise.replace(/"/g, '""')}"`,
        index + 1,
        set.weight,
        set.reps,
        set.rpe,
        set.estimated1RM
      ].join(",");
      csvContent += row + "\n";
    });
  });
  
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `workout_tracker_export_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  
  link.click();
  document.body.removeChild(link);
  showNotification("EXPORT COMPLETED");
}

// Import data from CSV
function importCSV(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    const text = evt.target.result;
    const lines = text.split('\n');
    if (lines.length <= 1) {
      showNotification("INVALID CSV FILE");
      return;
    }

    const importedSessions = {};
    
    // Parse lines (Skip header)
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      // Basic CSV splitter (handles quotes roughly for exercise name)
      const parts = [];
      let currentPart = '';
      let insideQuote = false;
      
      for (let j = 0; j < line.length; j++) {
        const char = line[j];
        if (char === '"') {
          insideQuote = !insideQuote;
        } else if (char === ',' && !insideQuote) {
          parts.push(currentPart.trim());
          currentPart = '';
        } else {
          currentPart += char;
        }
      }
      parts.push(currentPart.trim());

      if (parts.length < 8) continue;

      const [id, date, exercise, setNum, weightStr, repsStr, rpeStr, e1rmStr] = parts;
      
      const weight = parseFloat(weightStr);
      const reps = parseInt(repsStr);
      const rpe = parseFloat(rpeStr);
      const e1RM = parseFloat(e1rmStr);

      if (!id || !date || !exercise || isNaN(weight) || isNaN(reps) || isNaN(rpe)) continue;

      if (!importedSessions[id]) {
        importedSessions[id] = {
          id: id,
          date: date,
          exercise: exercise,
          sets: []
        };
      }

      // Reconstruct sets
      importedSessions[id].sets.push({ weight, reps, rpe, estimated1RM: e1RM || calculateE1RM(weight, reps, rpe) });
    }

    const newSessions = Object.values(importedSessions);
    if (newSessions.length === 0) {
      showNotification("NO VALID WORKOUTS FOUND IN CSV");
      return;
    }

    // Merge or Overwrite? Confirm popup
    if (confirm(`FOUND ${newSessions.length} SESSIONS IN CSV. MERGE WITH EXISTING DATA? (CLICK CANCEL TO OVERWRITE ENTIRELY)`)) {
      // Merge: Avoid duplicating session IDs
      const existingIds = new Set(sessions.map(s => s.id));
      newSessions.forEach(ns => {
        if (!existingIds.has(ns.id)) {
          sessions.push(ns);
        } else {
          // If collision, update with the CSV session
          sessions = sessions.map(s => s.id === ns.id ? ns : s);
        }
      });
    } else {
      // Overwrite
      sessions = newSessions;
    }

    saveData();
    populateExerciseDropdowns();
    
    // Choose the first available exercise in imported dataset to view
    if (sessions.length > 0) {
      selectedExerciseFilter = sessions[0].exercise;
      filterExerciseSelect.value = selectedExerciseFilter;
    }
    
    updateChart();
    renderHistory();
    showNotification("IMPORT COMPLETED");
  };

  reader.readAsText(file);
  // Reset file input so same file can be reloaded
  csvImportInput.value = '';
}
