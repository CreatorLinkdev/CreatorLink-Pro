// ==========================================
// TAB NAVIGATION
// ==========================================
const tabGenerator = document.getElementById('tabGenerator');
const tabBio = document.getElementById('tabBio');
const tabCatalog = document.getElementById('tabCatalog');
const generatorView = document.getElementById('generatorView');
const bioView = document.getElementById('bioView');
const catalogView = document.getElementById('catalogView');

function switchTab(tab) {
  tabGenerator.classList.remove('active');
  tabBio.classList.remove('active');
  tabCatalog.classList.remove('active');
  generatorView.classList.add('hidden');
  bioView.classList.add('hidden');
  catalogView.classList.add('hidden');

  if (tab === 'generator') {
    tabGenerator.classList.add('active');
    generatorView.classList.remove('hidden');
  } else if (tab === 'bio') {
    tabBio.classList.add('active');
    bioView.classList.remove('hidden');
    updateBioPreview();
  } else if (tab === 'catalog') {
    tabCatalog.classList.add('active');
    catalogView.classList.remove('hidden');
    renderCatalog();
  }
}

// ==========================================
// PART 1: SMART LINK & QR GENERATOR
// ==========================================
const platformSelect = document.getElementById('platformSelect');
const waFields = document.getElementById('waFields');
const handleFields = document.getElementById('handleFields');
const handleLabel = document.getElementById('handleLabel');
const handleInput = document.getElementById('handleInput');
const countryCode = document.getElementById('countryCode');
const phoneInput = document.getElementById('phoneInput');
const msgSection = document.getElementById('msgSection');
const msgLabel = document.getElementById('msgLabel');
const msgInput = document.getElementById('msgInput');
const waTemplates = document.getElementById('waTemplates');
const ytOptions = document.getElementById('ytOptions');
const ytSubCheck = document.getElementById('ytSubCheck');
const deepLinkOption = document.getElementById('deepLinkOption');
const appDeepCheck = document.getElementById('appDeepCheck');

const resultCard = document.getElementById('resultCard');
const outputLink = document.getElementById('outputLink');
const testLinkBtn = document.getElementById('testLinkBtn');
const qrSection = document.getElementById('qrSection');
const qrImage = document.getElementById('qrImage');
const historySection = document.getElementById('historySection');
const historyList = document.getElementById('historyList');

let savedLinks = JSON.parse(localStorage.getItem('creatorSavedLinks')) || new Array();
renderHistory();

function switchPlatform() {
  const plat = platformSelect.value;

  waFields.classList.add('hidden');
  handleFields.classList.add('hidden');
  msgSection.classList.add('hidden');
  waTemplates.classList.add('hidden');
  ytOptions.classList.add('hidden');
  deepLinkOption.classList.add('hidden');
  appDeepCheck.checked = false;
  handleInput.value = '';

  if (plat === 'whatsapp') {
    waFields.classList.remove('hidden');
    msgSection.classList.remove('hidden');
    waTemplates.classList.remove('hidden');
    msgLabel.innerText = 'Pre-filled Customer Message';
    msgInput.placeholder = 'Hi! I saw your page and I would like to place an order...';
  } else if (plat === 'youtube') {
    handleFields.classList.remove('hidden');
    ytOptions.classList.remove('hidden');
    deepLinkOption.classList.remove('hidden');
    handleLabel.innerText = 'YouTube Handle (without @)';
    handleInput.placeholder = 'e.g. MKBHD';
  } else if (plat === 'instagram') {
    handleFields.classList.remove('hidden');
    deepLinkOption.classList.remove('hidden');
    handleLabel.innerText = 'Instagram Username (without @)';
    handleInput.placeholder = 'e.g. donjazzy';
  } else if (plat === 'tiktok') {
    handleFields.classList.remove('hidden');
    deepLinkOption.classList.remove('hidden');
    handleLabel.innerText = 'TikTok Username (without @)';
    handleInput.placeholder = 'e.g. khaby.lame';
  } else if (plat === 'snapchat') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Snapchat Username';
    handleInput.placeholder = 'e.g. djkhaled';
  } else if (plat === 'linkedin') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'LinkedIn Profile Slug (after /in/)';
    handleInput.placeholder = 'e.g. john-doe-123';
  } else if (plat === 'facebook') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Facebook Page Username';
    handleInput.placeholder = 'e.g. Meta';
  } else if (plat === 'twitter') {
    msgSection.classList.remove('hidden');
    msgLabel.innerText = 'Pre-filled Tweet / X Post Text';
    msgInput.placeholder = 'Check out my new project! 🚀';
  } else if (plat === 'twitch') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Twitch Channel Name';
    handleInput.placeholder = 'e.g. shroud';
  } else if (plat === 'telegram') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Telegram Username (without @)';
    handleInput.placeholder = 'e.g. durov';
  } else if (plat === 'discord') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Discord Invite Code (after discord.gg/)';
    handleInput.placeholder = 'e.g. valorant';
  } else if (plat === 'spotify') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Artist or Song Name';
    handleInput.placeholder = 'e.g. Burna Boy';
  } else if (plat === 'applemusic') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Artist or Song Name';
    handleInput.placeholder = 'e.g. Wizkid';
  } else if (plat === 'selar') {
    handleFields.classList.remove('hidden');
    handleLabel.innerText = 'Your Selar Store Handle';
    handleInput.placeholder = 'e.g. lagoskicks';
  }
}

