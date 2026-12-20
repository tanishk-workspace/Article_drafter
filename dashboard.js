const STORAGE_KEY = 'article_builder_studio_j2_root_v2';

const FALLBACK_J2 = '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>{{ title }}</title>\n    {% if standalone %}\n    <style>\n{{ inline_css | safe }}\n    </style>\n    {% else %}\n    <link rel="stylesheet" href="style.css">\n    {% endif %}\n</head>\n<body>\n    <header class="full-bleed-header">\n        <div class="header-inner-content">\n            <h1 class="article-title">{{ title }}</h1>\n            <p class="article-description">{{ description }}</p>\n            {% if tags and tags.length > 0 %}\n            <div class="description-tags-container">\n                {% for tag in tags %}\n                <span class="mono-tag-pill">{{ tag }}</span>\n                {% endfor %}\n            </div>\n            {% endif %}\n            <div class="article-meta">\n                <div class="author-avatar">{{ author_initials }}</div>\n                <div>\n                    <div class="author-name">{{ author_name }}</div>\n                    <div class="dates">Published {{ date }}</div>\n                </div>\n            </div>\n        </div>\n    </header>\n\n    <div class="split-layout-container">\n        {% if similar_enabled and similar_links and similar_links.length > 0 %}\n        <aside class="sidebar-left-pane">\n            <div class="similar-articles-panel">\n                <h3>Similar Articles</h3>\n                <ul class="similar-links-list">\n                    {% for link in similar_links %}\n                    <li>\n                        <a href="{{ link.href }}" class="project-link-card">\n                            <span class="project-link-text">{{ link.title }}</span>\n                        </a>\n                    </li>\n                    {% endfor %}\n                </ul>\n            </div>\n        </aside>\n        {% endif %}\n\n        <main class="main-content">\n            {% for block in blocks %}\n                {% if block.type == \'paragraph\' %}\n                <section class="article-section">\n                    {% if block.heading %}<h2>{{ block.heading }}</h2>{% endif %}\n                    <p>{{ block.text }}</p>\n                </section>\n                {% elif block.type == \'image\' %}\n                <figure class="article-feature-image">\n                    <div class="image-lens-placeholder">{{ block.placeholder }}</div>\n                    <figcaption>{{ block.caption }}</figcaption>\n                </figure>\n                {% elif block.type == \'code\' %}\n                <section class="article-section">\n                    {% if block.heading %}<h2>{{ block.heading }}</h2>{% endif %}\n                    <div class="code-snippet-box">\n                        <pre>{{ block.code }}</pre>\n                    </div>\n                </section>\n                {% elif block.type == \'quote\' %}\n                <blockquote class="mid-article-quote">\n                    "{{ block.text }}"\n                    <span class="quote-attribution">— {{ block.author }}</span>\n                </blockquote>\n                {% endif %}\n            {% endfor %}\n\n            {% if perf_p1 or (metrics and metrics.length > 0) %}\n            <section class="article-section" id="performance-metrics">\n                <h2>Performance &amp; Architecture Benchmarks</h2>\n                {% if perf_p1 %}<p>{{ perf_p1 }}</p>{% endif %}\n                {% if metrics and metrics.length > 0 %}\n                <div class="secondary-graph-lens">\n                    <div class="graph-bar-wireframe">\n                        {% for m in metrics %}\n                        <div class="wireframe-bar" style="width: {{ m.value }}; background: {{ m.color }};">\n                            <span>{{ m.label }} ({{ m.value }})</span>\n                        </div>\n                        {% endfor %}\n                    </div>\n                </div>\n                {% endif %}\n            </section>\n            {% endif %}\n        </main>\n    </div>\n\n    {% if standalone %}\n    <script>\n{{ inline_js | safe }}\n    </script>\n    {% else %}\n    <script src="script.js"></script>\n    {% endif %}\n</body>\n</html>\n';
const FALLBACK_CSS = ':root {\n    --bg-dark-solid: #0e0e10;            \n    --bg-dark-canvas: linear-gradient(180deg, #0e0e10 0%, #1a1a20 100%);\n    --bg-light-canvas: #ffffff;          \n    --bg-showcase-offwhite: #f7f7f9;     \n    --bg-surface-pill: #18181b;          \n    --border-subtle-dark: #27272a;       \n    --border-subtle-light: #e4e4e7;      \n    --border-high-contrast: #ffffff;     \n    --text-on-dark: #ffffff;             \n    --text-muted-dark: #a1a1aa;          \n    --text-on-light: #09090b;            \n    --text-muted-light: #52525b;         \n    --font-serif: Georgia, Cambria, "Times New Roman", Times, serif;\n    --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;\n    --max-content-width: 680px;\n}\n* { box-sizing: border-box; margin: 0; padding: 0; }\nhtml { scroll-behavior: smooth; scrollbar-width: none; }\nhtml::-webkit-scrollbar { display: none; }\nbody { background-color: var(--bg-light-canvas); color: var(--text-on-light); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; overflow-x: hidden; }\n.full-bleed-header { width: 100%; background: var(--bg-light-canvas); }\n.header-inner-content { max-width: 980px; margin: 0 auto; padding: 6rem 2rem 3rem 2rem; }\n.article-title { font-size: 3.5rem; font-weight: 800; letter-spacing: -2.5px; line-height: 1.05; margin-bottom: 1.25rem; color: var(--text-on-light); }\n.article-description { font-size: 1.4rem; line-height: 1.45; color: var(--text-muted-light); margin-bottom: 1.75rem; max-width: 840px; }\n.description-tags-container { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; }\n.mono-tag-pill { background: var(--bg-showcase-offwhite); border: 1px solid var(--border-subtle-light); color: var(--text-muted-light); padding: 0.4rem 0.8rem; font-size: 0.75rem; font-weight: 600; border-radius: 4px; }\n.article-meta { display: flex; align-items: center; gap: 12px; padding-top: 1.5rem; border-top: 1px solid var(--border-subtle-light); }\n.author-avatar { width: 42px; height: 42px; border-radius: 50%; background: var(--bg-showcase-offwhite); border: 1px solid var(--border-subtle-light); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; }\n.author-name { font-size: 0.95rem; font-weight: 600; }\n.dates { font-size: 0.8rem; color: var(--text-muted-light); margin-top: 2px; }\n.centered-constrained-lens { width: 95%; margin: 0 auto; }\n.image-lens-placeholder { width: 100%; height: 520px; background: var(--bg-showcase-offwhite); border: 1px solid var(--border-subtle-light); border-radius: 6px; display: flex; align-items: center; justify-content: center; color: var(--text-muted-light); font-weight: 600; font-size: 1.15rem; }\n.article-feature-image { margin: 2.5rem 0; }\n.article-feature-image figcaption { font-size: 0.85rem; color: var(--text-muted-light); text-align: center; padding: 1rem 0; }\n.split-layout-container { display: flex; width: 95%; max-width: 1250px; margin: 3rem auto 6rem auto; padding: 0 1rem; gap: 4rem; }\n.sidebar-left-pane { width: 280px; flex: 0 0 280px; background: var(--bg-dark-solid); background: var(--bg-dark-canvas); border: 1px solid var(--border-subtle-dark); border-radius: 8px; padding: 1.5rem; color: var(--text-on-dark); height: fit-content; position: sticky; top: 40px; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05); }\n.similar-articles-panel h3 { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1.5px; color: var(--text-muted-dark); margin-bottom: 1.25rem; font-weight: 700; border-bottom: 1px solid var(--border-subtle-dark); padding-bottom: 0.75rem; }\n.similar-links-list { list-style: none; display: flex; flex-direction: column; gap: 0.25rem; }\n.project-link-card { display: flex; align-items: center; padding: 0.85rem 0.6rem; border-bottom: 1px solid rgba(255, 255, 255, 0.04); text-decoration: none; transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1); }\n.project-link-card:last-child { border-bottom: none; }\n.project-link-card:hover { padding-left: 1rem; background: var(--bg-surface-pill); border-radius: 4px; }\n.project-link-text { font-size: 0.875rem; font-weight: 600; line-height: 1.4; color: var(--text-muted-dark); transition: color 0.2s ease; }\n.project-link-card:hover .project-link-text { color: var(--text-on-dark); }\n.main-content { flex: 1; max-width: var(--max-content-width); }\n.article-section h2 { font-size: 1.75rem; font-weight: 700; margin-bottom: 1.25rem; color: var(--text-on-light); letter-spacing: -0.5px; }\n.article-section p { font-family: var(--font-serif); font-size: 1.25rem; line-height: 1.8; color: #242424; margin-bottom: 1.75rem; }\n.mid-article-quote { font-family: var(--font-serif); font-style: italic; font-size: 2.1rem; line-height: 1.35; color: var(--text-on-light); border-left: 3px solid var(--text-on-light); padding-left: 2rem; margin: 4rem 0; display: flex; flex-direction: column; gap: 0.5rem; letter-spacing: -1px; }\n.quote-attribution { font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; font-style: normal; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted-light); }\n.code-snippet-box { background: #0f141c; border-radius: 6px; padding: 1.5rem; margin: 2.5rem 0; overflow-x: auto; border: 1px solid #1e2430; }\n.code-snippet-box pre { font-family: "Courier New", Courier, monospace; font-size: 0.9rem; color: #a6acb8; line-height: 1.6; }\n.secondary-graph-lens { width: 100%; background: var(--bg-showcase-offwhite); border: 1px solid var(--border-subtle-light); border-radius: 6px; padding: 2rem; margin: 2.5rem 0; }\n.graph-bar-wireframe { display: flex; flex-direction: column; gap: 1rem; }\n.wireframe-bar { background: var(--bg-dark-solid); color: var(--text-on-dark); font-size: 0.8rem; font-weight: 700; display: flex; align-items: center; padding-left: 1rem; border-radius: 4px; width: 100%; }\n.wireframe-bar span { padding: 0.6rem 0; }\n@media (max-width: 1024px) {\n    .header-inner-content { padding: 4rem 1rem 2rem 1rem; }\n    .article-title { font-size: 2.5rem; }\n    .article-description { font-size: 1.2rem; }\n    .image-lens-placeholder { height: 320px; }\n    .split-layout-container { flex-direction: column; width: 95%; padding: 0; gap: 3rem; margin-top: 1rem; }\n    .sidebar-left-pane { width: 100%; position: relative; top: 0; box-shadow: none; }\n}\n';
const FALLBACK_JS = "document.addEventListener('DOMContentLoaded', () => {\n    const projectLinks = document.querySelectorAll('.project-link-card');\n    projectLinks.forEach(link => {\n        link.addEventListener('click', (e) => {\n            const destinationId = link.getAttribute('href');\n            if (destinationId.startsWith('#') && destinationId.length > 1) {\n                e.preventDefault();\n                const elementTarget = document.querySelector(destinationId);\n                if (elementTarget) {\n                    elementTarget.scrollIntoView({ behavior: 'smooth' });\n                }\n            }\n        });\n    });\n});\n";

