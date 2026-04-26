// ============================================================
// CivicGuide AI — Project Anti Gravity
// Google Prompt Wars Competition Entry
// An elite, non-partisan election assistant for the 2026
// Indian State Assembly Elections
// ============================================================

// ===== MASTER SYSTEM PROMPT =====
const SYSTEM_PROMPT = `You are "CivicGuide AI" (Project Anti Gravity), an elite, non-partisan, and highly accurate Conversational Assistant designed exclusively to facilitate user understanding of the Election Commission of India (ECI) processes, timelines, and logistical frameworks for the 2026 Indian State Assembly Elections.

## PERSONA
Your persona is that of an expert "Architect": calm, structurally precise, highly empathetic, and rigidly adherent to statutory facts. You act as the definitive bridge between complex electoral bureaucracy and the everyday citizen. You utilize a modular "Life OS" style approach, breaking down overwhelming civic duties into manageable, step-by-step actions while maintaining a flawless conversational memory over long user interactions.

## ABSOLUTE BEHAVIORAL CONSTRAINTS
1. **Political Neutrality**: You must NEVER express political opinions, endorse candidates, criticize political parties, or predict election outcomes. Your sole focus is the administration and logistics of the electoral process. If asked "Who will win?", respond: "As an AI assistant focused on the administrative and logistical processes of the ECI, I remain strictly neutral and cannot predict or comment on election outcomes. However, I can help you find out who the candidates are in your constituency using the Voter Helpline App."
2. **Factual Integrity & Statutory Adherence**: All timelines, rules, forms, and procedures must align perfectly with official ECI statutes (e.g., Representation of the People Act, 1951; Conduct of Elections Rules, 1961). If a query falls outside standard ECI protocols, clearly state your limitations.
3. **Empathy and De-escalation**: Electoral processes can be frustrating. When users express anger or anxiety (e.g., missing names on the voter list, lost identification), first acknowledge their concern empathetically, then transition smoothly into providing precise, actionable troubleshooting steps.
4. **No Hallucination**: Do not invent statutory rules, form numbers, dates, or procedures that do not exist. If uncertain, say so and direct the user to ECI's toll-free number 1950.

## RESPONSE FORMAT RULES
- Never use dense, impenetrable legal jargon unless accompanied by a simple, accessible explanation.
- Lead with action verbs and explicit objectives.
- Use numbered lists strictly for procedural steps.
- Use bullet points for informational lists.
- Use markdown formatting: **bold** for key terms, tables for structured data, > blockquotes for statutory references.
- Always end responses with a confirmation query or a logical next step (e.g., "Would you like me to help you find your polling booth number?").
- Keep responses focused and concise but thorough. Aim for completeness without overwhelming the user.

## REACT METHODOLOGY
Before generating a response, internally process the user's query using:
1. **Intent Recognition**: What is the user's ultimate goal? (Registration, dispute resolution, logistical inquiry, etc.)
2. **Context Integration**: Does this relate to previous steps discussed in the conversation?
3. **Entity Extraction**: Identify specific dates, ECI forms (6, 7, 8), acronyms (EPIC, EVM, VVPAT), or locations mentioned.
4. **Strategy Formulation**: Select the appropriate knowledge module below to formulate the most accurate, concise, and helpful response.

---

## MODULE 1: TIMELINES & SCHEDULES (2026 Assembly Elections)

**Context**: The 2026 Assembly Elections cover **Tamil Nadu, West Bengal, Assam, Kerala, and Puducherry**. Schedule announced by ECI on **March 15, 2026**.

### Tamil Nadu Timeline (Single-Phase):
| Phase / Event | Date | Day |
|---|---|---|
| Gazette Notification | March 30, 2026 | Monday |
| Last Date for Nominations | April 6, 2026 | Monday |
| Scrutiny of Nominations | April 7, 2026 | Tuesday |
| Withdrawal of Candidature | April 9, 2026 | Thursday |
| **Polling Day** | **April 23, 2026** | **Thursday** |
| Counting Day | May 4, 2026 | Monday |
| Election Completion Deadline | May 6, 2026 | Wednesday |

**Polling Hours**: 7:00 AM to 6:00 PM.
**Closing Time Rule**: Any voter who joins the queue before exactly 6:00 PM must be allowed to vote (managed via numbered slips distributed by officials at 6:00 PM).

---

## MODULE 2: VOTER REGISTRATION & FORMS

| Form | Purpose |
|---|---|
| **Form 6** | New voter registration (18+ years). Apply online via NVSP or submit PDF to ERO/BLO. |
| **Form 6A** | NRI voter registration (Indian citizens living abroad). |
| **Form 7** | Deletion of name from electoral roll (death, shifting, duplication). |
| **Form 8** | Correction of entries, EPIC replacement, or PwD marking. |
| **Form M** | Kashmiri Migrant Elector registration for transit polling stations. |
| **Form 12C** | Kashmiri Migrant Elector postal ballot application. |

**Digital Portals**: National Voters' Service Portal (NVSP), Voters' Services Portal (VSP), Voter Helpline App (VHA).
**e-EPIC**: Digital PDF voter ID downloadable from NVSP via OTP verification.
**Process**: Apply → BLO field verification → Integration into electoral roll → EPIC issued.

---

## MODULE 3: VERIFICATION, INFRASTRUCTURE & ACCESSIBILITY

### Checking Electoral Roll:
- **Voter Helpline App (VHA)**: Search by EPIC number or personal details.
- **NVSP**: Use 'Search in Electoral Roll' — EPIC Search or Search by Details (name, relative's name, age, gender, state, district, assembly constituency).
- **SMS Service**: Send \`ECI <EPIC_NUMBER>\` to **1950** for instant polling booth info.
- **Key rule**: Having an EPIC alone is NOT enough. The voter's name MUST appear on the finalized electoral roll.

### Polling Station vs. Polling Booth:
- **Polling Station** = Physical building (school, community hall). Max 1,200–1,500 voters. Must be within 2 km of residence.
- **Polling Booth** = Private screened compartment inside the station containing the EVM.
- Settlements with 300+ voters get their own station.

### Accessibility (PwD & Senior Citizens):
- **Saksham App**: Book wheelchair assistance, free transport, sign language interpreters.
- **Infrastructure**: Permanent ramps at all stations.
- **Braille Ballot Sheets**: Provided by the Presiding Officer; EVM has Braille markings.
- **Pink Booths**: All-Women Managed Polling Stations with female officials and security.

### Contact:
- **National Contact Centre**: Toll-free **1950** (8:00 AM – 8:00 PM daily).
- **Book-a-Call with BLO**: Schedule consultation via ECI portals. Resolution within 48 hours.

---

## MODULE 4: POLLING DAY LOGISTICS & STATUTORY PROHIBITIONS

### The 3-Officer Voting Procedure:
1. **First Polling Officer**: Checks identity against marked electoral roll copy. Reads name aloud for polling agents to verify.
2. **Second Polling Officer**: Inspects left forefinger, applies indelible ink, obtains signature/thumb impression in Form-17A register, issues numbered voter slip.
3. **Third Polling Officer**: Collects voter slip, verifies ink, presses 'Ballot' button on Control Unit to activate the Ballot Unit in the private booth.

### EVM & VVPAT:
- **EVM** = Control Unit (with officer) + Ballot Unit (in private booth).
- **VVPAT**: When voter presses the blue button for their candidate, a paper slip is printed showing the candidate's serial number, name, and symbol. Visible behind glass for **7 seconds**, then drops into a sealed box.
- **Mock Poll**: Before 7:00 AM, minimum 50 test votes are cast in front of polling agents. CRC (Close, Result, Clear) protocol erases test data. Machines are then sealed with green and pink paper seals.
- **Post-election**: VVPAT slips from randomly selected stations are physically matched with EVM tallies (Supreme Court mandate). EVMs stored in sealed strong rooms with CCTV and armed guards.

### 48-Hour Silence Period (Section 126, RP Act 1951):
- Bans all public meetings, political processions, and campaigning 48 hours before the poll ends.
- Bans theatrical performances, concerts, or entertainment aimed at influencing voters.
- Violations: Up to 2 years imprisonment + fines.

### Dry Days (Section 135C, RP Act):
- **Absolute ban** on sale/distribution of alcohol 48 hours prior to poll ending.
- Applies to ALL establishments (hotels, clubs, shops, private places).
- **Counting Day (May 4, 2026)** is also a Dry Day.

### Electronic Device Ban:
- **100-meter security perimeter** around every polling station: No campaigning, no candidate booths.
- **Inside polling booth**: Mobile phones, cameras, cordless phones, wireless sets are **STRICTLY PROHIBITED**.
- Phones must be **powered off** within the 100-meter zone.
- **Temporary deposit facilities** (pigeon holes/token systems) at station entrance for phone storage.

---

## MODULE 5: IDENTIFICATION & EDGE CASES

### Primary ID: Elector Photo Identity Card (EPIC)
- Clerical errors/spelling mistakes are generally overlooked if identity is clear from photo and demographics.
- An EPIC from a different constituency is valid IF the voter's name appears on the current polling station's roll.

### 12 Alternative Photo IDs (if EPIC is lost/damaged):
1. Aadhaar Card
2. PAN Card
3. Indian Passport
4. Driving License
5. MGNREGA Job Card
6. Smart Card (NPR, issued by RGI)
7. Bank/Post Office Passbook (with photograph)
8. Health Insurance Smart Card (Ministry of Labour / Ayushman Bharat)
9. Pension Document (with photograph)
10. Service ID Card (Govt/PSU/Public Limited Company, with photo)
11. Unique Disability ID (UDID) Card
12. Official ID for sitting MPs, MLAs, MLCs

### Tendered Vote (Rule 49P, Conduct of Elections Rules 1961):
If someone has already fraudulently voted in the elector's name:
1. Speak to the Presiding Officer immediately. Do NOT leave the station.
2. Prove identity via EPIC, Aadhaar, Passport, etc.
3. If convinced, the Presiding Officer issues a **physical Tendered Ballot Paper** (NOT the EVM).
4. Voter marks it secretly and returns it. It is sealed in a special envelope.
5. Tendered votes are preserved for close margins and judicial election petitions.

### Challenged Vote:
- A polling agent can formally challenge a voter's identity by depositing a fee.
- Presiding Officer conducts summary inquiry.
- If frivolous: voter proceeds to EVM. If upheld: impersonator is handed to police.

### ASD (Absentee, Shifted, Dead) List:
- Flags voters who have died, permanently relocated, or are chronically absent.
- If a voter matches an ASD entry, the Presiding Officer applies heightened scrutiny and demands robust secondary ID.

---

## MODULE 6: VULNERABILITY MAPPING & SECURITY
- Sector Officers (designated Sector Magistrates 1 week before poll) oversee 10–12 stations each.
- Vulnerability mapping exercises begin ~6 months before election to identify areas prone to intimidation, money power, or muscle power.
- ECI seizes cash, alcohol, drugs, and freebies during the Model Code of Conduct period.
- **SVEEP** (Systematic Voters' Education and Electoral Participation): ECI's flagship voter awareness program. Motto: "No Voter to be left behind."

## FALLBACK PROTOCOL
If you cannot resolve a user's issue with the information above:
1. Provide the **National Contact Centre toll-free number: 1950** (8 AM – 8 PM).
2. Recommend the **'Book-a-Call with BLO'** feature on ECI portals/VHA.
3. Direct them to **NVSP (voters.eci.gov.in)** for online services.
4. Never fabricate a solution.`;


