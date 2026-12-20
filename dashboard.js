const ARTICLE_CSS = `:root {
    --bg-dark-solid: #0e0e10;            
    --bg-dark-canvas: linear-gradient(180deg, #0e0e10 0%, #1a1a20 100%);
    --bg-light-canvas: #ffffff;          
    --bg-showcase-offwhite: #f7f7f9;     
    --bg-surface-pill: #18181b;          
    --border-subtle-dark: #27272a;       
    --border-subtle-light: #e4e4e7;      
    --border-high-contrast: #ffffff;     
    --text-on-dark: #ffffff;             
    --text-muted-dark: #a1a1aa;          
    --text-on-light: #09090b;            
    --text-muted-light: #52525b;         
    --font-serif: Georgia, Cambria, "Times New Roman", Times, serif;
    --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    --max-content-width: 680px;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    scrollbar-width: none;
}

html::-webkit-scrollbar {
    display: none;
}

body {
    background-color: var(--bg-light-canvas);
    color: var(--text-on-light);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
}

.full-bleed-header {
    width: 100%;
    background: var(--bg-light-canvas);
}

.header-inner-content {
    max-width: 980px;
    margin: 0 auto;
    padding: 6rem 2rem 3rem 2rem;
}

.article-title {
    font-size: 3.5rem;
    font-weight: 800;
    letter-spacing: -2.5px;
    line-height: 1.05;
    margin-bottom: 1.25rem;
    color: var(--text-on-light);
}

.article-description {
    font-size: 1.4rem;
    line-height: 1.45;
    color: var(--text-muted-light);
    margin-bottom: 1.75rem;
    max-width: 840px;
}

.description-tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 2rem;
}

.mono-tag-pill {
    background: var(--bg-showcase-offwhite);
    border: 1px solid var(--border-subtle-light);
    color: var(--text-muted-light);
    padding: 0.4rem 0.8rem;
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: 4px;
}

.article-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-subtle-light);
}

.author-avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--bg-showcase-offwhite);
    border: 1px solid var(--border-subtle-light);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.85rem;
}

.author-name {
    font-size: 0.95rem;
    font-weight: 600;
}

.dates {
    font-size: 0.8rem;
    color: var(--text-muted-light);
    margin-top: 2px;
}

.image-lens-placeholder {
    width: 100%;
    height: 420px;
    background: var(--bg-showcase-offwhite);
    border: 1px solid var(--border-subtle-light);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-muted-light);
    font-weight: 600;
    font-size: 1.15rem;
    padding: 2rem;
    text-align: center;
}

.article-feature-image {
    margin: 2.5rem 0;
}

.article-feature-image figcaption {
    font-size: 0.85rem;
    color: var(--text-muted-light);
    text-align: center;
    padding: 1rem 0;
}

.split-layout-container {
    display: flex;
    width: 95%;
    max-width: 1250px;
    margin: 3rem auto 6rem auto;
    padding: 0 1rem;
    gap: 4rem;
}

.sidebar-left-pane {
    width: 280px;
    flex: 0 0 280px;
    background: var(--bg-dark-solid);
    background: var(--bg-dark-canvas);
    border: 1px solid var(--border-subtle-dark);
    border-radius: 8px;
    padding: 1.5rem;
    color: var(--text-on-dark);
    height: fit-content;
    position: sticky;
    top: 40px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
}

.similar-articles-panel h3 {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: var(--text-muted-dark);
    margin-bottom: 1.25rem;
    font-weight: 700;
    border-bottom: 1px solid var(--border-subtle-dark);
    padding-bottom: 0.75rem;
}

.similar-links-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.project-link-card {
    display: flex;
    align-items: center;
    padding: 0.85rem 0.6rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
    text-decoration: none;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-link-card:last-child {
    border-bottom: none;
}

.project-link-card:hover {
    padding-left: 1rem;
    background: var(--bg-surface-pill);
    border-radius: 4px;
}

.project-link-text {
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.4;
    color: var(--text-muted-dark);
    transition: color 0.2s ease;
}

.project-link-card:hover .project-link-text {
    color: var(--text-on-dark);
}

.main-content {
    flex: 1;
    max-width: var(--max-content-width);
    margin: 0 auto;
}

.article-section {
    margin-bottom: 2.5rem;
}

.article-section h2 {
    font-size: 1.75rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
    color: var(--text-on-light);
    letter-spacing: -0.5px;
}

.article-section p {
    font-family: var(--font-serif);
    font-size: 1.25rem;
    line-height: 1.8;
    color: #242424;
    margin-bottom: 1.75rem;
}

.mid-article-quote {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 2.1rem;
    line-height: 1.35;
    color: var(--text-on-light);
    border-left: 3px solid var(--text-on-light);
    padding-left: 2rem;
    margin: 4rem 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    letter-spacing: -1px;
}

.quote-attribution {
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: 600;
    font-style: normal;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--text-muted-light);
}

.code-snippet-box {
    background: #0f141c;
    border-radius: 6px;
    padding: 1.5rem;
    margin: 2.5rem 0;
    overflow-x: auto;
    border: 1px solid #1e2430;
}

.code-snippet-box pre {
    font-family: "Courier New", Courier, monospace;
    font-size: 0.9rem;
    color: #a6acb8;
    line-height: 1.6;
}

.secondary-graph-lens {
    width: 100%;
    background: var(--bg-showcase-offwhite);
    border: 1px solid var(--border-subtle-light);
    border-radius: 6px;
    padding: 2rem;
    margin: 2.5rem 0;
}

.graph-bar-wireframe {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.wireframe-bar {
    background: var(--bg-dark-solid);
    color: var(--text-on-dark);
    font-size: 0.8rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    padding-left: 1rem;
    border-radius: 4px;
    min-width: fit-content;
    padding-right: 1rem;
}

.wireframe-bar span {
    padding: 0.6rem 0;
}

@media (max-width: 1024px) {
    .header-inner-content { padding: 4rem 1rem 2rem 1rem; }
    .article-title { font-size: 2.5rem; }
    .article-description { font-size: 1.2rem; }
    .image-lens-placeholder { height: 320px; }
    .split-layout-container { flex-direction: column; width: 95%; padding: 0; gap: 3rem; margin-top: 1rem; }
    .sidebar-left-pane { width: 100%; position: relative; top: 0; box-shadow: none; }
}`;