function setTemplate(type) {
  if (type === 'order') {
    msgInput.value = 'Hello! I saw your page and I would like to place an order.';
  } else if (type === 'price') {
    msgInput.value = 'Hi! Please send me your current price list and delivery rates.';
  } else if (type === 'book') {
    msgInput.value = 'Hello! I would like to book an appointment/session with you.';
  }
}

function generateLink() {
  const s = String.fromCharCode(47);
  const plat = platformSelect.value;
  const forceApp = appDeepCheck.checked;
  let finalUrl = '';

  if (plat === 'whatsapp') {
    let rawPhone = phoneInput.value.replace(/\D/g, '');
    if (rawPhone.length < 7) {
      alert('Please enter a valid phone number.');
      return;
    }
    if (rawPhone.startsWith('0')) {
      rawPhone = rawPhone.substring(1);
    }
    const fullNumber = countryCode.value + rawPhone;
    const message = encodeURIComponent(msgInput.value.trim());
    finalUrl = 'https:' + s + s + 'wa.me' + s + fullNumber;
    if (message.length > 0) {
      finalUrl += '?text=' + message;
    }
  } else if (plat === 'twitter') {
    const tweetText = encodeURIComponent(msgInput.value.trim());
    if (tweetText.length === 0) {
      alert('Please enter the post text you want pre-filled.');
      return;
    }
    finalUrl = 'https:' + s + s + 'twitter.com' + s + 'intent' + s + 'tweet?text=' + tweetText;
  } else {
    let cleanHandle = handleInput.value.trim().replace(/^@/, '');
    if (cleanHandle.length === 0) {
      alert('Please enter a username, name, or handle.');
      return;
    }

    if (plat === 'youtube') {
      const ytPath = 'youtube.com' + s + '@' + cleanHandle + (ytSubCheck.checked ? '?sub_confirmation=1' : '');
      if (forceApp) {
        finalUrl = 'intent:' + s + s + ytPath + '#Intent;package=com.google.android.youtube;scheme=https;end';
      } else {
        finalUrl = 'https:' + s + s + ytPath;
      }
    } else if (plat === 'instagram') {
      const igPath = 'instagram.com' + s + cleanHandle + s;
      if (forceApp) {
        finalUrl = 'intent:' + s + s + igPath + '#Intent;package=com.instagram.android;scheme=https;end';
      } else {
        finalUrl = 'https:' + s + s + igPath;
      }
    } else if (plat === 'tiktok') {
      const ttPath = 'tiktok.com' + s + '@' + cleanHandle;
      if (forceApp) {
        finalUrl = 'intent:' + s + s + ttPath + '#Intent;package=com.zhiliaoapp.musically;scheme=https;end';
      } else {
        finalUrl = 'https:' + s + s + ttPath;
      }
    } else if (plat === 'snapchat') {
      finalUrl = 'https:' + s + s + 'snapchat.com' + s + 'add' + s + cleanHandle;
    } else if (plat === 'linkedin') {
      finalUrl = 'https:' + s + s + 'linkedin.com' + s + 'in' + s + cleanHandle;
    } else if (plat === 'facebook') {
      finalUrl = 'https:' + s + s + 'm.me' + s + cleanHandle;
    } else if (plat === 'twitch') {
      finalUrl = 'https:' + s + s + 'twitch.tv' + s + cleanHandle;
    } else if (plat === 'telegram') {
      finalUrl = 'https:' + s + s + 't.me' + s + cleanHandle;
    } else if (plat === 'discord') {
      finalUrl = 'https:' + s + s + 'discord.gg' + s + cleanHandle;
    } else if (plat === 'spotify') {
      finalUrl = 'https:' + s + s + 'https://spotify.com' + s + 'search' + s + encodeURIComponent(cleanHandle);
    } else if (plat === 'applemusic') {
      finalUrl = 'https:' + s + s + 'https://apple.com' + s + 'ng' + s + 'search?term=' + encodeURIComponent(cleanHandle);
    } else if (plat === 'selar') {
      finalUrl = 'https:' + s + s + 'selar.co' + s + cleanHandle;
    }
  }

  outputLink.value = finalUrl;
  testLinkBtn.href = finalUrl;
  resultCard.classList.remove('hidden');
  qrSection.classList.add('hidden');

  qrImage.src = 'https:' + s + s + 'quickchart.io' + s + 'qr?size=220&text=' + encodeURIComponent(finalUrl);
  saveToHistory(finalUrl);
}