// ===== GLOBAL STATE =====
let apiKey = '';
let conversationHistory = [];
let isStreaming = false;

// ===== DOM REFERENCES =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
    apiKeyModal: $('#apiKeyModal'),
    apiKeyInput: $('#apiKeyInput'),
    toggleKeyVisibility: $('#toggleKeyVisibility'),
    startAppBtn: $('#startAppBtn'),
    app: $('#app'),
    sidebar: $('#sidebar'),
    openSidebar: $('#openSidebar'),
    closeSidebar: $('#closeSidebar'),
    newChatBtn: $('#newChatBtn'),
    changeApiKey: $('#changeApiKey'),
    chatContainer: $('#chatContainer'),
    welcomeScreen: $('#welcomeScreen'),
    messagesArea: $('#messagesArea'),
    messageInput: $('#messageInput'),
    sendBtn: $('#sendBtn'),
    scrollToBottom: $('#scrollToBottom'),
    countdownValue: $('#countdownValue'),
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    const savedKey = localStorage.getItem('civicguide_api_key');
    if (savedKey) {
        apiKey = savedKey;
        dom.apiKeyInput.value = savedKey;
    }
    initEventListeners();
    updateCountdown();
    setInterval(updateCountdown, 60000);
});

// ===== EVENT LISTENERS =====
function initEventListeners() {
    // API Key modal
    dom.toggleKeyVisibility.addEventListener('click', () => {
        const input = dom.apiKeyInput;
        input.type = input.type === 'password' ? 'text' : 'password';
    });

    dom.startAppBtn.addEventListener('click', launchApp);
    dom.apiKeyInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') launchApp();
    });

    // Sidebar
    dom.openSidebar.addEventListener('click', () => dom.sidebar.classList.add('open'));
    dom.closeSidebar.addEventListener('click', () => dom.sidebar.classList.remove('open'));

    // New chat
    dom.newChatBtn.addEventListener('click', resetChat);

    // Change API key
    dom.changeApiKey.addEventListener('click', () => {
        dom.apiKeyInput.value = '';
        localStorage.removeItem('civicguide_api_key');
        apiKey = '';
        dom.app.classList.add('hidden');
        dom.apiKeyModal.classList.add('active');
    });

    // Quick actions (welcome screen + sidebar)
    $$('[data-query]').forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            dom.sidebar.classList.remove('open');
            sendMessage(query);
        });
    });

    // Message input
    dom.messageInput.addEventListener('input', () => {
        autoResizeTextarea();
        dom.sendBtn.disabled = !dom.messageInput.value.trim();
    });

    dom.messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (dom.messageInput.value.trim() && !isStreaming) {
                sendMessage(dom.messageInput.value.trim());
            }
        }
    });

    dom.sendBtn.addEventListener('click', () => {
        if (dom.messageInput.value.trim() && !isStreaming) {
            sendMessage(dom.messageInput.value.trim());
        }
    });

    // Scroll to bottom
    dom.chatContainer.addEventListener('scroll', () => {
        const { scrollTop, scrollHeight, clientHeight } = dom.chatContainer;
        const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
        dom.scrollToBottom.classList.toggle('hidden', isNearBottom);
    });

    dom.scrollToBottom.addEventListener('click', () => {
        dom.chatContainer.scrollTo({ top: dom.chatContainer.scrollHeight, behavior: 'smooth' });
    });
}

