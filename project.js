const ARTISANS = [
  { id: 1, name: 'Samuel Akpan', job: 'Master Electrician', category: 'Repairs', rating: 4.9, price: 5000, icon: '⚡', bio: 'Specialist in conduit wiring and generator faults.', loc: 'Lekki' },
  { id: 2, name: 'Chidi Okafor', job: 'Licensed Plumber', category: 'Repairs', rating: 4.7, price: 4000, icon: '🔧', bio: 'Expert in industrial pipe-fitting and home leaks.', loc: 'Ikeja' },
  { id: 3, name: 'Tunde Rex', job: 'Auto Mechanic', category: 'Automotive', rating: 4.8, price: 15000, icon: '🚗', bio: 'Computer-based diagnosis for modern engines.', loc: 'Surulere' },
  { id: 4, name: 'Grace Jola', job: 'Backend Developer', category: 'Tech', rating: 5.0, price: 45000, icon: '💻', bio: 'Python/Django expert for high-scale apps.', loc: 'Remote' }
];

const INCOMING_JOBS = [
  { id: 101, clientName: 'Dr. Kunle Fayemi', need: 'Repair Request for specific fault line', budget: '₦8,000', loc: 'Victoria Island', urgency: 'Immediate' },
  { id: 102, clientName: 'Mrs. Ngozi Okoro', need: 'Installation and setup work required', budget: '₦15,000', loc: 'Yaba', urgency: 'This Weekend' },
  { id: 103, clientName: 'Bisi & Sons Ltd.', need: 'Full site servicing and diagnosis', budget: '₦25,000', loc: 'Ikeja Gra', urgency: 'In 2 Days' }
];

// Elements
const tabClient = document.getElementById('tabClient');
const tabArtisan = document.getElementById('tabArtisan');
const clientForm = document.getElementById('clientForm');
const artisanForm = document.getElementById('artisanForm');
const container = document.getElementById('servicesContainer');
const jobsContainer = document.getElementById('incomingJobsContainer');

// TAB SWITCHING
tabArtisan.addEventListener('click', () => {
  tabArtisan.className = "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white shadow-sm transition-all";
  tabClient.className = "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 transition-all";
  clientForm.classList.add('hidden');
  artisanForm.classList.remove('hidden');
});

tabClient.addEventListener('click', () => {
  tabClient.className = "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest bg-white shadow-sm transition-all";
  tabArtisan.className = "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 transition-all";
  artisanForm.classList.add('hidden');
  clientForm.classList.remove('hidden');
});

// CLIENT LOGIN 
clientForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const pass = document.getElementById('clientPass');
  if (pass.value === "VANTAGE2026") {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    render(ARTISANS);
  } else {
    pass.classList.add('shake', 'border-red-500');
    document.getElementById('errorMsg').classList.remove('hidden');
    setTimeout(() => pass.classList.remove('shake'), 300);
  }
});

// --- UPDATED: SELECT TRADE INTERACTION ---
let chosenTrade = "Electrical";

window.selectTrade = function(element, tradeName) {
  const buttons = document.querySelectorAll('.trade-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');
  chosenTrade = tradeName;
};

// ARTISAN SIGNUP (Takes interaction and routes to custom dashboard)
artisanForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Customizing the dashboard text based on the choice!
  const titleEl = document.getElementById('artisanTitle');
  const emojiEl = document.getElementById('artisanEmoji');
  
  if (chosenTrade === "Plumbing") {
    titleEl.innerText = "Verified Plumber • 4.9 Rating";
    emojiEl.innerText = "🔧";
  } else if (chosenTrade === "Mechanic") {
    titleEl.innerText = "Verified Mechanic • 4.9 Rating";
    emojiEl.innerText = "🚗";
  } else {
    titleEl.innerText = "Verified Electrician • 4.9 Rating";
    emojiEl.innerText = "🔌";
  }

  alert("Success! You have registered as a verified " + chosenTrade + " professional.");
  
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('artisanApp').classList.remove('hidden');
  renderJobs(INCOMING_JOBS);
});

