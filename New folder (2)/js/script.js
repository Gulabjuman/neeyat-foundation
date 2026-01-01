/* =========================================
   1. DATA & STATE
   ========================================= */
function getData() { return JSON.parse(localStorage.getItem('neeyatData')); }
function saveData(data) { localStorage.setItem('neeyatData', JSON.stringify(data)); }

if(!localStorage.getItem('neeyatData')) {
    localStorage.setItem('neeyatData', JSON.stringify({
        hero: { 
            title: "Neeyat: Empowering Humanity", 
            desc: "We are dedicated to serving the underprivileged by providing ration, clothing, and medical aid.", 
            bg: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
        },
        causes: [
            { id:1, title: "Ration Distribution", desc: "Providing monthly food supplies.", img: "https://images.unsplash.com/photo-1592840515965-d1a946428b02?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
            { id:2, title: "Clothing Drive", desc: "Distributing warm clothes.", img: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
            { id:3, title: "Healthcare Support", desc: "Organizing free medical camps.", img: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", 
            "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        ]
    }));
}

/* =========================================
   2. ROUTING
   ========================================= */
function showPage(pageId) {
    document.querySelectorAll('.page-view').forEach(page => { page.classList.remove('active'); page.style.display = 'none'; });
    const target = document.getElementById('page-' + pageId);
    target.style.display = 'block';
    setTimeout(() => target.classList.add('active'), 10);
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    const navLink = document.getElementById('nav-' + pageId);
    if(navLink) navLink.classList.add('active');
    document.querySelector('.nav-links').classList.remove('active');
    window.scrollTo(0, 0);
}

function selectAmount(btn, val) {
    document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector('.form-control').value = val;
}

/* =========================================
   3. RENDERING
   ========================================= */
function renderAllViews() {
    const data = getData();
    const heroSection = document.querySelector('.hero');
    if(heroSection) heroSection.style.backgroundImage = `url('${data.hero.bg}')`;
    if(document.getElementById('hero-title-dynamic')) document.getElementById('hero-title-dynamic').innerText = data.hero.title;
    if(document.getElementById('hero-desc-dynamic')) document.getElementById('hero-desc-dynamic').innerText = data.hero.desc;

    const causesContainer = document.getElementById('page-causes-container');
    if(causesContainer) {
        causesContainer.innerHTML = '';
        data.causes.forEach(c => {
            causesContainer.innerHTML += `
            <div class="cause-card">
                <div class="cause-img"><img src="${c.img}"></div>
                <div class="cause-body">
                    <h3>${c.title}</h3>
                    <p>${c.desc}</p>
                </div>
            </div>`;
        });
    }

    const galleryContainer = document.getElementById('page-gallery-container');
    if(galleryContainer) {
        galleryContainer.innerHTML = '';
        data.gallery.forEach(img => {
            galleryContainer.innerHTML += `
            <div class="gallery-item">
                <img src="${img}">
                <div class="gallery-overlay"><i class="fas fa-search-plus"></i></div>
            </div>`;
        });
    }
}

/* =========================================
   4. ELEMENTOR-LIKE ADMIN LOGIC
   ========================================= */
function openAdminLogin() { document.getElementById('admin-panel').style.display = 'block'; }
function closeAdmin() { document.getElementById('admin-panel').style.display = 'none'; }

function checkLogin() {
    if(document.getElementById('admin-password').value === 'admin123') {
        document.getElementById('admin-login-screen').style.display = 'none';
        document.getElementById('admin-dashboard').style.display = 'flex';
        loadBuilderData();
    } else {
        showToast('Incorrect Password', 'error');
    }
}

function logout() {
    document.getElementById('admin-password').value = '';
    document.getElementById('admin-dashboard').style.display = 'none';
    document.getElementById('admin-login-screen').style.display = 'flex';
}

function toggleSection(id) {
    document.querySelectorAll('.menu-content').forEach(el => el.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function showToast(msg, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-info-circle"></i> ${msg}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

/* --- Live Preview Functions (The "Elementor" Magic) --- */

function loadBuilderData() {
    const data = getData();
    
    // 1. Load Hero Inputs
    document.getElementById('edit-hero-title').value = data.hero.title;
    document.getElementById('edit-hero-desc').value = data.hero.desc;
    document.getElementById('edit-hero-bg').value = data.hero.bg;

    // 2. Load Causes List
    const causesList = document.getElementById('admin-causes-list');
    causesList.innerHTML = '';
    data.causes.forEach((c, index) => {
        causesList.innerHTML += `
        <div class="builder-cause-item">
            <div style="display:flex; align-items:center; gap:10px; font-size:0.85rem;">
                <i class="fas fa-arrows-alt" style="color:#999;"></i>
                <strong>${c.title}</strong>
            </div>
            <div>
                <button class="btn btn-sm btn-secondary" onclick="openCauseModal(${index})"><i class="fas fa-edit"></i></button>
            </div>
        </div>`;
    });

    // 3. Load Gallery Thumbnails
    const galleryList = document.getElementById('admin-gallery-list');
    galleryList.innerHTML = '';
    data.gallery.forEach((img, index) => {
        galleryList.innerHTML += `
        <div class="builder-gallery-thumb" onclick="deleteGalleryImage(${index})">
            <img src="${img}">
        </div>`;
    });
}

/* --- Real-Time DOM Manipulation (Live Preview) --- */
function livePreviewHero() {
    const title = document.getElementById('edit-hero-title').value;
    const desc = document.getElementById('edit-hero-desc').value;
    const bg = document.getElementById('edit-hero-bg').value;

    // Update DOM immediately without saving to DB
    const h1 = document.getElementById('hero-title-dynamic');
    const p = document.getElementById('hero-desc-dynamic');
    const hero = document.querySelector('.hero');
    
    if(h1) h1.innerText = title;
    if(p) p.innerText = desc;
    if(hero) hero.style.backgroundImage = `url('${bg}')`;
}

function updateGlobalColor(color) {
    // Update CSS Variable in real-time
    document.documentElement.style.setProperty('--primary-color', color);
    document.getElementById('global-primary-color').value = color;
}

/* --- Save (Publish) --- */
function saveAll() {
    const data = getData();
    
    // Save Hero from Inputs
    data.hero.title = document.getElementById('edit-hero-title').value;
    data.hero.desc = document.getElementById('edit-hero-desc').value;
    data.hero.bg = document.getElementById('edit-hero-bg').value;
    
    // Save Global Color
    data.themeColor = document.getElementById('global-primary-color').value;

    saveData(data); // This commits everything to LocalStorage
    showToast('Changes Published Successfully!');
}

/* --- Cause Modal --- */
function openCauseModal(index = null) {
    const modal = document.getElementById('cause-modal-overlay');
    const indexInput = document.getElementById('cause-index');
    
    if(index !== null) {
        const data = getData();
        const cause = data.causes[index];
        document.getElementById('modal-cause-title').value = cause.title;
        document.getElementById('modal-cause-desc').value = cause.desc;
        document.getElementById('modal-cause-img').value = cause.img;
        indexInput.value = index;
    } else {
        document.getElementById('modal-cause-title').value = '';
        document.getElementById('modal-cause-desc').value = '';
        document.getElementById('modal-cause-img').value = '';
        indexInput.value = '-1';
    }
    modal.classList.add('open');
}

function closeCauseModal() { document.getElementById('cause-modal-overlay').classList.remove('open'); }

function saveCauseFromModal() {
    const index = parseInt(document.getElementById('cause-index').value);
    const title = document.getElementById('modal-cause-title').value;
    const desc = document.getElementById('modal-cause-desc').value;
    const img = document.getElementById('modal-cause-img').value;

    if(!title || !img) return showToast('Fill all fields', 'error');

    const data = getData();
    const newCause = { id: Date.now(), title, desc, img };

    if(index === -1) {
        data.causes.push(newCause);
    } else {
        data.causes[index] = newCause;
    }
    
    saveData(data);
    loadBuilderData();
    closeCauseModal();
}

/* --- Gallery Actions --- */
function addGalleryImage() {
    const url = document.getElementById('new-gallery-url').value;
    if(!url) return;
    const data = getData();
    data.gallery.push(url);
    saveData(data);
    document.getElementById('new-gallery-url').value = '';
    loadBuilderData();
}

function deleteGalleryImage(index) {
    if(confirm('Delete image?')) {
        const data = getData();
        data.gallery.splice(index, 1);
        saveData(data);
        loadBuilderData();
    }
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.classList.add('fade-out-preloader');
        setTimeout(() => preloader.style.display = 'none', 500);
    });
    renderAllViews();
    document.querySelector('.menu-toggle').addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('active');
    });
});