let commandsList = [];
let selectedPlatform = "all";
let selectedLetter = "";

const searchInput = document.getElementById("search-input");
const resultsArea = document.getElementById("results-area");
const platformFilters = document.getElementById("platform-filters");
const alphabetBar = document.getElementById("alphabet-bar");

window.addEventListener("DOMContentLoaded", () => {
    initAlphabet();
    loadCommands();
    
    searchInput.addEventListener("input", filterAndRender);
    
    platformFilters.querySelectorAll(".platform-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            platformFilters.querySelectorAll(".platform-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            selectedPlatform = e.target.getAttribute("data-platform");
            filterAndRender();
        });
    });
});

function initAlphabet() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let html = `<button class="letter-btn active" id="btn-all-letters">All</button>`;
    
    for (let i = 0; i < letters.length; i++) {
        html += `<button class="letter-btn" data-letter="${letters[i]}" id="letter-${letters[i]}">${letters[i]}</button>`;
    }
    
    alphabetBar.innerHTML = html;
    
    alphabetBar.querySelectorAll(".letter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            alphabetBar.querySelectorAll(".letter-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            
            if (e.target.id === "btn-all-letters") {
                selectedLetter = "";
            } else {
                selectedLetter = e.target.getAttribute("data-letter");
            }
            filterAndRender();
        });
    });
}

function loadCommands() {
    if (window.go && window.go.main && window.go.main.App) {
        window.go.main.App.FetchCommands()
            .then(result => {
                commandsList = result || [];
                filterAndRender();
            })
            .catch(err => {
                console.error(err);
            });
    }
}

function filterAndRender() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (window.go && window.go.main && window.go.main.App) {
        window.go.main.App.SearchCommands(query, selectedPlatform)
            .then(filtered => {
                updateAlphabetBarState(filtered);
                
                if (selectedLetter !== "") {
                    filtered = filtered.filter(cmd => cmd.name.toUpperCase().startsWith(selectedLetter));
                }
                renderCommands(filtered);
            })
            .catch(err => {
                console.error(err);
            });
    }
}

function updateAlphabetBarState(filteredList) {
    const activeLetters = new Set();
    filteredList.forEach(cmd => {
        if (cmd.name && cmd.name.length > 0) {
            activeLetters.add(cmd.name[0].toUpperCase());
        }
    });

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let i = 0; i < letters.length; i++) {
        const char = letters[i];
        const btn = document.getElementById(`letter-${char}`);
        if (btn) {
            if (activeLetters.has(char)) {
                btn.classList.remove("disabled");
            } else {
                btn.classList.add("disabled");
                if (selectedLetter === char) {
                    selectedLetter = "";
                    const allBtn = document.getElementById("btn-all-letters");
                    if (allBtn) {
                        alphabetBar.querySelectorAll(".letter-btn").forEach(b => b.classList.remove("active"));
                        allBtn.classList.add("active");
                    }
                }
            }
        }
    }
}

function renderCommands(list) {
    if (!list || list.length === 0) {
        resultsArea.innerHTML = `
            <div class="welcome-card" style="text-align: center;">
                <h2>No Commands Found</h2>
                <p>Try refining your search terms or selecting a different platform.</p>
            </div>
        `;
        return;
    }
    
    let html = "";
    list.forEach((cmd, index) => {
        let riskClass = "risk-safe";
        let riskMsgClass = "safe";
        if (cmd.risk.toLowerCase() === "caution") {
            riskClass = "risk-caution";
            riskMsgClass = "caution";
        } else if (cmd.risk.toLowerCase() === "danger") {
            riskClass = "risk-danger";
            riskMsgClass = "danger";
        }

        html += `
            <div class="command-card">
                <div class="card-header">
                    <div class="cmd-name">${cmd.name}</div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <span class="risk-badge ${riskClass}">${cmd.risk}</span>
                        <span class="cmd-platform">${cmd.platform}</span>
                    </div>
                </div>
                <div class="cmd-desc">${cmd.description}</div>
                <div class="cmd-example-box">
                    <span class="cmd-example" id="code-${index}">${cmd.example}</span>
                    <button class="copy-btn" onclick="copyCommand('${index}')" id="copy-btn-${index}">Copy</button>
                </div>
                <div class="explanation-section">
                    <div class="explanation-title">Parameter Breakdown</div>
                    <div class="explanation-text">${cmd.explanation}</div>
                </div>
                <div class="risk-msg-box ${riskMsgClass}">
                    <strong>Safety Notice:</strong> ${cmd.risk_msg}
                </div>
            </div>
        `;
    });
    
    resultsArea.innerHTML = html;
}

window.copyCommand = function(id) {
    const codeText = document.getElementById(`code-${id}`).innerText;
    const btn = document.getElementById(`copy-btn-${id}`);
    
    navigator.clipboard.writeText(codeText)
        .then(() => {
            btn.innerText = "Copied!";
            btn.style.backgroundColor = "var(--accent-green)";
            btn.style.color = "var(--bg-dark)";
            setTimeout(() => {
                btn.innerText = "Copy";
                btn.style.backgroundColor = "var(--bg-card)";
                btn.style.color = "var(--text-main)";
            }, 1500);
        })
        .catch(err => {
            console.error(err);
        });
};
