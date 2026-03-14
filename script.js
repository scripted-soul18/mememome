/* ============================================
   MemeHub - Meme Generator Application Logic
   ============================================ */

// --- Meme Template Data ---
const MEME_TEMPLATES = [
    { id: 1, name: "Drake Hotline Bling", url: "https://i.imgflip.com/30b1gx.jpg" },
    { id: 2, name: "Distracted Boyfriend", url: "https://i.imgflip.com/1ur9b0.jpg" },
    { id: 3, name: "Two Buttons", url: "https://i.imgflip.com/1g8my4.jpg" },
    { id: 4, name: "Change My Mind", url: "https://i.imgflip.com/24y43o.jpg" },
    { id: 5, name: "Expanding Brain", url: "https://i.imgflip.com/1jwhww.jpg" },
    { id: 6, name: "Running Away Balloon", url: "https://i.imgflip.com/261o3j.jpg" },
    { id: 7, name: "Left Exit 12 Off Ramp", url: "https://i.imgflip.com/22bdq6.jpg" },
    { id: 8, name: "Buff Doge vs. Cheems", url: "https://i.imgflip.com/43a45p.png" },
    { id: 9, name: "One Does Not Simply", url: "https://i.imgflip.com/1bij.jpg" },
    { id: 10, name: "Ancient Aliens", url: "https://i.imgflip.com/26am.jpg" },
    { id: 11, name: "Waiting Skeleton", url: "https://i.imgflip.com/2fm6x.jpg" },
    { id: 12, name: "Bernie I Am Once Again", url: "https://i.imgflip.com/3oevdk.jpg" },
    { id: 13, name: "Batman Slapping Robin", url: "https://i.imgflip.com/9ehk.jpg" },
    { id: 14, name: "Disaster Girl", url: "https://i.imgflip.com/23ls.jpg" },
    { id: 15, name: "Boardroom Meeting", url: "https://i.imgflip.com/1b42wl.jpg" },
    { id: 16, name: "The Rock Driving", url: "https://i.imgflip.com/grr.jpg" },
    { id: 17, name: "Panik Kalm Panik", url: "https://i.imgflip.com/3qqcim.png" },
    { id: 18, name: "Gru's Plan", url: "https://i.imgflip.com/26jxvz.jpg" },
    { id: 19, name: "Always Has Been", url: "https://i.imgflip.com/46e43q.png" },
    { id: 20, name: "Trade Offer", url: "https://i.imgflip.com/54hjww.jpg" },
    { id: 21, name: "They're The Same Picture", url: "https://i.imgflip.com/2za3u1.jpg" },
    { id: 22, name: "I Bet He's Thinking About", url: "https://i.imgflip.com/1tl71a.jpg" },
    { id: 23, name: "Is This A Pigeon", url: "https://i.imgflip.com/1o00in.jpg" },
    { id: 24, name: "Tuxedo Winnie The Pooh", url: "https://i.imgflip.com/2ybua0.png" },
    { id: 25, name: "Mocking Spongebob", url: "https://i.imgflip.com/1otk96.jpg" },
    { id: 26, name: "Clown Applying Makeup", url: "https://i.imgflip.com/38el31.jpg" },
    { id: 27, name: "Surprised Pikachu", url: "https://i.imgflip.com/2kbn1e.jpg" },
    { id: 28, name: "This Is Fine", url: "https://i.imgflip.com/wxica.jpg" },
    { id: 29, name: "X Everywhere", url: "https://i.imgflip.com/1ihzfe.jpg" },
    { id: 30, name: "Woman Yelling At Cat", url: "https://i.imgflip.com/345v97.jpg" },
    { id: 31, name: "UNO Draw 25 Cards", url: "https://i.imgflip.com/3lmzyx.jpg" },
    { id: 32, name: "Third Wheel", url: "https://i.imgflip.com/1lbajn.jpg" },
    { id: 33, name: "Sad Pablo Escobar", url: "https://i.imgflip.com/1c1uej.jpg" },
    { id: 34, name: "Hide the Pain Harold", url: "https://i.imgflip.com/gk5el.jpg" },
    { id: 35, name: "Epic Handshake", url: "https://i.imgflip.com/28j0te.jpg" },
    { id: 36, name: "Sleeping Shaq", url: "https://i.imgflip.com/img/20kxhj.jpg" },
    { id: 37, name: "Roll Safe Think About It", url: "https://i.imgflip.com/1h7in3.jpg" },
    { id: 38, name: "Grandma Finds Internet", url: "https://i.imgflip.com/1bhw.jpg" },
    { id: 39, name: "Star Wars Yoda", url: "https://i.imgflip.com/8k0sa.jpg" },
    { id: 40, name: "Success Kid", url: "https://i.imgflip.com/1bhk.jpg" },
    { id: 41, name: "Bad Luck Brian", url: "https://i.imgflip.com/1bip.jpg" },
    { id: 42, name: "First World Problems", url: "https://i.imgflip.com/1bh8.jpg" },
    { id: 43, name: "Futurama Fry", url: "https://i.imgflip.com/1bgw.jpg" },
    { id: 44, name: "You Guys Are Getting Paid", url: "https://i.imgflip.com/2xscjb.png" },
    { id: 45, name: "The Scroll Of Truth", url: "https://i.imgflip.com/21tqf4.jpg" },
    { id: 46, name: "Types of Headaches", url: "https://i.imgflip.com/1pnpd4.jpg" },
    { id: 47, name: "Buzz And Woody", url: "https://i.imgflip.com/1b90.jpg" },
    { id: 48, name: "Grim Reaper Doors", url: "https://i.imgflip.com/4aq52p.jpg" },
    { id: 49, name: "Knight Looking At Butterfly", url: "https://i.imgflip.com/1o00in.jpg" },
    { id: 50, name: "IQ Curve", url: "https://i.imgflip.com/65939r.jpg" },
    { id: 51, name: "Monkey Looking Away", url: "https://i.imgflip.com/3slu06.jpg" },
    { id: 52, name: "Confused Math Lady", url: "https://i.imgflip.com/1w7ygt.jpg" },
    { id: 53, name: "Bike Fall", url: "https://i.imgflip.com/15bfif.jpg" },
    { id: 54, name: "Flex Tape", url: "https://i.imgflip.com/2dxkwi.jpg" },
    { id: 55, name: "Two Paths", url: "https://i.imgflip.com/24mf6o.jpg" },
    { id: 56, name: "Three Dragons", url: "https://i.imgflip.com/2rszdo.jpg" },
    { id: 57, name: "I Fear No Man", url: "https://i.imgflip.com/1yxkcp.jpg" },
    { id: 58, name: "Spiderman Pointing", url: "https://i.imgflip.com/1tkjq9.jpg" },
    { id: 59, name: "Mother Ignoring Kid", url: "https://i.imgflip.com/2wifvo.jpg" },
    { id: 60, name: "Blank White", url: "https://i.imgflip.com/1g3a5m.jpg" }
];

