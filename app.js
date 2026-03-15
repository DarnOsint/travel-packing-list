(() => {
    const STORAGE_KEY = 'travel-packing-lists';

    const packingData = {
        common: {
            Clothing: [
                { name: 'Underwear', perDay: 1 },
                { name: 'Socks', perDay: 1 },
                { name: 'T-shirts', perDay: 0.7 },
                { name: 'Pants/Shorts', perDay: 0.4 },
                { name: 'Pajamas', perDay: 0.15 },
                { name: 'Light jacket', perDay: 0 }
            ],
            Toiletries: [
                { name: 'Toothbrush', qty: 1 },
                { name: 'Toothpaste', qty: 1 },
                { name: 'Deodorant', qty: 1 },
                { name: 'Shampoo', qty: 1 },
                { name: 'Soap/Body wash', qty: 1 },
                { name: 'Sunscreen', qty: 1 },
                { name: 'Razor', qty: 1 },
                { name: 'Lip balm', qty: 1 }
            ],
            Electronics: [
                { name: 'Phone charger', qty: 1 },
                { name: 'Power bank', qty: 1 },
                { name: 'Headphones', qty: 1 },
                { name: 'Travel adapter', qty: 1 }
            ],
            Documents: [
                { name: 'Passport/ID', qty: 1 },
                { name: 'Travel insurance docs', qty: 1 },
                { name: 'Boarding passes', qty: 1 },
                { name: 'Hotel reservations', qty: 1 },
                { name: 'Credit/Debit cards', qty: 1 },
                { name: 'Emergency contacts list', qty: 1 }
            ],
            Essentials: [
                { name: 'Wallet', qty: 1 },
                { name: 'Keys', qty: 1 },
                { name: 'Water bottle', qty: 1 },
                { name: 'Day bag/Backpack', qty: 1 },
                { name: 'Medications', qty: 1 },
                { name: 'Snacks', qty: 1 },
                { name: 'Tissues', qty: 1 }
            ]
        },
        tripExtras: {
            beach: {
                Clothing: [
                    { name: 'Swimsuit', qty: 2 },
                    { name: 'Flip flops', qty: 1 },
                    { name: 'Cover-up/Sarong', qty: 1 },
                    { name: 'Sun hat', qty: 1 }
                ],
                Essentials: [
                    { name: 'Beach towel', qty: 1 },
                    { name: 'Sunglasses', qty: 1 },
                    { name: 'Waterproof phone pouch', qty: 1 },
                    { name: 'Aloe vera gel', qty: 1 }
                ]
            },
            business: {
                Clothing: [
                    { name: 'Dress shirts', perDay: 0.8 },
                    { name: 'Suit/Blazer', qty: 1 },
                    { name: 'Dress shoes', qty: 1 },
                    { name: 'Tie/Accessories', qty: 2 },
                    { name: 'Belt', qty: 1 }
                ],
                Electronics: [
                    { name: 'Laptop', qty: 1 },
                    { name: 'Laptop charger', qty: 1 },
                    { name: 'USB drive', qty: 1 }
                ],
                Documents: [
                    { name: 'Business cards', qty: 1 },
                    { name: 'Meeting agenda', qty: 1 }
                ]
            },
            camping: {
                Clothing: [
                    { name: 'Hiking boots', qty: 1 },
                    { name: 'Rain jacket', qty: 1 },
                    { name: 'Thermal base layer', qty: 1 },
                    { name: 'Quick-dry towel', qty: 1 }
                ],
                Essentials: [
                    { name: 'Tent', qty: 1 },
                    { name: 'Sleeping bag', qty: 1 },
                    { name: 'Sleeping pad', qty: 1 },
                    { name: 'Flashlight/Headlamp', qty: 1 },
                    { name: 'Multi-tool/Knife', qty: 1 },
                    { name: 'Fire starter/Matches', qty: 1 },
                    { name: 'Cooking gear', qty: 1 },
                    { name: 'Insect repellent', qty: 1 },
                    { name: 'First aid kit', qty: 1 },
                    { name: 'Map/Compass', qty: 1 }
                ]
            },
            city: {
                Clothing: [
                    { name: 'Comfortable walking shoes', qty: 1 },
                    { name: 'Casual evening outfit', qty: 1 },
                    { name: 'Umbrella', qty: 1 }
                ],
                Essentials: [
                    { name: 'City map/Guidebook', qty: 1 },
                    { name: 'Sunglasses', qty: 1 },
                    { name: 'Reusable shopping bag', qty: 1 }
                ]
            },
            winter: {
                Clothing: [
                    { name: 'Heavy winter coat', qty: 1 },
                    { name: 'Thermal underwear', qty: 2 },
                    { name: 'Wool sweaters', qty: 2 },
                    { name: 'Winter boots', qty: 1 },
                    { name: 'Warm hat/Beanie', qty: 1 },
                    { name: 'Gloves', qty: 1 },
                    { name: 'Scarf', qty: 1 },
                    { name: 'Thick socks', perDay: 1 }
                ],
                Essentials: [
                    { name: 'Hand warmers', qty: 4 },
                    { name: 'Moisturizer', qty: 1 },
                    { name: 'Thermos', qty: 1 }
                ]
            }
        }
    };

    const categoryIcons = {
        Clothing: '👕',
        Toiletries: '🧴',
        Electronics: '🔌',
        Documents: '📄',
        Essentials: '🎒'
    };

    let currentList = null;

    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    function init() {
        $('#generateBtn').addEventListener('click', generateList);
        $('#saveBtn').addEventListener('click', saveCurrentList);
        $('#clearBtn').addEventListener('click', clearList);
        $('#addItemBtn').addEventListener('click', addCustomItem);
        $('#addItemInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') addCustomItem();
        });
        renderSavedLists();
    }

    function generateList() {
        const destination = $('#destination').value.trim();
        const duration = parseInt($('#duration').value) || 7;
        const tripType = $('#tripType').value;

        if (!destination) {
            $('#destination').focus();
            return;
        }

        const items = {};
        const categories = ['Clothing', 'Toiletries', 'Electronics', 'Documents', 'Essentials'];

        categories.forEach((cat) => {
            items[cat] = [];
        });

        // Add common items
        for (const cat of categories) {
            const commonItems = packingData.common[cat] || [];
            commonItems.forEach((item) => {
                const qty = item.perDay != null
                    ? Math.max(1, Math.ceil(item.perDay * duration))
                    : (item.qty || 1);
                items[cat].push({ name: item.name, qty, checked: false, custom: false });
            });
        }

        // Add trip-specific extras
        const extras = packingData.tripExtras[tripType] || {};
        for (const cat of Object.keys(extras)) {
            if (!items[cat]) items[cat] = [];
            extras[cat].forEach((item) => {
                const qty = item.perDay != null
                    ? Math.max(1, Math.ceil(item.perDay * duration))
                    : (item.qty || 1);
                items[cat].push({ name: item.name, qty, checked: false, custom: false });
            });
        }

        currentList = {
            destination,
            duration,
            tripType,
            items,
            createdAt: new Date().toISOString()
        };

        renderPackingList();
    }

    function renderPackingList() {
        if (!currentList) return;

        const { destination, duration, tripType, items } = currentList;

        $('#packingSection').style.display = 'block';
        $('#listTitle').textContent = `${destination} — ${duration} days (${tripType})`;

        // Populate category select for adding items
        const addCatSelect = $('#addCategory');
        addCatSelect.innerHTML = '';
        Object.keys(items).forEach((cat) => {
            const opt = document.createElement('option');
            opt.value = cat;
            opt.textContent = `${categoryIcons[cat] || '📦'} ${cat}`;
            addCatSelect.appendChild(opt);
        });

        renderCategories();
        updateProgress();
        $('#packingSection').scrollIntoView({ behavior: 'smooth' });
    }

    function renderCategories() {
        const container = $('#categoriesContainer');
        container.innerHTML = '';

        for (const [cat, catItems] of Object.entries(currentList.items)) {
            if (catItems.length === 0) continue;

            const checkedCount = catItems.filter((i) => i.checked).length;

            const catDiv = document.createElement('div');
            catDiv.className = 'category';

            catDiv.innerHTML = `
                <div class="category-header">
                    <h3>${categoryIcons[cat] || '📦'} ${cat}</h3>
                    <span class="category-count">${checkedCount}/${catItems.length}</span>
                </div>
                <div class="category-items"></div>
            `;

            const itemsContainer = catDiv.querySelector('.category-items');

            catItems.forEach((item, idx) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = `item${item.checked ? ' checked' : ''}`;

                itemDiv.innerHTML = `
                    <input type="checkbox" ${item.checked ? 'checked' : ''} data-cat="${cat}" data-idx="${idx}" />
                    <span class="item-name">${item.name}</span>
                    ${item.qty > 1 ? `<span class="item-qty">x${item.qty}</span>` : ''}
                    <button class="item-delete" data-cat="${cat}" data-idx="${idx}" title="Remove">&times;</button>
                `;

                itemsContainer.appendChild(itemDiv);
            });

            container.appendChild(catDiv);
        }

        // Attach event listeners
        container.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
            cb.addEventListener('change', (e) => {
                const cat = e.target.dataset.cat;
                const idx = parseInt(e.target.dataset.idx);
                currentList.items[cat][idx].checked = e.target.checked;
                renderCategories();
                updateProgress();
                autoSaveIfExists();
            });
        });

        container.querySelectorAll('.item-delete').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                const cat = e.target.dataset.cat;
                const idx = parseInt(e.target.dataset.idx);
                currentList.items[cat].splice(idx, 1);
                renderCategories();
                updateProgress();
                autoSaveIfExists();
            });
        });
    }

    function updateProgress() {
        let total = 0;
        let checked = 0;

        for (const catItems of Object.values(currentList.items)) {
            total += catItems.length;
            checked += catItems.filter((i) => i.checked).length;
        }

        const pct = total === 0 ? 0 : Math.round((checked / total) * 100);

        $('#progressText').textContent = `${checked} / ${total} items packed`;
        $('#progressPercent').textContent = `${pct}%`;
        $('#progressFill').style.width = `${pct}%`;
    }

    function addCustomItem() {
        if (!currentList) return;

        const name = $('#addItemInput').value.trim();
        const cat = $('#addCategory').value;

        if (!name) {
            $('#addItemInput').focus();
            return;
        }

        if (!currentList.items[cat]) {
            currentList.items[cat] = [];
        }

        currentList.items[cat].push({ name, qty: 1, checked: false, custom: true });
        $('#addItemInput').value = '';

        renderCategories();
        updateProgress();
        autoSaveIfExists();
    }

    function saveCurrentList() {
        if (!currentList) return;

        const lists = getSavedLists();
        const key = `${currentList.destination}-${currentList.tripType}`;

        const existingIdx = lists.findIndex((l) =>
            `${l.destination}-${l.tripType}` === key
        );

        const saveData = { ...currentList, savedAt: new Date().toISOString() };

        if (existingIdx > -1) {
            lists[existingIdx] = saveData;
        } else {
            lists.unshift(saveData);
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
        renderSavedLists();
    }

    function autoSaveIfExists() {
        if (!currentList) return;
        const lists = getSavedLists();
        const key = `${currentList.destination}-${currentList.tripType}`;
        const existingIdx = lists.findIndex((l) =>
            `${l.destination}-${l.tripType}` === key
        );
        if (existingIdx > -1) {
            lists[existingIdx] = { ...currentList, savedAt: new Date().toISOString() };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
        }
    }

    function getSavedLists() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch {
            return [];
        }
    }

    function renderSavedLists() {
        const lists = getSavedLists();
        const container = $('#savedLists');

        if (lists.length === 0) {
            container.innerHTML = '<p class="no-saved">No saved lists yet. Generate and save a packing list to see it here.</p>';
            return;
        }

        container.innerHTML = '';

        lists.forEach((list, idx) => {
            const total = Object.values(list.items).reduce((s, c) => s + c.length, 0);
            const checked = Object.values(list.items).reduce(
                (s, c) => s + c.filter((i) => i.checked).length, 0
            );
            const pct = total === 0 ? 0 : Math.round((checked / total) * 100);
            const tripEmoji = { beach: '🏖️', business: '💼', camping: '⛺', city: '🏙️', winter: '❄️' };

            const div = document.createElement('div');
            div.className = 'saved-item';

            div.innerHTML = `
                <div class="saved-item-info">
                    <span class="saved-item-name">${tripEmoji[list.tripType] || ''} ${list.destination} — ${list.duration} days</span>
                    <span class="saved-item-meta">${checked}/${total} packed (${pct}%) · ${list.tripType}</span>
                </div>
                <div class="saved-item-actions">
                    <button class="btn btn-sm btn-primary load-btn" data-idx="${idx}">Load</button>
                    <button class="btn btn-sm btn-clear del-btn" data-idx="${idx}">Delete</button>
                </div>
            `;

            container.appendChild(div);
        });

        container.querySelectorAll('.load-btn').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = parseInt(e.target.dataset.idx);
                const lists = getSavedLists();
                currentList = lists[idx];
                renderPackingList();
            });
        });

        container.querySelectorAll('.del-btn').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = parseInt(e.target.dataset.idx);
                const lists = getSavedLists();
                lists.splice(idx, 1);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
                renderSavedLists();
            });
        });
    }

    function clearList() {
        currentList = null;
        $('#packingSection').style.display = 'none';
    }

    document.addEventListener('DOMContentLoaded', init);
})();