function copyLink() {
  outputLink.select();
  outputLink.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(outputLink.value);

  const copyBtn = document.querySelector('.btn-copy');
  copyBtn.innerText = 'Copied!';
setTimeout(function() {
copyBtn.innerText = 'Copy';
}, 1500);
}
function toggleQR() {
qrSection.classList.toggle('hidden');
}
function saveToHistory(url) {
if (!savedLinks.includes(url)) {
savedLinks.unshift(url);
if (savedLinks.length > 6) {
savedLinks.pop();
}
localStorage.setItem('creatorSavedLinks', JSON.stringify(savedLinks));
renderHistory();
}
}
function renderHistory() {
if (savedLinks.length === 0) {
historySection.classList.add('hidden');
return;
}
historySection.classList.remove('hidden');
historyList.innerHTML = '';
for (let i = 0; i < savedLinks.length; i++) {
const url = savedLinks[i];
const row = document.createElement('div');
row.className = 'history-item';
const textSpan = document.createElement('span');
textSpan.innerText = url;
const btn = document.createElement('button');
btn.innerText = 'Copy';
btn.onclick = (function(linkToCopy, buttonEl) {
return function() {
navigator.clipboard.writeText(linkToCopy);
buttonEl.innerText = 'Done';
setTimeout(function() { buttonEl.innerText = 'Copy'; }, 1200);
};
})(url, btn);
row.appendChild(textSpan);
row.appendChild(btn);
historyList.appendChild(row);
}
}

function clearHistory() {
savedLinks = new Array();
localStorage.removeItem('creatorSavedLinks');
renderHistory();
}