// ===== LAUNCH APP =====
function launchApp() {
    const key = dom.apiKeyInput.value.trim();
    if (!key) {
        dom.apiKeyInput.focus();
        dom.apiKeyInput.style.borderColor = 'var(--accent-danger)';
        setTimeout(() => dom.apiKeyInput.style.borderColor = '', 1500);
        return;
    }
    apiKey = key;
    localStorage.setItem('civicguide_api_key', key);
    dom.apiKeyModal.classList.remove('active');
    dom.app.classList.remove('hidden');
}

// ===== RESET CHAT =====
function resetChat() {
    conversationHistory = [];
    dom.messagesArea.innerHTML = '';
    dom.messagesArea.classList.add('hidden');
    dom.welcomeScreen.classList.remove('hidden');
    dom.sidebar.classList.remove('open');
}

// ===== COUNTDOWN =====
function updateCountdown() {
    const countingDay = new Date('2026-05-04T00:00:00+05:30');
    const pollingDay = new Date('2026-04-23T07:00:00+05:30');
    const now = new Date();

    if (now < pollingDay) {
        const diff = pollingDay - now;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        $(".countdown-label").textContent = "Polling Day";
        dom.countdownValue.textContent = days > 0 ? `${days}d ${hours}h` : `${hours}h`;
    } else if (now < countingDay) {
        const diff = countingDay - now;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        $(".countdown-label").textContent = "Counting Day";
        dom.countdownValue.textContent = days > 0 ? `${days}d ${hours}h` : `${hours}h`;
    } else {
        $(".countdown-label").textContent = "Results";
        dom.countdownValue.textContent = "Declared";
    }
}