// RENDER MARKETPLACE
function render(list) {
  container.innerHTML = '';
  list.forEach(a => {
    const card = document.createElement('div');
    card.className = "artisan-card flex flex-col justify-between";
    card.onclick = () => showInfo(a);
    card.innerHTML = `
      <div class="flex justify-between items-start mb-6">
        <div class="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl shadow-inner">${a.icon}</div>
        <span class="text-emerald-500 font-extrabold text-sm">₦${a.price.toLocaleString()}</span>
      </div>
      <div>
        <h4 class="font-bold text-gray-900 mb-1">${a.name}</h4>
        <p class="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-4 italic">${a.job}</p>
        <div class="flex items-center gap-2">
            <span class="px-2 py-1 bg-emerald-50 text-emerald-600 text-[8px] font-black rounded-md uppercase">⭐ ${a.rating}</span>
            <span class="text-[8px] font-black text-gray-300 uppercase">${a.loc}</span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// RENDER INCOMING JOBS (Shows actual specific client asks)
function renderJobs(list) {
  jobsContainer.innerHTML = '';
  list.forEach(job => {
    const card = document.createElement('div');
    card.className = "artisan-card flex flex-col justify-between";
    
    // Changing dummy text to match the selected trade
    let jobNeed = job.need;
    if (chosenTrade === "Plumbing") {
        jobNeed = job.need.replace('fault line', 'burst pipe leak').replace('wiring', 'pumping machine').replace('servicing', 'bathroom inspection');
    } else if (chosenTrade === "Mechanic") {
        jobNeed = job.need.replace('fault line', 'engine overheating').replace('wiring', 'gearbox replacement').replace('servicing', 'shocks & alignment');
    }

    card.innerHTML = `
      <div class="flex justify-between items-start mb-6">
        <div class="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-xl shadow-inner">👤</div>
        <span class="text-emerald-500 font-extrabold text-sm">${job.budget}</span>
      </div>
      <div>
        <h4 class="font-bold text-gray-900 mb-1">${job.clientName}</h4>
        <p class="text-[9px] text-emerald-500 font-black uppercase tracking-widest mb-1">${job.urgency}</p>
        <p class="text-[11px] text-gray-500 font-medium mb-4">${jobNeed}</p>
        
        <div class="flex justify-between items-center mt-auto pt-2">
            <span class="text-[9px] font-black uppercase text-gray-300">📍 ${job.loc}</span>
            <button onclick="alert('Vantage Bridge: Opening a WhatsApp secure call line to ${job.clientName}...')" class="text-[9px] font-black text-gray-900 hover:text-emerald-500 uppercase tracking-widest transition-colors">Contact Client</button>
        </div>
      </div>
    `;
    jobsContainer.appendChild(card);
  });
}

const priceFilter = document.getElementById('priceFilter');
const searchInput = document.getElementById('searchInput');

function updateFilters() {
  const pLimit = parseInt(priceFilter.value);
  const sTerm = searchInput.value.toLowerCase();
  document.getElementById('priceLabel').innerText = pLimit;
  const filtered = ARTISANS.filter(a => a.price <= pLimit && (a.name.toLowerCase().includes(sTerm) || a.job.toLowerCase().includes(sTerm)));
  render(filtered);
}

priceFilter.addEventListener('input', updateFilters);
searchInput.addEventListener('input', updateFilters);

function showInfo(a) {
  const modal = document.getElementById('infoModal');
  document.getElementById('modalContent').innerHTML = `
    <div class="w-24 h-24 bg-emerald-50 text-4xl flex items-center justify-center rounded-[32px] mx-auto mb-6">${a.icon}</div>
    <h3 class="text-center text-2xl font-black text-gray-900 mb-1">${a.name}</h3>
    <p class="text-center text-emerald-500 font-bold text-[10px] uppercase tracking-widest mb-8">${a.job}</p>
    <div class="bg-gray-50 rounded-3xl p-6 text-left mb-8">
      <p class="text-gray-500 text-[11px] leading-relaxed mb-4">${a.bio}</p>
      <div class="flex justify-between items-center">
        <span class="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Location: ${a.loc}</span>
        <span class="text-[9px] font-black uppercase text-emerald-600">Verified ✅</span>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <button onclick="closeModal()" class="py-4 bg-gray-100 text-gray-500 font-bold rounded-2xl text-[10px] uppercase">Back</button>
      <button onclick="alert('Connecting via Vantage Bridge...')" class="py-4 bg-emerald-500 text-white font-bold rounded-2xl text-[10px] uppercase shadow-lg shadow-emerald-200">Book Professional</button>
    </div>
  `;
  modal.classList.remove('hidden');
}

function closeModal() { document.getElementById('infoModal').classList.add('hidden'); }