// --- App State ---
const TEMPLATES_PER_PAGE = 36;
let currentPage = 1;
let filteredTemplates = [...MEME_TEMPLATES];
let currentMemeImage = null;

// --- DOM Elements ---
const homepageView = document.getElementById('homepageView');
const editorView = document.getElementById('editorView');
const templatesGrid = document.getElementById('templatesGrid');
const searchInput = document.getElementById('searchInput');
const pagination = document.getElementById('pagination');
const noResults = document.getElementById('noResults');
const themeToggle = document.getElementById('themeToggle');
const logoLink = document.getElementById('logoLink');

// Editor elements
const memeCanvas = document.getElementById('memeCanvas');
const ctx = memeCanvas.getContext('2d');
const textInput1 = document.getElementById('textInput1');
const textInput2 = document.getElementById('textInput2');
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');
const backBtn = document.getElementById('backBtn');
const expandBtn = document.getElementById('expandBtn');
const uploadImageBtn = document.getElementById('uploadImageBtn');
const addTextBtn = document.getElementById('addTextBtn');
const editorFileInput = document.getElementById('editorFileInput');
const customTemplateBtn = document.getElementById('customTemplateBtn');
const customFileInput = document.getElementById('customFileInput');
const toast = document.getElementById('toast');

// --- Theme Management ---
function initTheme() {
    const saved = localStorage.getItem('memehub-theme');
    if (saved === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        updateThemeIcons(true);
    }
}