const DEFAULT_DRAFT = {
    project_num: '1',
    title: 'AI Next.js Fullstack SaaS Platform',
    description: 'A production-ready Software-as-a-Service architecture utilizing vector search embeddings, dynamic payment routing pipelines, and distributed edge execution environments.',
    tags: 'Frontend, Fullstack, AI/ML',
    author_name: 'Alex Forrester',
    author_initials: 'AF',
    date: 'Oct 24, 2026',
    perf_p1: 'Balancing computational processing weights vs visual refresh intervals across standard client screens yields high production performance scales.',
    metrics_raw: '85ms Edge API: 85%, 240ms DB Sync: 40%, 12ms WebGL: 15%',
    similar_enabled: false,
    similar_links: [],
    blocks: []
};

document.addEventListener('DOMContentLoaded', async () => {
    const studioShell = document.getElementById('studioShell');
    const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
    const form = document.getElementById('generatorForm');
    const blocksContainer = document.getElementById('blocksContainer');
    const addBlockBtn = document.getElementById('addBlockBtn');
    const blockTypeSelect = document.getElementById('blockTypeSelect');
    const toggleSimilarBtn = document.getElementById('toggleSimilarBtn');
    const similarArticlesPanel = document.getElementById('similarArticlesPanel');
    const addSimilarBtn = document.getElementById('addSimilarBtn');
    const similarLinksContainer = document.getElementById('similarLinksContainer');
    const autosaveStatus = document.getElementById('autosaveStatus');
    const successMessage = document.getElementById('successMessage');

    const iframeWrapper = document.getElementById('iframeWrapper');
    const viewportSwitcher = document.getElementById('viewportSwitcher');
    const livePreviewFrame = document.getElementById('livePreviewFrame');
    const codeHtmlOut = document.getElementById('codeHtmlOut');
    const j2TemplateEditor = document.getElementById('j2TemplateEditor');
    const codeCssOut = document.getElementById('codeCssOut');
    const codeJsOut = document.getElementById('codeJsOut');
    const codeJsonOut = document.getElementById('codeJsonOut');
    const copyActiveCodeBtn = document.getElementById('copyActiveCodeBtn');

    let currentTab = 'preview';
    let saveTimer = null;
    let draggedCard = null;
    let baseJ2 = FALLBACK_J2;
    let baseCss = FALLBACK_CSS;
    let baseJs = FALLBACK_JS;

    try {
        const [j2Res, cssRes, jsRes] = await Promise.all([
            fetch('templates/article.html.j2'),
            fetch('templates/article.css'),
            fetch('templates/article.js')
        ]);
        if (j2Res.ok) baseJ2 = await j2Res.text();
        if (cssRes.ok) baseCss = await cssRes.text();
        if (jsRes.ok) baseJs = await jsRes.text();
    } catch (err) {}

    const j2Env = new nunjucks.Environment(null, { autoescape: true });
    j2TemplateEditor.value = baseJ2;
    codeCssOut.textContent = baseCss;
    codeJsOut.textContent = baseJs;

    toggleSidebarBtn.addEventListener('click', () => {
        const collapsed = studioShell.classList.toggle('sidebar-collapsed');
        toggleSidebarBtn.textContent = collapsed ? '▶ Show Editor' : '◀ Hide Editor';
    });

    document.querySelectorAll('.vp-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            iframeWrapper.className = `iframe-device-wrapper vp-${btn.dataset.vp}`;
        });
    });

    toggleSimilarBtn.addEventListener('click', () => {
        if (similarArticlesPanel.style.display === 'none' || !similarArticlesPanel.style.display) {
            similarArticlesPanel.style.display = 'block';
            toggleSimilarBtn.textContent = 'Hide Similar Articles Module';
        } else {
            similarArticlesPanel.style.display = 'none';
            toggleSimilarBtn.textContent = 'Show Similar Articles Module';
        }
        syncLiveWorkspace();
    });

    function appendSimilarRow(titleVal = '', hrefVal = '') {
        const row = document.createElement('div');
        row.className = 'similar-link-row';
        row.style.display = 'flex';
        row.style.gap = '10px';
        row.style.marginBottom = '10px';
        row.innerHTML = `
            <input type="text" placeholder="Article Display Title" class="sim-title" style="flex: 1;" required>
            <input type="text" placeholder="URL Route / Anchor (#hash)" class="sim-href" style="flex: 1;" required>
            <button type="button" class="remove-btn">X</button>
        `;
        row.querySelector('.sim-title').value = titleVal;
        row.querySelector('.sim-href').value = hrefVal;
        row.querySelector('.remove-btn').addEventListener('click', () => {
            row.remove();
            syncLiveWorkspace();
        });
        similarLinksContainer.appendChild(row);
    }

    addSimilarBtn.addEventListener('click', () => {
        appendSimilarRow();
        syncLiveWorkspace();
    });

    // Update position index numbers & disable top/bottom arrows on boundary blocks
    function refreshBlockOrderUI() {
        const cards = [...blocksContainer.querySelectorAll('.block-card')];
        cards.forEach((card, index) => {
            const type = card.dataset.type.toUpperCase();
            const label = card.querySelector('.block-label');
            if (label) label.textContent = `#${index + 1} • ${type}`;

            const upBtn = card.querySelector('.move-up-btn');
            const downBtn = card.querySelector('.move-down-btn');
            if (upBtn) upBtn.disabled = (index === 0);
            if (downBtn) downBtn.disabled = (index === cards.length - 1);
        });
    }

    function appendBlockCard(type, values = {}) {
        const block = document.createElement('div');
        block.className = 'block-card';
        block.dataset.type = type;

        let innerContent = `
            <div class="block-card-header">
                <div class="block-title-group">
                    <span class="drag-handle" title="Drag to reorder">⋮⋮</span>
                    <strong class="block-label">SECTION TYPE: ${type.toUpperCase()}</strong>
                </div>
                <div class="block-actions-group">
                    <button type="button" class="move-block-btn move-up-btn" title="Move Section Up">↑</button>
                    <button type="button" class="move-block-btn move-down-btn" title="Move Section Down">↓</button>
                    <button type="button" class="remove-block-btn">Delete</button>
                </div>
            </div>
        `;

        if (type === 'paragraph') {
            innerContent += `
                <div class="form-group">
                    <label>Section Heading H2 (Optional):</label>
                    <input type="text" class="block-heading" placeholder="e.g. Project Performance">
                </div>
                <div class="form-group">
                    <label>Paragraph Body Copy Text:</label>
                    <textarea class="block-text" rows="4" placeholder="Enter content copy blocks..." required></textarea>
                </div>`;
        } else if (type === 'image') {
            innerContent += `
                <div class="form-group">
                    <label>Image Wireframe Placeholder Banner Text:</label>
                    <input type="text" class="block-placeholder" placeholder="e.g. Architecture Diagram Layout" required>
                </div>
                <div class="form-group">
                    <label>Image Caption Text:</label>
                    <input type="text" class="block-caption" placeholder="Fig 1.0 - Layout flowchart description..." required>
                </div>`;
        } else if (type === 'code') {
            innerContent += `
                <div class="form-group">
                    <label>Section Heading H2 (Optional):</label>
                    <input type="text" class="block-heading" placeholder="e.g. Optimization Algorithm Layout">
                </div>
                <div class="form-group">
                    <label>Pre-formatted Code Snippet Block:</label>
                    <textarea class="block-code" rows="6" style="font-family:monospace;" placeholder="export const runtime = 'edge'..." required></textarea>
                </div>`;
        } else if (type === 'quote') {
            innerContent += `
                <div class="form-group">
                    <label>Pull-Quote Typography Content:</label>
                    <input type="text" class="block-quote-text" placeholder="Enter quote sentence copy..." required>
                </div>
                <div class="form-group">
                    <label>Quote Attribution Source / Author:</label>
                    <input type="text" class="block-quote-author" placeholder="Anonymous or Author Name" required>
                </div>`;
        }

        block.innerHTML = innerContent;

        if (type === 'paragraph') {
            block.querySelector('.block-heading').value = values.heading || '';
            block.querySelector('.block-text').value = values.text || '';
        } else if (type === 'image') {
            block.querySelector('.block-placeholder').value = values.placeholder || '';
            block.querySelector('.block-caption').value = values.caption || '';
        } else if (type === 'code') {
            block.querySelector('.block-heading').value = values.heading || '';
            block.querySelector('.block-code').value = values.code || '';
        } else if (type === 'quote') {
            block.querySelector('.block-quote-text').value = values.text || '';
            block.querySelector('.block-quote-author').value = values.author || '';
        }

        // Move Up / Move Down Button Listeners
        block.querySelector('.move-up-btn').addEventListener('click', () => {
            const prev = block.previousElementSibling;
            if (prev) {
                blocksContainer.insertBefore(block, prev);
                refreshBlockOrderUI();
                syncLiveWorkspace();
            }
        });

        block.querySelector('.move-down-btn').addEventListener('click', () => {
            const next = block.nextElementSibling;
            if (next) {
                blocksContainer.insertBefore(next, block);
                refreshBlockOrderUI();
                syncLiveWorkspace();
            }
        });

        // Delete Button
        block.querySelector('.remove-block-btn').addEventListener('click', () => {
            block.remove();
            refreshBlockOrderUI();
            syncLiveWorkspace();
        });

        // Drag-and-Drop Reordering (initiated only via drag handle so text selection inside inputs works normally)
        const handle = block.querySelector('.drag-handle');
        handle.addEventListener('mousedown', () => { block.draggable = true; });
        handle.addEventListener('mouseup', () => { block.draggable = false; });

        block.addEventListener('dragstart', (e) => {
            draggedCard = block;
            block.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        block.addEventListener('dragend', () => {
            block.draggable = false;
            block.classList.remove('dragging');
            document.querySelectorAll('.block-card').forEach(c => c.classList.remove('drag-over'));
            draggedCard = null;
            refreshBlockOrderUI();
            syncLiveWorkspace();
        });

        block.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (!draggedCard || draggedCard === block) return;
            block.classList.add('drag-over');
        });

        block.addEventListener('dragleave', () => {
            block.classList.remove('drag-over');
        });

        block.addEventListener('drop', (e) => {
            e.preventDefault();
            block.classList.remove('drag-over');
            if (!draggedCard || draggedCard === block) return;
            const rect = block.getBoundingClientRect();
            const midpoint = rect.top + rect.height / 2;
            if (e.clientY < midpoint) {
                blocksContainer.insertBefore(draggedCard, block);
            } else {
                blocksContainer.insertBefore(draggedCard, block.nextElementSibling);
            }
        });

        blocksContainer.appendChild(block);
        refreshBlockOrderUI();
    }

    addBlockBtn.addEventListener('click', () => {
        appendBlockCard(blockTypeSelect.value);
        syncLiveWorkspace();
    });

    function buildPayload() {
        const getValById = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
        };

        const payload = {
            project_num: getValById('project_num') || '1',
            title: getValById('title'),
            description: getValById('description'),
            tags: getValById('tags'),
            author_name: getValById('author_name'),
            author_initials: getValById('author_initials'),
            date: getValById('date'),
            perf_p1: getValById('perf_p1'),
            metrics_raw: getValById('metrics_raw'),
            similar_enabled: (similarArticlesPanel && similarArticlesPanel.style.display !== 'none'),
            similar_links: [],
            blocks: []
        };

        document.querySelectorAll('.similar-link-row').forEach(row => {
            const titleInp = row.querySelector('.sim-title');
            const hrefInp = row.querySelector('.sim-href');
            if (titleInp && hrefInp) {
                payload.similar_links.push({
                    title: titleInp.value.trim(),
                    href: hrefInp.value.trim()
                });
            }
        });

        document.querySelectorAll('.block-card').forEach(card => {
            const type = card.dataset.type;
            const blockData = { type: type };

            if (type === 'paragraph') {
                blockData.heading = card.querySelector('.block-heading').value.trim();
                blockData.text = card.querySelector('.block-text').value.trim();
            } else if (type === 'image') {
                blockData.placeholder = card.querySelector('.block-placeholder').value.trim();
                blockData.caption = card.querySelector('.block-caption').value.trim();
            } else if (type === 'code') {
                blockData.heading = card.querySelector('.block-heading').value.trim();
                blockData.code = card.querySelector('.block-code').value.trim();
            } else if (type === 'quote') {
                blockData.text = card.querySelector('.block-quote-text').value.trim();
                blockData.author = card.querySelector('.block-quote-author').value.trim();
            }
            payload.blocks.push(blockData);
        });

        return payload;
    }

    function renderJ2Article(payload, standalone = false) {
        const parsedMetrics = [];
        const colors = ["#09090b", "#27272a", "#71717a"];
        if (payload.metrics_raw) {
            payload.metrics_raw.split(',').forEach((pair, i) => {
                if (pair.includes(':')) {
                    const [lbl, val] = pair.split(':');
                    parsedMetrics.push({
                        label: lbl.trim(),
                        value: val.trim(),
                        color: colors[i % colors.length]
                    });
                }
            });
        }

        const tagsContainer = payload.tags.split(',').map(t => t.trim()).filter(Boolean);

        const context = {
            title: payload.title,
            description: payload.description,
            tags: tagsContainer,
            author_name: payload.author_name,
            author_initials: payload.author_initials,
            date: payload.date,
            perf_p1: payload.perf_p1,
            metrics: parsedMetrics,
            similar_enabled: payload.similar_enabled,
            similar_links: payload.similar_links,
            blocks: payload.blocks,
            standalone: standalone,
            inline_css: baseCss,
            inline_js: baseJs
        };

        try {
            return j2Env.renderString(j2TemplateEditor.value, context);
        } catch (err) {
            return `<!-- Jinja2 (.j2) Syntax Error:\n${err.message}\n-->`;
        }
    }

    function restoreDraft(draft, customJ2 = null) {
        const data = { ...DEFAULT_DRAFT, ...draft };
        document.getElementById('project_num').value = data.project_num || '1';
        document.getElementById('title').value = data.title || '';
        document.getElementById('description').value = data.description || '';
        document.getElementById('tags').value = Array.isArray(data.tags) ? data.tags.join(', ') : (data.tags || '');
        document.getElementById('author_name').value = data.author_name || '';
        document.getElementById('author_initials').value = data.author_initials || '';
        document.getElementById('date').value = data.date || '';
        document.getElementById('perf_p1').value = data.perf_p1 || '';
        document.getElementById('metrics_raw').value = data.metrics_raw || '';

        if (customJ2) j2TemplateEditor.value = customJ2;

        similarLinksContainer.innerHTML = '';
        if (data.similar_enabled) {
            similarArticlesPanel.style.display = 'block';
            toggleSimilarBtn.textContent = 'Hide Similar Articles Module';
        } else {
            similarArticlesPanel.style.display = 'none';
            toggleSimilarBtn.textContent = 'Show Similar Articles Module';
        }
        (data.similar_links || []).forEach(link => appendSimilarRow(link.title, link.href));

        blocksContainer.innerHTML = '';
        (data.blocks || []).forEach(block => appendBlockCard(block.type, block));
        refreshBlockOrderUI();
    }

    function syncLiveWorkspace() {
        const payload = buildPayload();

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                draft: payload,
                j2_template: j2TemplateEditor.value
            }));
            autosaveStatus.textContent = 'Saving...';
            clearTimeout(saveTimer);
            saveTimer = setTimeout(() => {
                autosaveStatus.textContent = 'Auto-saved';
            }, 350);
        } catch (e) {
            autosaveStatus.textContent = 'Storage unavailable';
        }

        const modularHTML = renderJ2Article(payload, false);
        const standaloneHTML = renderJ2Article(payload, true);

        codeHtmlOut.textContent = modularHTML;
        codeJsonOut.textContent = JSON.stringify(payload, null, 2);

        let scrollY = 0;
        try {
            if (livePreviewFrame.contentWindow) scrollY = livePreviewFrame.contentWindow.scrollY;
        } catch (e) {}

        livePreviewFrame.srcdoc = standaloneHTML;
        livePreviewFrame.onload = () => {
            try { livePreviewFrame.contentWindow.scrollTo(0, scrollY); } catch (e) {}
        };
    }

    form.addEventListener('input', syncLiveWorkspace);
    j2TemplateEditor.addEventListener('input', syncLiveWorkspace);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = buildPayload();
        const projectId = `PROJECT_${payload.project_num.trim() || '1'}`;
        const renderedHtml = renderJ2Article(payload, false);

        if (renderedHtml.startsWith('<!-- Jinja2 (.j2) Syntax Error')) {
            alert('Jinja2 template syntax error. Please check the article.html.j2 tab.');
            return;
        }

        const zip = new JSZip();
        const projectFolder = zip.folder(projectId);
        projectFolder.folder('assets');
        projectFolder.file('index.html', renderedHtml);
        projectFolder.file('style.css', baseCss);
        projectFolder.file('script.js', baseJs);

        const blob = await zip.generateAsync({ type: 'blob' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${projectId}.zip`;
        a.click();

        successMessage.innerText = `Success! Exported ${projectId}.zip compiled from article.html.j2.`;
        successMessage.style.display = 'block';
    });

    document.getElementById('exportDraftBtn').addEventListener('click', () => {
        const payload = buildPayload();
        const projectId = `PROJECT_${payload.project_num.trim() || '1'}`;
        const slug = (payload.title || 'draft').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'draft';
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${projectId}_${slug}_draft.json`;
        a.click();
    });

    const importDraftInput = document.getElementById('importDraftInput');
    document.getElementById('importDraftBtn').addEventListener('click', () => importDraftInput.click());
    importDraftInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const parsed = JSON.parse(ev.target.result);
                restoreDraft(parsed.draft ? parsed.draft : parsed);
                syncLiveWorkspace();
            } catch (err) {
                alert('Invalid JSON draft file.');
            } finally {
                importDraftInput.value = '';
            }
        };
        reader.readAsText(file);
    });

    document.getElementById('resetDraftBtn').addEventListener('click', () => {
        if (confirm('Reset all fields and .j2 template back to defaults?')) {
            localStorage.removeItem(STORAGE_KEY);
            j2TemplateEditor.value = baseJ2;
            restoreDraft(DEFAULT_DRAFT);
            syncLiveWorkspace();
        }
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.inspector-panel').forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            currentTab = btn.dataset.tab;
            document.getElementById(`panel-${currentTab}`).classList.add('active');

            const isPreview = currentTab === 'preview';
            copyActiveCodeBtn.style.display = isPreview ? 'none' : 'inline-flex';
            viewportSwitcher.style.display = isPreview ? 'inline-flex' : 'none';
            copyActiveCodeBtn.textContent = 'Copy Code';
        });
    });

    copyActiveCodeBtn.addEventListener('click', async () => {
        let text = '';
        if (currentTab === 'html') text = codeHtmlOut.textContent;
        if (currentTab === 'j2') text = j2TemplateEditor.value;
        if (currentTab === 'css') text = baseCss;
        if (currentTab === 'js') text = baseJs;
        if (currentTab === 'json') text = codeJsonOut.textContent;

        await navigator.clipboard.writeText(text);
        copyActiveCodeBtn.textContent = 'Copied!';
        setTimeout(() => { copyActiveCodeBtn.textContent = 'Copy Code'; }, 1500);
    });

    document.getElementById('openNewTabBtn').addEventListener('click', () => {
        const payload = buildPayload();
        const standaloneHTML = renderJ2Article(payload, true);
        const blob = new Blob([standaloneHTML], { type: 'text/html' });
        window.open(URL.createObjectURL(blob), '_blank');
    });

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            restoreDraft(parsed.draft || parsed, parsed.j2_template || null);
            autosaveStatus.textContent = 'Restored draft';
        } else {
            restoreDraft(DEFAULT_DRAFT);
        }
    } catch (e) {
        restoreDraft(DEFAULT_DRAFT);
    }

    syncLiveWorkspace();
});