// ==========================================
// PART 2: MINI LINK-IN-BIO PAGE BUILDER
// ==========================================
const bioNameInput = document.getElementById('bioName');
const bioTaglineInput = document.getElementById('bioTagline');
const newBtnTitle = document.getElementById('newBtnTitle');
const newBtnUrl = document.getElementById('newBtnUrl');
const bioLinksEditor = document.getElementById('bioLinksEditor');
const bioPreviewBox = document.getElementById('bioPreviewBox');
const previewAvatar = document.getElementById('previewAvatar');
const previewName = document.getElementById('previewName');
const previewBio = document.getElementById('previewBio');
const previewButtons = document.getElementById('previewButtons');
let currentBioTheme = localStorage.getItem('bioTheme') || 'cyber';
let bioLinks = JSON.parse(localStorage.getItem('bioLinks')) || new Array();
bioNameInput.value = localStorage.getItem('bioName') || '';
bioTaglineInput.value = localStorage.getItem('bioTagline') || '';
updateBioPreview();
function setBioTheme(theme, btnEl) {
currentBioTheme = theme;
localStorage.setItem('bioTheme', theme);
const allThemeBtns = document.querySelectorAll('.theme-btn');
for (let i = 0; i < allThemeBtns.length; i++) {
allThemeBtns[i].classList.remove('active');
}
if (btnEl) {
btnEl.classList.add('active');
}
updateBioPreview();
}
function addBioLink() {
const s = String.fromCharCode(47);
const title = newBtnTitle.value.trim();
let url = newBtnUrl.value.trim();
if (title.length === 0 || url.length === 0) {
alert('Please enter both a button label and a link.');
return;
}
if (!url.startsWith('http:') && !url.startsWith('https:') && !url.startsWith('intent:')) {
url = 'https:' + s + s + url;
}
bioLinks.push({ title: title, url: url });
localStorage.setItem('bioLinks', JSON.stringify(bioLinks));
newBtnTitle.value = '';
newBtnUrl.value = '';
updateBioPreview();
}
function removeBioLink(index) {
bioLinks.splice(index, 1);
localStorage.setItem('bioLinks', JSON.stringify(bioLinks));
updateBioPreview();
}
function updateBioPreview() {
const nameVal = bioNameInput.value.trim() || 'Your Brand Name';
const tagVal = bioTaglineInput.value.trim() || 'Your short bio appears right here.';
localStorage.setItem('bioName', bioNameInput.value);
localStorage.setItem('bioTagline', bioTaglineInput.value);
previewName.innerText = nameVal;
previewBio.innerText = tagVal;
previewAvatar.innerText = nameVal.charAt(0).toUpperCase();
bioPreviewBox.className = 'bio-preview theme-' + currentBioTheme;
previewButtons.innerHTML = '';
bioLinksEditor.innerHTML = '';
if (bioLinks.length === 0) {
const emptyNote = document.createElement('div');
emptyNote.style.fontSize = '12px';
emptyNote.style.color = 'rgba(255,255,255,0.6)';
emptyNote.innerText = 'No buttons added yet — add your links above!';
previewButtons.appendChild(emptyNote);
return;
}

  for (let i = 0; i < bioLinks.length; i++) {
const item = bioLinks[i];
const a = document.createElement('a');
a.className = 'preview-link-btn';
a.href = item.url;
a.target = '_blank';
a.innerText = item.title;
previewButtons.appendChild(a);
const row = document.createElement('div');
row.className = 'editor-item';
const labelSpan = document.createElement('span');
labelSpan.innerText = item.title;
const delBtn = document.createElement('button');
delBtn.className = 'del-btn';
delBtn.innerText = 'Remove';
delBtn.onclick = (function(idx) {
return function() { removeBioLink(idx); };
})(i);
row.appendChild(labelSpan);
row.appendChild(delBtn);
bioLinksEditor.appendChild(row);
}
}
function downloadBioPage() {
const s = String.fromCharCode(47);
const nameVal = bioNameInput.value.trim() || 'My Links';
const tagVal = bioTaglineInput.value.trim() || '';
const initial = nameVal.charAt(0).toUpperCase();
let bgCss = 'linear-gradient(135deg, #0f172a, #1e1b4b)';
if (currentBioTheme === 'emerald') bgCss = 'linear-gradient(135deg, #064e3b, #022c22)';
if (currentBioTheme === 'gold') bgCss = 'linear-gradient(135deg, #292007, #120e03)';
if (currentBioTheme === 'sunset') bgCss = 'linear-gradient(135deg, #4c0519, #7c2d12)';
let buttonsHtml = '';
for (let i = 0; i < bioLinks.length; i++) {
buttonsHtml += '' + bioLinks[i].title + '<' + s + 'a>';
}
const standaloneHtml = '' +
'' +
'' + nameVal + '<' + s + 'title>' +
'body{margin:0;min-height:100vh;background:' + bgCss + ';color:white;font-family:sans-serif;display:flex;justify-content:center;align-items:center;padding:20px;box-sizing:border-box;}' +
'.card{width:100%;max-width:400px;text-align:center;}' +
'.avatar{width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,0.15);font-size:32px;font-weight:bold;display:flex;justify-content:center;align-items:center;margin:0 auto 14px auto;border:2px solid rgba(255,255,255,0.3);}' +
'h1{margin:0 0 8px 0;font-size:24px;}p{margin:0 0 24px 0;font-size:14px;opacity:0.85;}' +
'.btn{display:block;background:rgba(255,255,255,0.15);color:white;text-decoration:none;padding:15px;border-radius:12px;font-weight:bold;margin-bottom:12px;border:1px solid rgba(255,255,255,0.25);}' +
'.foot{margin-top:24px;font-size:11px;opacity:0.6;}' +
'<' + s + 'style><' + s + 'head>' +
'' + initial + '<' + s + 'div>' +
'' + nameVal + '<' + s + 'h1>' + tagVal + '<' + s + 'p>' +
buttonsHtml +
'Built with CreatorLink Pro<' + s + 'div>' +
'<' + s + 'div><' + s + 'body><' + s + 'html>';
const blob = new Blob([standaloneHtml], { type: 'text/html' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'my-bio-page.html';
link.click();
}

// ==========================================
// PART 3: WHATSAPP PRODUCT CATALOG & CART
// ==========================================
const catCurrency = document.getElementById('catCurrency');
const catPhone = document.getElementById('catPhone');
const prodNameInput = document.getElementById('prodNameInput');
const prodPriceInput = document.getElementById('prodPriceInput');
const catalogSearch = document.getElementById('catalogSearch');
const customOrderNote = document.getElementById('customOrderNote');
const catalogList = document.getElementById('catalogList');
const cartTotalDisplay = document.getElementById('cartTotalDisplay');
let catalogProducts = JSON.parse(localStorage.getItem('waCatalogProducts')) || new Array();
catPhone.value = localStorage.getItem('waCatalogPhone') || '';
renderCatalog();
function loadDemoItems() {
catalogProducts = [
{ name: 'Sample Item 1', price: 5000, qty: 0 },
{ name: 'Sample Item 2', price: 12000, qty: 0 }
];
localStorage.setItem('waCatalogProducts', JSON.stringify(catalogProducts));
renderCatalog();
}
function addCatalogItem() {
const name = prodNameInput.value.trim();
const price = Number(prodPriceInput.value);
if (name.length === 0 || price <= 0) {
alert('Please enter a product name and a valid price.');
return;
}
catalogProducts.push({ name: name, price: price, qty: 0 });
localStorage.setItem('waCatalogProducts', JSON.stringify(catalogProducts));
prodNameInput.value = '';
prodPriceInput.value = '';
renderCatalog();
}
function updateQty(index, delta) {
catalogProducts[index].qty += delta;
if (catalogProducts[index].qty < 0) {
catalogProducts[index].qty = 0;
}
renderCatalog();
}
function removeProduct(index) {
catalogProducts.splice(index, 1);
localStorage.setItem('waCatalogProducts', JSON.stringify(catalogProducts));
renderCatalog();
}
function resetCart() {
for (let i = 0; i < catalogProducts.length; i++) {
catalogProducts[i].qty = 0;
}
customOrderNote.value = '';
renderCatalog();
}

function renderCatalog() {
const curr = catCurrency.value;
catalogList.innerHTML = '';
if (catalogProducts.length === 0) {
catalogList.innerHTML = '' +
'Your store is empty! Add your products above or ' +
'load demo items.' +
'';
cartTotalDisplay.innerText = curr + '0';
return;
}
const query = (catalogSearch.value || '').toLowerCase().trim();
let grandTotal = 0;
let visibleCount = 0;
for (let i = 0; i < catalogProducts.length; i++) {
const item = catalogProducts[i];
grandTotal += item.price * item.qty;
if (query.length > 0 && !item.name.toLowerCase().includes(query)) {
continue;
}
visibleCount++;
const card = document.createElement('div');
card.className = 'prod-card';
const infoDiv = document.createElement('div');
infoDiv.className = 'prod-info';
const titleDiv = document.createElement('div');
titleDiv.className = 'prod-title';
titleDiv.innerText = item.name;
const priceDiv = document.createElement('div');
priceDiv.className = 'prod-price';
priceDiv.innerText = curr + item.price.toLocaleString();
infoDiv.appendChild(titleDiv);
infoDiv.appendChild(priceDiv);
const controls = document.createElement('div');
controls.className = 'qty-controls';
const minusBtn = document.createElement('button');
minusBtn.className = 'qty-btn';
minusBtn.innerText = '-';
minusBtn.onclick = (function(idx) {
return function() { updateQty(idx, -1); };
})(i);
const qtySpan = document.createElement('span');
qtySpan.className = 'qty-val';
qtySpan.innerText = item.qty;
const plusBtn = document.createElement('button');
plusBtn.className = 'qty-btn';
plusBtn.innerText = '+';
plusBtn.onclick = (function(idx) {
return function() { updateQty(idx, 1); };
})(i);
const delBtn = document.createElement('button');
delBtn.className = 'prod-del';
delBtn.innerText = '✕';
delBtn.onclick = (function(idx) {
return function() { removeProduct(idx); };
})(i);
controls.appendChild(minusBtn);
controls.appendChild(qtySpan);
controls.appendChild(plusBtn);
controls.appendChild(delBtn);
card.appendChild(infoDiv);
card.appendChild(controls);
catalogList.appendChild(card);
}

  if (visibleCount === 0) {
const emptyMsg = document.createElement('div');
emptyMsg.style.textAlign = 'center';
emptyMsg.style.color = '#8696a0';
emptyMsg.style.fontSize = '13px';
emptyMsg.style.padding = '12px';
emptyMsg.innerText = 'No matching item listed — type what you need in the custom request box below!';
catalogList.appendChild(emptyMsg);
}
cartTotalDisplay.innerText = curr + grandTotal.toLocaleString();
}

function sendCatalogOrder() {
  const s = String.fromCharCode(47);
  const curr = catCurrency.value;
  let cleanPhone = catPhone.value.replace(/\D/g, '');

  if (cleanPhone.length < 10) {
    alert('Please enter your Vendor WhatsApp number with country code (e.g. 2348012345678).');
    return;
  }
  localStorage.setItem('waCatalogPhone', cleanPhone);

  let orderLines = new Array();
  let grandTotal = 0;

  for (let i = 0; i < catalogProducts.length; i++) {
    const item = catalogProducts[i];
    if (item.qty > 0) {
      const sub = item.price * item.qty;
      grandTotal += sub;
      orderLines.push('• ' + item.qty + 'x ' + item.name + ' (' + curr + sub.toLocaleString() + ')');
    }
  }

  // Grabs the custom/unlisted request text
  const customNote = document.getElementById('customOrderNote').value.trim();

  if (orderLines.length === 0 && customNote.length === 0) {
    alert('Select at least one product OR type a custom request below!');
    return;
  }

  let receiptText = 'Hello! I would like to place an order/inquiry:\n\n';
  if (orderLines.length > 0) {
    receiptText += orderLines.join('\n') + '\n\n*Estimated Total: ' + curr + grandTotal.toLocaleString() + '*\n';
  }
  if (customNote.length > 0) {
    receiptText += '\n📝 *Custom Request / Unlisted Item:*\n' + customNote;
  }

  const waOrderUrl = 'https:' + s + s + 'wa.me' + s + cleanPhone + '?text=' + encodeURIComponent(receiptText);
  window.open(waOrderUrl, '_blank');
}

function downloadStorePage() {
const s = String.fromCharCode(47);
const curr = catCurrency.value;
let cleanPhone = catPhone.value.replace(/\D/g, '') || '2348000000000';
const brandName = bioNameInput.value.trim() || 'Our Store Catalog';
const productsJson = JSON.stringify(catalogProducts.map(function(p) {
return { name: p.name, price: p.price, qty: 0 };
}));
const storeHtml = '' +
'' + brandName + '<' + s + 'title>' +
'body{margin:0;background:#0b141a;color:#e9edef;font-family:sans-serif;padding:20px;display:flex;justify-content:center;}' +
'.box{width:100%;max-width:420px;}h1{text-align:center;color:#25d366;margin-bottom:14px;}' +
'input,textarea{width:100%;box-sizing:border-box;background:#202c33;border:1px solid #2a3942;color:white;padding:12px;border-radius:10px;margin-bottom:12px;font-size:14px;}' +
'.item{background:#111b21;border:1px solid #222e35;padding:14px;border-radius:12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;}' +
'.qty{display:flex;align-items:center;gap:10px;}button.q{width:32px;height:32px;border-radius:8px;border:1px solid #25d366;background:#202c33;color:#25d366;font-size:18px;font-weight:bold;}' +
'.tot{background:#111b21;border:1px solid #25d366;padding:16px;border-radius:12px;display:flex;justify-content:space-between;font-size:18px;font-weight:bold;margin:12px 0;}' +
'.checkout{width:100%;background:#25d366;color:#0b141a;border:none;padding:16px;border-radius:12px;font-size:16px;font-weight:bold;}' +
'<' + s + 'style><' + s + 'head>' + brandName + '<' + s + 'h1>' +
'' +
'<' + s + 'div>' +
'<' + s + 'textarea>' +
'Total:<' + s + 'span>' + curr + '0<' + s + 'span><' + s + 'div>' +
'💬 Send Order on WhatsApp<' + s + 'button>' +
'' +
'var items=' + productsJson + ';var curr="' + curr + '";var phone="' + cleanPhone + '";' +
'function render(){var q=document.getElementById("srch").value.toLowerCase();var h="";var tot=0;' +
'for(var i=0;i<items.length;i++){tot+=items[i].priceitems[i].qty;if(q&&items[i].name.toLowerCase().indexOf(q)===-1)continue;' +
'h+=""+items[i].name+"<' + s + 'b>"+curr+items[i].price.toLocaleString()+"<' + s + 'div><' + s + 'div>"+' +
'"<button class=q onclick=chg("+i+",-1)>-<' + s + 'button>"+items[i].qty+"<' + s + 'span><button class=q onclick=chg("+i+",1)>+<' + s + 'button><' + s + 'div><' + s + 'div>";}' +
'if(!h)h="Not listed? Type your request below!<" + s + "p>";' +
'document.getElementById("list").innerHTML=h;document.getElementById("t").innerText=curr+tot.toLocaleString();}' +
'function chg(i,d){items[i].qty=Math.max(0,items[i].qty+d);render();}' +
'function order(){var lines=new Array();var tot=0;for(var i=0;i<items.length;i++){if(items[i].qty>0){var sub=items[i].priceitems[i].qty;tot+=sub;lines.push("• "+items[i].qty+"x "+items[i].name+" ("+curr+sub.toLocaleString()+")");}}' +
'var n=document.getElementById("note").value.trim();if(!lines.length&&!n)return alert("Select an item or type a request!");' +
'var msg="Hello! New Order/Inquiry:\n\n";if(lines.length)msg+=lines.join("\n")+"\n\nTotal: "+curr+tot.toLocaleString()+"\n";' +
'if(n)msg+="\nCustom Request: "+n;window.open("https:' + s + s + 'wa.me' + s + '"+phone+"?text="+encodeURIComponent(msg));}render();' +
'<' + s + 'script><' + s + 'div><' + s + 'body><' + s + 'html>';
const blob = new Blob([storeHtml], { type: 'text/html' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'whatsapp-store.html';
link.click();
}