function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('memehub-theme', 'light');
    } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('memehub-theme', 'dark');
    }
    updateThemeIcons(!isDark);
}

function updateThemeIcons(isDark) {
    const moon = document.querySelector('.icon-moon');
    const sun = document.querySelector('.icon-sun');
    if (isDark) {
        moon.style.display = 'none';
        sun.style.display = 'block';
    } else {
        moon.style.display = 'block';
        sun.style.display = 'none';
    }
}

// --- Template Rendering ---
function renderTemplates() {
    const start = (currentPage - 1) * TEMPLATES_PER_PAGE;
    const end = start + TEMPLATES_PER_PAGE;
    const pageTemplates = filteredTemplates.slice(start, end);

    templatesGrid.innerHTML = '';

    if (pageTemplates.length === 0) {
        noResults.style.display = 'block';
        pagination.style.display = 'none';
        return;
    }

    noResults.style.display = 'none';

    pageTemplates.forEach((tpl, index) => {
        const card = document.createElement('div');
        card.className = 'template-card';
        card.style.animationDelay = `${index * 0.03}s`;
        card.setAttribute('data-id', tpl.id);

        card.innerHTML = `
            <img 
                class="template-image" 
                src="${tpl.url}" 
                alt="${tpl.name}" 
                loading="lazy"
                onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22 viewBox=%220 0 200 200%22><rect width=%22200%22 height=%22200%22 fill=%22%23e0e0e0%22/><text x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22sans-serif%22 font-size=%2216%22 fill=%22%23999%22>No Image</text></svg>'"
            >
            <p class="template-title">${tpl.name}</p>
        `;

        card.addEventListener('click', () => openEditor(tpl));
        templatesGrid.appendChild(card);
    });

    renderPagination();
}

// --- Pagination ---
function renderPagination() {
    const totalPages = Math.ceil(filteredTemplates.length / TEMPLATES_PER_PAGE);

    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }

    pagination.style.display = 'flex';
    pagination.innerHTML = '';

    // Previous button
    const prevBtn = createPageBtn('Previous', currentPage > 1, () => {
        currentPage--;
        renderTemplates();
        scrollToGrid();
    });
    pagination.appendChild(prevBtn);

    // Page number buttons
    for (let i = 1; i <= totalPages; i++) {
        const btn = createPageBtn(i.toString(), true, () => {
            currentPage = i;
            renderTemplates();
            scrollToGrid();
        });
        if (i === currentPage) btn.classList.add('active');
        pagination.appendChild(btn);
    }

    // Next button
    const nextBtn = createPageBtn('Next', currentPage < totalPages, () => {
        currentPage++;
        renderTemplates();
        scrollToGrid();
    });
    pagination.appendChild(nextBtn);
}

function createPageBtn(text, enabled, onClick) {
    const btn = document.createElement('button');
    btn.className = 'page-btn';
    btn.textContent = text;
    btn.disabled = !enabled;
    if (enabled) btn.addEventListener('click', onClick);
    return btn;
}

function scrollToGrid() {
    document.querySelector('.custom-template-section').scrollIntoView({ behavior: 'smooth' });
}

// --- Search ---
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    filteredTemplates = MEME_TEMPLATES.filter(tpl =>
        tpl.name.toLowerCase().includes(query)
    );
    currentPage = 1;
    renderTemplates();
}

// --- Editor ---
function openEditor(template) {
    homepageView.style.display = 'none';
    editorView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Reset inputs
    textInput1.value = '';
    textInput2.value = '';

    // Load the meme image
    loadImageToCanvas(template.url);
}

function loadImageToCanvas(src) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
        currentMemeImage = img;

        // Set canvas size to image size (capped for performance)
        const maxW = 800;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
            h = (maxW / w) * h;
            w = maxW;
        }

        memeCanvas.width = w;
        memeCanvas.height = h;
        drawMeme();
    };
    img.onerror = function () {
        // Fallback: draw a placeholder
        memeCanvas.width = 500;
        memeCanvas.height = 500;
        ctx.fillStyle = '#e0e0e0';
        ctx.fillRect(0, 0, 500, 500);
        ctx.fillStyle = '#999';
        ctx.font = '20px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Failed to load image', 250, 250);
    };
    img.src = src;
}