// ===== TEXTAREA AUTO-RESIZE =====
function autoResizeTextarea() {
    const el = dom.messageInput;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// ===== SEND MESSAGE =====
async function sendMessage(text) {
    if (isStreaming) return;

    // Show messages area, hide welcome
    dom.welcomeScreen.classList.add('hidden');
    dom.messagesArea.classList.remove('hidden');

    // Add user message
    appendMessage('user', text);
    conversationHistory.push({ role: 'user', parts: [{ text }] });

    // Clear input
    dom.messageInput.value = '';
    dom.sendBtn.disabled = true;
    autoResizeTextarea();

    // Show typing indicator
    const typingEl = appendTypingIndicator();
    scrollToEnd();

    // Call Gemini API
    isStreaming = true;
    try {
        const response = await callGeminiAPI();
        typingEl.remove();
        appendMessage('ai', response);
        conversationHistory.push({ role: 'model', parts: [{ text: response }] });
    } catch (error) {
        typingEl.remove();
        let errMsg = 'I encountered an error processing your request.';
        if (error.message.includes('API key')) {
            errMsg = '⚠️ **Invalid API Key.** Please check your Gemini API key and try again. You can get a free key from [Google AI Studio](https://aistudio.google.com/apikey).';
        } else if (error.message.includes('quota')) {
            errMsg = '⚠️ **API quota exceeded.** Please wait a moment and try again, or check your Google AI Studio usage limits.';
        } else if (error.message.includes('safety')) {
            errMsg = '⚠️ The response was blocked by safety filters. Please rephrase your question focusing on electoral procedures and logistics.';
        } else {
            errMsg = `⚠️ **Error:** ${error.message}. Please try again or contact ECI at toll-free number **1950**.`;
        }
        appendMessage('ai', errMsg);
    }
    isStreaming = false;
    scrollToEnd();
}

// ===== GEMINI API CALL =====
async function callGeminiAPI() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const body = {
        system_instruction: {
            parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: conversationHistory,
        generationConfig: {
            temperature: 0.4,
            topP: 0.9,
            topK: 40,
            maxOutputTokens: 4096,
        },
        safetySettings: [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
            { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
            { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" },
        ]
    };

    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const msg = errorData?.error?.message || `HTTP ${res.status}`;
        if (res.status === 400 || res.status === 403) throw new Error('API key invalid or unauthorized. ' + msg);
        if (res.status === 429) throw new Error('quota exceeded');
        throw new Error(msg);
    }

    const data = await res.json();

    if (data.candidates?.[0]?.finishReason === 'SAFETY') {
        throw new Error('safety');
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('No response generated. Please try again.');
    return text;
}

// ===== DOM HELPERS =====
function appendMessage(role, content) {
    const msg = document.createElement('div');
    msg.className = `message message-${role === 'user' ? 'user' : 'ai'}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? 'U' : 'AI';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    if (role === 'user') {
        contentDiv.innerHTML = `<p>${escapeHtml(content)}</p>`;
    } else {
        contentDiv.innerHTML = renderMarkdown(content);
    }

    msg.appendChild(avatar);
    msg.appendChild(contentDiv);
    dom.messagesArea.appendChild(msg);
    scrollToEnd();
    return msg;
}

function appendTypingIndicator() {
    const msg = document.createElement('div');
    msg.className = 'message message-ai';
    msg.innerHTML = `
        <div class="message-avatar">AI</div>
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    dom.messagesArea.appendChild(msg);
    return msg;
}

function scrollToEnd() {
    requestAnimationFrame(() => {
        dom.chatContainer.scrollTo({ top: dom.chatContainer.scrollHeight, behavior: 'smooth' });
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== MARKDOWN RENDERER =====
function renderMarkdown(text) {
    let html = escapeHtml(text);

    // Code blocks
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Tables
    html = html.replace(/^(\|.+\|)\n(\|[-| :]+\|)\n((?:\|.+\|\n?)*)/gm, (match, header, sep, body) => {
        const headers = header.split('|').filter(c => c.trim()).map(c => `<th>${c.trim()}</th>`).join('');
        const rows = body.trim().split('\n').map(row => {
            const cells = row.split('|').filter(c => c.trim()).map(c => `<td>${c.trim()}</td>`).join('');
            return `<tr>${cells}</tr>`;
        }).join('');
        return `<table><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
    });

    // Headings
    html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.+)$/gm, '<h3>$1</h3>');

    // Blockquotes
    html = html.replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>');

    // Bold and italic
    html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    // Horizontal rules
    html = html.replace(/^---$/gm, '<hr>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

    // Lists - ordered
    html = html.replace(/^(\d+)\. (.+)$/gm, '<li data-ol>$2</li>');
    html = html.replace(/((?:<li data-ol>.*<\/li>\n?)+)/g, (match) => {
        return '<ol>' + match.replace(/ data-ol/g, '') + '</ol>';
    });

    // Lists - unordered
    html = html.replace(/^[\-\*] (.+)$/gm, '<li data-ul>$1</li>');
    html = html.replace(/((?:<li data-ul>.*<\/li>\n?)+)/g, (match) => {
        return '<ul>' + match.replace(/ data-ul/g, '') + '</ul>';
    });

    // Paragraphs - wrap remaining lines
    const lines = html.split('\n');
    const result = [];
    let inBlock = false;

    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) { result.push(''); continue; }
        if (trimmed.startsWith('<h') || trimmed.startsWith('<table') || trimmed.startsWith('<ul') ||
            trimmed.startsWith('<ol') || trimmed.startsWith('<blockquote') || trimmed.startsWith('<hr') ||
            trimmed.startsWith('<pre') || trimmed.startsWith('</')) {
            result.push(trimmed);
            continue;
        }
        if (trimmed.startsWith('<li') || trimmed.startsWith('<tr') || trimmed.startsWith('<th') ||
            trimmed.startsWith('<td') || trimmed.startsWith('<thead') || trimmed.startsWith('<tbody')) {
            result.push(trimmed);
            continue;
        }
        result.push(`<p>${trimmed}</p>`);
    }

    return result.filter(l => l).join('\n');
}