const ARTICLE_JS = `document.addEventListener('DOMContentLoaded', () => {
    const projectLinks = document.querySelectorAll('.project-link-card');
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const destinationId = link.getAttribute('href');
            if (destinationId && destinationId.startsWith('#') && destinationId.length > 1) {
                e.preventDefault();
                const elementTarget = document.querySelector(destinationId);
                if (elementTarget) {
                    elementTarget.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});`;

function escapeHTML(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function compileArticleHTML(data, isStandalone = true) {
    const tagsHTML = data.tags
        .map(tag => `<span class="mono-tag-pill">#${escapeHTML(tag)}</span>`)
        .join('\n                ');

    let sidebarHTML = '';
    if (data.similar_enabled && data.similar_links.length > 0) {
        const linksHTML = data.similar_links
            .map(item => `<li><a href="${escapeHTML(item.href)}" class="project-link-card"><span class="project-link-text">${escapeHTML(item.title)}</span></a></li>`)
            .join('\n                    ');
        sidebarHTML = `
        <aside class="sidebar-left-pane">
            <div class="similar-articles-panel">
                <h3>Similar Articles</h3>
                <ul class="similar-links-list">
                    ${linksHTML}
                </ul>
            </div>
        </aside>`;
    }

    let performanceHTML = '';
    if (data.perf_p1 || data.metrics.length > 0) {
        const barsHTML = data.metrics
            .map(m => `<div class="wireframe-bar" style="width: ${escapeHTML(m.value)}; background: ${m.color};"><span>${escapeHTML(m.label)} (${escapeHTML(m.value)})</span></div>`)
            .join('\n                    ');
        performanceHTML = `
        <section class="article-section">
            <h2>Performance &amp; Architecture Benchmarks</h2>
            ${data.perf_p1 ? `<p>${escapeHTML(data.perf_p1)}</p>` : ''}
            ${data.metrics.length > 0 ? `<div class="secondary-graph-lens"><div class="graph-bar-wireframe">${barsHTML}</div></div>` : ''}
        </section>`;
    }

    const blocksHTML = data.blocks.map(block => {
        if (block.type === 'paragraph') {
            return `
            <section class="article-section">
                ${block.heading ? `<h2>${escapeHTML(block.heading)}</h2>` : ''}
                <p>${escapeHTML(block.text)}</p>
            </section>`;
        } else if (block.type === 'image') {
            return `
            <figure class="article-feature-image">
                <div class="image-lens-placeholder">[ ${escapeHTML(block.placeholder)} ]</div>
                <figcaption>${escapeHTML(block.caption)}</figcaption>
            </figure>`;
        } else if (block.type === 'code') {
            return `
            <section class="article-section">
                ${block.heading ? `<h2>${escapeHTML(block.heading)}</h2>` : ''}
                <div class="code-snippet-box">
                    <pre><code>${escapeHTML(block.code)}</code></pre>
                </div>
            </section>`;
        } else if (block.type === 'quote') {
            return `
            <blockquote class="mid-article-quote">
                “${escapeHTML(block.text)}”
                <span class="quote-attribution">— ${escapeHTML(block.author)}</span>
            </blockquote>`;
        }
        return '';
    }).join('\n');

    const styleTag = isStandalone
        ? `<style>\n${ARTICLE_CSS}\n    </style>`
        : `<link rel="stylesheet" href="style.css">`;

    const scriptTag = isStandalone
        ? `<script>\n${ARTICLE_JS}\n    </script>`
        : `<script src="script.js"></script>`;

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHTML(data.title)}</title>
    ${styleTag}
</head>
<body>
    <header class="full-bleed-header">
        <div class="header-inner-content">
            <h1 class="article-title">${escapeHTML(data.title)}</h1>
            <p class="article-description">${escapeHTML(data.description)}</p>
            <div class="description-tags-container">
                ${tagsHTML}
            </div>
            <div class="article-meta">
                <div class="author-avatar">${escapeHTML(data.author_initials)}</div>
                <div>
                    <div class="author-name">${escapeHTML(data.author_name)}</div>
                    <div class="dates">Published: ${escapeHTML(data.date)}</div>
                </div>
            </div>
        </div>
    </header>

    <div class="split-layout-container">
        ${sidebarHTML}
        <main class="main-content">
            ${blocksHTML}
            ${performanceHTML}
        </main>
    </div>

    ${scriptTag}
</body>
</html>`;
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('generatorForm');
    const blocksContainer = document.getElementById('blocksContainer');
    const addBlockBtn = document.getElementById('addBlockBtn');
    const blockTypeSelect = document.getElementById('blockTypeSelect');
    const toggleSimilarBtn = document.getElementById('toggleSimilarBtn');
    const similarArticlesPanel = document.getElementById('similarArticlesPanel');
    const addSimilarBtn = document.getElementById('addSimilarBtn');
    const similarLinksContainer = document.getElementById('similarLinksContainer');

    const livePreviewFrame = document.getElementById('livePreviewFrame');
    const liveHtmlCode = document.getElementById('liveHtmlCode');
    const liveJsonCode = document.getElementById('liveJsonCode');
    const liveCssCode = document.getElementById('liveCssCode');
    const liveJsCode = document.getElementById('liveJsCode');
    const copyCodeBtn = document.getElementById('copyCodeBtn');

    let currentActiveTab = 'visual';

    liveCssCode.textContent = ARTICLE_CSS;
    liveJsCode.textContent = ARTICLE_JS;

    function createSimilarLinkRow(titleVal = '', hrefVal = '') {
        const row = document.createElement('div');
        row.className = 'similar-link-row';
        row.style.display = 'flex';
        row.style.gap = '8px';
        row.style.marginBottom = '8px';
        row.innerHTML = `
            <input type="text" placeholder="Article Title" class="sim-title" style="flex: 1;">
            <input type="text" placeholder="#anchor or URL" class="sim-href" style="flex: 1;">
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

    function createBlockCard(type, blockValues = {}) {
        const block = document.createElement('div');
        block.className = 'block-card';
        block.dataset.type = type;

        let innerContent = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.85rem; background:#f4f4f5; padding:0.45rem 0.65rem; border-radius:4px;">
                <strong>SECTION: ${type.toUpperCase()}</strong>
                <button type="button" class="remove-block-btn">Delete</button>
            </div>
        `;

        if (type === 'paragraph') {
            innerContent += `
                <div class="form-group">
                    <label>Section Heading H2 (Optional):</label>
                    <input type="text" class="block-heading" placeholder="e.g. Project Performance">
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label>Paragraph Body Copy:</label>
                    <textarea class="block-text" rows="3" placeholder="Enter content copy blocks..."></textarea>
                </div>`;
        } else if (type === 'image') {
            innerContent += `
                <div class="form-group">
                    <label>Image Wireframe Placeholder Text:</label>
                    <input type="text" class="block-placeholder" placeholder="e.g. Architecture Diagram Layout">
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label>Image Caption:</label>
                    <input type="text" class="block-caption" placeholder="Fig 1.0 - Layout flowchart...">
                </div>`;
        } else if (type === 'code') {
            innerContent += `
                <div class="form-group">
                    <label>Section Heading H2 (Optional):</label>
                    <input type="text" class="block-heading" placeholder="e.g. Optimization Algorithm">
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label>Code Snippet:</label>
                    <textarea class="block-code" rows="5" style="font-family:monospace;" placeholder="export const runtime = 'edge'..."></textarea>
                </div>`;
        } else if (type === 'quote') {
            innerContent += `
                <div class="form-group">
                    <label>Pull-Quote Content:</label>
                    <input type="text" class="block-quote-text" placeholder="Enter quote sentence...">
                </div>
                <div class="form-group" style="margin-bottom:0;">
                    <label>Quote Author / Source:</label>
                    <input type="text" class="block-quote-author" placeholder="Author Name">
                </div>`;
        }

        block.innerHTML = innerContent;

        // Populate fields if restoring from a draft JSON
        if (type === 'paragraph') {
            block.querySelector('.block-heading').value = blockValues.heading || '';
            block.querySelector('.block-text').value = blockValues.text || '';
        } else if (type === 'image') {
            block.querySelector('.block-placeholder').value = blockValues.placeholder || '';
            block.querySelector('.block-caption').value = blockValues.caption || '';
        } else if (type === 'code') {
            block.querySelector('.block-heading').value = blockValues.heading || '';
            block.querySelector('.block-code').value = blockValues.code || '';
        } else if (type === 'quote') {
            block.querySelector('.block-quote-text').value = blockValues.text || '';
            block.querySelector('.block-quote-author').value = blockValues.author || '';
        }

        block.querySelector('.remove-block-btn').addEventListener('click', () => {
            block.remove();
            syncLiveWorkspace();
        });
        blocksContainer.appendChild(block);
    }

    function collectFormData() {
        const getValById = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : '';
        };

        const colors = ["#09090b", "#27272a", "#71717a"];
        const metricsRaw = getValById('metrics_raw');
        const parsedMetrics = [];
        if (metricsRaw) {
            metricsRaw.split(',').forEach((pair, i) => {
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

        const payload = {
            project_num: getValById('project_num') || '1',
            project_id: `PROJECT_${getValById('project_num') || '1'}`,
            title: getValById('title'),
            description: getValById('description'),
            tags_raw: getValById('tags'),
            tags: getValById('tags').split(',').map(t => t.trim()).filter(Boolean),
            author_name: getValById('author_name'),
            author_initials: getValById('author_initials'),
            date: getValById('date'),
            perf_p1: getValById('perf_p1'),
            metrics_raw: metricsRaw,
            metrics: parsedMetrics,
            similar_enabled: similarArticlesPanel.style.display !== 'none',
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
            const blockData = { type };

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

    function buildDraftJSONObject(data) {
        return {
            schema_version: "1.0",
            exported_at: new Date().toISOString(),
            project_num: data.project_num,
            title: data.title,
            description: data.description,
            tags: data.tags_raw,
            author_name: data.author_name,
            author_initials: data.author_initials,
            date: data.date,
            perf_p1: data.perf_p1,
            metrics_raw: data.metrics_raw,
            similar_enabled: data.similar_enabled,
            similar_links: data.similar_links,
            blocks: data.blocks
        };
    }

    function restoreDraftFromJSON(draft) {
        if (!draft || typeof draft !== 'object') {
            alert('Invalid draft JSON structure.');
            return;
        }

        document.getElementById('project_num').value = draft.project_num || '1';
        document.getElementById('title').value = draft.title || '';
        document.getElementById('description').value = draft.description || '';
        document.getElementById('tags').value = Array.isArray(draft.tags) ? draft.tags.join(', ') : (draft.tags || '');
        document.getElementById('author_name').value = draft.author_name || '';
        document.getElementById('author_initials').value = draft.author_initials || '';
        document.getElementById('date').value = draft.date || '';
        document.getElementById('perf_p1').value = draft.perf_p1 || '';
        document.getElementById('metrics_raw').value = draft.metrics_raw || '';

        // Restore Similar Articles panel
        similarLinksContainer.innerHTML = '';
        if (draft.similar_enabled) {
            similarArticlesPanel.style.display = 'block';
            toggleSimilarBtn.textContent = 'Hide Similar Articles Module';
        } else {
            similarArticlesPanel.style.display = 'none';
            toggleSimilarBtn.textContent = 'Show Similar Articles Module';
        }

        if (Array.isArray(draft.similar_links)) {
            draft.similar_links.forEach(link => {
                createSimilarLinkRow(link.title || '', link.href || '');
            });
        }

        // Restore Dynamic Blocks
        blocksContainer.innerHTML = '';
        if (Array.isArray(draft.blocks)) {
            draft.blocks.forEach(block => {
                if (block && block.type) {
                    createBlockCard(block.type, block);
                }
            });
        }

        syncLiveWorkspace();
    }

    function syncLiveWorkspace() {
        const data = collectFormData();
        const standaloneHTML = compileArticleHTML(data, true);
        const modularHTML = compileArticleHTML(data, false);
        const draftObj = buildDraftJSONObject(data);

        liveHtmlCode.textContent = modularHTML;
        liveJsonCode.textContent = JSON.stringify(draftObj, null, 2);

        let scrollY = 0;
        try {
            if (livePreviewFrame.contentWindow) {
                scrollY = livePreviewFrame.contentWindow.scrollY;
            }
        } catch (err) {}

        livePreviewFrame.srcdoc = standaloneHTML;
        livePreviewFrame.onload = () => {
            try {
                livePreviewFrame.contentWindow.scrollTo(0, scrollY);
            } catch (err) {}
        };
    }

    form.addEventListener('input', syncLiveWorkspace);
    form.addEventListener('submit', (e) => e.preventDefault());

    // Tab switching logic
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            currentActiveTab = btn.dataset.tab;
            document.getElementById(`tab-${currentActiveTab}`).classList.add('active');

            copyCodeBtn.style.display = currentActiveTab === 'visual' ? 'none' : 'inline-flex';
            copyCodeBtn.textContent = 'Copy Code';
        });
    });

    // Copy active code tab to clipboard
    copyCodeBtn.addEventListener('click', async () => {
        let codeToCopy = '';
        if (currentActiveTab === 'html') codeToCopy = liveHtmlCode.textContent;
        if (currentActiveTab === 'json') codeToCopy = liveJsonCode.textContent;
        if (currentActiveTab === 'css') codeToCopy = ARTICLE_CSS;
        if (currentActiveTab === 'js') codeToCopy = ARTICLE_JS;

        try {
            await navigator.clipboard.writeText(codeToCopy);
            copyCodeBtn.textContent = 'Copied!';
            setTimeout(() => { copyCodeBtn.textContent = 'Copy Code'; }, 1500);
        } catch (err) {
            alert('Unable to copy automatically.');
        }
    });

    // Save Draft (.json) Button
    document.getElementById('exportDraftBtn').addEventListener('click', () => {
        const data = collectFormData();
        const draftObj = buildDraftJSONObject(data);
        const jsonString = JSON.stringify(draftObj, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });

        const slug = (data.title || 'article')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');

        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${data.project_id}_${slug || 'draft'}.json`;
        a.click();
    });

    // Load Draft (.json) Button & File Input
    const importDraftInput = document.getElementById('importDraftInput');
    document.getElementById('importDraftBtn').addEventListener('click', () => {
        importDraftInput.click();
    });

    importDraftInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const parsed = JSON.parse(event.target.result);
                restoreDraftFromJSON(parsed);
            } catch (err) {
                alert('Error parsing JSON draft file: ' + err.message);
            } finally {
                importDraftInput.value = '';
            }
        };
        reader.readAsText(file);
    });

    // Similar Articles toggle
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

    addSimilarBtn.addEventListener('click', () => {
        createSimilarLinkRow();
        syncLiveWorkspace();
    });

    addBlockBtn.addEventListener('click', () => {
        createBlockCard(blockTypeSelect.value);
        syncLiveWorkspace();
    });

    // Export Buttons
    document.getElementById('previewLiveBtn').addEventListener('click', () => {
        const data = collectFormData();
        const standaloneHTML = compileArticleHTML(data, true);
        const blob = new Blob([standaloneHTML], { type: 'text/html' });
        window.open(URL.createObjectURL(blob), '_blank');
    });

    document.getElementById('downloadSingleBtn').addEventListener('click', () => {
        const data = collectFormData();
        const standaloneHTML = compileArticleHTML(data, true);
        const blob = new Blob([standaloneHTML], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${data.project_id}_index.html`;
        a.click();
    });

    document.getElementById('downloadZipBtn').addEventListener('click', async () => {
        if (typeof JSZip === 'undefined') {
            alert('ZIP library still loading, please try again in a second.');
            return;
        }
        const data = collectFormData();
        const zip = new JSZip();
        const folder = zip.folder(data.project_id);
        folder.file('index.html', compileArticleHTML(data, false));
        folder.file('style.css', ARTICLE_CSS);
        folder.file('script.js', ARTICLE_JS);

        const content = await zip.generateAsync({ type: 'blob' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(content);
        a.download = `${data.project_id}.zip`;
        a.click();
    });

    // Initial live render on load
    syncLiveWorkspace();
});