function drawMeme() {
    if (!currentMemeImage) return;

    const w = memeCanvas.width;
    const h = memeCanvas.height;

    // Draw image
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(currentMemeImage, 0, 0, w, h);

    // Draw text
    const topText = textInput1.value.toUpperCase();
    const bottomText = textInput2.value.toUpperCase();

    const fontSize = Math.max(w * 0.07, 20);
    ctx.font = `900 ${fontSize}px Impact, 'Arial Black', sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = fontSize * 0.12;
    ctx.strokeStyle = '#000';
    ctx.fillStyle = '#fff';
    ctx.lineJoin = 'round';

    // Top text
    if (topText) {
        const lines = wrapText(ctx, topText, w * 0.9, fontSize);
        lines.forEach((line, i) => {
            const y = fontSize * 1.2 + i * fontSize * 1.15;
            ctx.strokeText(line, w / 2, y);
            ctx.fillText(line, w / 2, y);
        });
    }

    // Bottom text
    if (bottomText) {
        const lines = wrapText(ctx, bottomText, w * 0.9, fontSize);
        const totalHeight = lines.length * fontSize * 1.15;
        lines.forEach((line, i) => {
            const y = h - totalHeight + i * fontSize * 1.15 - fontSize * 0.1;
            ctx.strokeText(line, w / 2, y);
            ctx.fillText(line, w / 2, y);
        });
    }
}

function wrapText(context, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';

    for (const word of words) {
        const testLine = currentLine ? currentLine + ' ' + word : word;
        if (context.measureText(testLine).width > maxWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = testLine;
        }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
}

function closeEditor() {
    editorView.style.display = 'none';
    homepageView.style.display = 'block';
    currentMemeImage = null;
}

// --- Download & Copy ---
function downloadMeme() {
    drawMeme(); // Ensure latest text
    memeCanvas.toBlob(blob => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'memehub-meme.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('✅ Meme downloaded!');
    }, 'image/png');
}

async function copyMeme() {
    drawMeme(); // Ensure latest text
    try {
        const blob = await new Promise(resolve => memeCanvas.toBlob(resolve, 'image/png'));
        await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
        ]);
        showToast('📋 Copied to clipboard!');
    } catch (err) {
        showToast('❌ Copy failed — try downloading instead');
    }
}

// --- Toast Notification ---
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// --- Custom Template Upload ---
function handleCustomUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (event) {
        homepageView.style.display = 'none';
        editorView.style.display = 'block';
        textInput1.value = '';
        textInput2.value = '';
        loadImageToCanvas(event.target.result);
    };
    reader.readAsDataURL(file);
}

function handleEditorUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (event) {
        loadImageToCanvas(event.target.result);
    };
    reader.readAsDataURL(file);
}

// --- Expand View ---
let isExpanded = false;
function toggleExpand() {
    isExpanded = !isExpanded;
    const preview = document.querySelector('.editor-preview');
    const controls = document.querySelector('.editor-controls');
    const layout = document.querySelector('.editor-layout');

    if (isExpanded) {
        controls.style.display = 'none';
        layout.style.gridTemplateColumns = '1fr';
        expandBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
            Collapse
        `;
    } else {
        controls.style.display = 'flex';
        layout.style.gridTemplateColumns = '1fr 1fr';
        expandBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
            Expand
        `;
    }
}

// --- Event Listeners ---
themeToggle.addEventListener('click', toggleTheme);
searchInput.addEventListener('input', handleSearch);
backBtn.addEventListener('click', closeEditor);
downloadBtn.addEventListener('click', downloadMeme);
copyBtn.addEventListener('click', copyMeme);
expandBtn.addEventListener('click', toggleExpand);

textInput1.addEventListener('input', drawMeme);
textInput2.addEventListener('input', drawMeme);

customTemplateBtn.addEventListener('click', () => customFileInput.click());
customFileInput.addEventListener('change', handleCustomUpload);

uploadImageBtn.addEventListener('click', () => editorFileInput.click());
editorFileInput.addEventListener('change', handleEditorUpload);

addTextBtn.addEventListener('click', () => {
    textInput1.focus();
    showToast('💡 Type in the text fields below');
});

logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    closeEditor();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Initialize ---
initTheme();
renderTemplates();