// Semantic Network Initialization and UI Logic

// Configuration colors map matching the CSS
const groupColors = {
    'hub': '#94a3b8',
    'governance': '#0369a1',
    'funder': '#4f46e5',
    'research_academic': '#0f766e',
    'tech_partner': '#db2777',
    'global': '#d97706',
    'regulatory': '#dc2626',
    'commercializer': '#7c3aed',
    'expert': '#16a34a'
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Network
    const container = document.getElementById('mynetwork');
    
    // Determine which nodes actually have relationships
    const linkedNodeIds = new Set();
    edgesArray.forEach(e => {
        linkedNodeIds.add(e.from);
        linkedNodeIds.add(e.to);
    });

    // Only map nodes that are linked to the visual diagram
    const graphNodesArray = nodesArray.filter(node => linkedNodeIds.has(node.id));

    // Convert base data arrays to vis datasets
    const nodes = new vis.DataSet(graphNodesArray.map(node => {
        // Apply aesthetic properties based on group
        return {
            ...node,
            label: `<b>${node.label}</b>`,
            color: {
                background: groupColors[node.group] || '#ccc',
                border: groupColors[node.group] || '#ccc',
                highlight: {
                    background: '#0f172a',
                    border: '#0f172a'
                }
            },
            font: {
                color: '#1e293b',
                face: 'Inter',
                background: 'rgba(255,255,255,0.85)',
                multi: 'html'
            }
        };
    }));

    const edges = new vis.DataSet(edgesArray.map(edge => ({
        ...edge,
        color: { color: 'rgba(203, 213, 225, 0.4)', highlight: '#94a3b8' },
        smooth: { type: 'continuous' }
    })));

    const data = { nodes, edges };
    const options = {
        interaction: { hover: true },
        layout: {
            hierarchical: {
                enabled: false
            }
        },
        physics: {
            forceAtlas2Based: {
                gravitationalConstant: -100,
                centralGravity: 0.01,
                springLength: 200,
                springConstant: 0.08,
                damping: 0.4,
                avoidOverlap: 0.5
            },
            solver: 'forceAtlas2Based',
            stabilization: { iterations: 150, fit: true }
        },
        nodes: {
            shape: 'dot',
            size: 6,
            borderWidth: 0,
            shadow: false,
            font: {
                size: 15.5,
                vadjust: 16
            }
        },
        edges: {
            width: 1,
            shadow: false,
            arrows: {
                to: { enabled: false }
            },
            font: {
                color: '#64748b',
                size: 9,
                align: 'horizontal',
                background: 'rgba(255,255,255,0.85)'
            }
        }
    };

    const network = new vis.Network(container, data, options);

    // Force diagram to 70% zoom initially
    network.once("stabilizationIterationsDone", function() {
        network.moveTo({ scale: 0.7 });
    });

    // 2. Network Events
    const sidePanel = document.getElementById('side-panel');
    const panelTitle = document.getElementById('panel-title');
    const panelDesc = document.getElementById('panel-desc');
    const panelDetails = document.getElementById('panel-details');
    
    network.on('click', (params) => {
        if (params.nodes.length > 0) {
            const nodeId = params.nodes[0];
            const nodeData = nodes.get(nodeId);
            
            panelTitle.textContent = nodeData.title ? `${nodeData.title} (${nodeData.label})` : nodeData.label;
            panelDesc.textContent = nodeData.desc ? nodeData.desc : `Type: ${nodeData.group}`;
            
            // Find semantic relations for this node
            const connectedEdges = edges.get({
                filter: item => item.from === nodeId || item.to === nodeId
            });
            
            let html = '<div style="margin-bottom: 1rem;"><strong>Connections:</strong></div><ul style="padding-left:1.5rem; color:#475569; font-size:0.9rem; margin-bottom: 1rem;">';
            connectedEdges.forEach(e => {
                const targetNode = e.from === nodeId ? nodes.get(e.to) : nodes.get(e.from);
                const directionText = e.from === nodeId ? ` ${e.label} ` : ` is ${e.label} by `;
                html += `<li>... ${directionText} <strong>${targetNode.title || targetNode.label}</strong></li>`;
            });
            html += '</ul>';
            panelDetails.innerHTML = html;
            
            sidePanel.classList.remove('hidden');
        } else {
            sidePanel.classList.add('hidden');
        }
    });

    document.getElementById('close-panel').addEventListener('click', () => {
        sidePanel.classList.add('hidden');
        network.unselectAll();
    });

    // 3. Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active nav state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update active view
            const targetView = item.getAttribute('data-view');
            views.forEach(view => {
                view.classList.remove('active');
                if (view.id === `view-${targetView}`) {
                    view.classList.add('active');
                    if (targetView === 'network') {
                        network.moveTo({ scale: 0.7 }); // Return to 70% zoom when showing
                    }
                }
            });
        });
    });

    // 4. Populate Relationship Explorer
    const listContainer = document.getElementById('stakeholder-list');
    const searchInput = document.getElementById('searchInput');
    let activeStakeholderId = null;

    // Grouping labels
    const groupLabels = {
        'governance': 'Apex Governance',
        'funder': 'Philanthropy & Sovereigns',
        'research_academic': 'Research Backbone',
        'tech_partner': 'Digital Innovators',
        'global': 'Global Synergy',
        'regulatory': 'Regulatory Bodies',
        'commercializer': 'Commercialization Engine',
        'expert': 'Domain Experts & Consultants'
    };

    function renderStakeholderList(searchTerm = '') {
        listContainer.innerHTML = '';
        const grouped = {};
        Object.keys(groupLabels).forEach(k => grouped[k] = []);

        nodesArray.forEach(s => {
            if (s.group === 'hub') return;
            if (s.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
                (s.title && s.title.toLowerCase().includes(searchTerm.toLowerCase()))) {
                if (grouped[s.group]) grouped[s.group].push(s);
            }
        });

        Object.keys(grouped).forEach(catKey => {
            if (grouped[catKey].length === 0) return;

            let groupHtml = `<div class="group-header">${groupLabels[catKey]}</div>`;
            grouped[catKey].forEach(s => {
                const isActive = s.id === activeStakeholderId ? 'active' : '';
                groupHtml += `
                    <button class="stakeholder-btn ${isActive}" data-id="${s.id}">
                        <span class="stakeholder-title">${s.title || s.label}</span>
                        <span class="stakeholder-sub">${s.label}</span>
                    </button>
                `;
            });
            listContainer.innerHTML += groupHtml;
        });

        if (listContainer.innerHTML === '') {
            listContainer.innerHTML = `<div style="padding: 1rem; text-align: center; color: #94a3b8; font-size: 0.9rem;">No stakeholders found.</div>`;
        }

        // Attach listeners
        document.querySelectorAll('.stakeholder-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                activeStakeholderId = e.currentTarget.getAttribute('data-id');
                renderStakeholderList(searchInput.value);
                renderDetailPanel(activeStakeholderId);
            });
        });
    }

    // Explicitly binding selectStakeholder to window so HTML injected buttons can access it
    window.selectStakeholder = function(id) {
        activeStakeholderId = id;
        renderStakeholderList(searchInput.value);
        renderDetailPanel(id);
    };

    function renderDetailPanel(id) {
        const panel = document.getElementById('detail-panel');
        const sh = nodesArray.find(n => n.id === id);
        
        // Find relationships
        const rels = edgesArray.filter(r => r.from === id || r.to === id);

        let html = `
            <div class="animate-fade-in" style="margin-bottom: 2rem;">
                <div style="display:inline-block; padding: 0.25rem 0.75rem; background: ${groupColors[sh.group]}20; color: ${groupColors[sh.group]}; border-radius: 99px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; margin-bottom: 1rem;">
                    ${groupLabels[sh.group]}
                </div>
                <h2 style="font-size: 1.8rem; color: #0f172a; margin-bottom: 0.5rem;">${sh.title ? `${sh.title} (${sh.label})` : sh.label}</h2>
                <p style="color: #475569; font-size: 1rem; line-height: 1.6;">${sh.desc || ''}</p>
            </div>

            <div class="animate-fade-in" style="animation-delay: 0.1s; border-top: 1px solid #e2e8f0; padding-top: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h3 style="font-size: 1.2rem; color: #0f172a;">Key Relationships</h3>
                    <span style="background: #f1f5f9; padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.8rem; font-weight: 600; color: #64748b;">${rels.length} Connections</span>
                </div>
        `;

        if (rels.length === 0) {
            html += `<p style="color: #94a3b8; font-style: italic;">No direct relationships documented.</p>`;
        } else {
            rels.forEach(r => {
                const isSource = (r.from === id);
                const otherId = isSource ? r.to : r.from;
                const otherEntity = nodesArray.find(n => n.id === otherId);
                const directionIcon = isSource ? '&#8594;' : '&#8592;';
                const proofText = r.proof || 'Relationship context active within ecosystem structural flow.';

                html += `
                    <div class="rel-card">
                        <div class="rel-header">
                            <button class="rel-target" onclick="window.selectStakeholder('${otherId}')">
                                <span style="color: #94a3b8;">${directionIcon}</span> ${otherEntity.title || otherEntity.label}
                            </button>
                            <span class="rel-badge">${r.label.replace(/_/g, ' ')}</span>
                        </div>
                        <div class="rel-proof">
                            <strong>Context:</strong> ${proofText}
                        </div>
                    </div>
                `;
            });
        }
        
        html += `</div>`;
        panel.innerHTML = html;
        
        // Also highlight node in network graph seamlessly
        try {
            network.selectNodes([id]);
            network.focus(id, { scale: 1.2, animation: { duration: 500, easingFunction: 'easeInOutQuad' } });
        } catch(e) {}
    }

    searchInput.addEventListener('input', (e) => {
        renderStakeholderList(e.target.value);
    });

    renderStakeholderList();

    // 5. Initialize Overview Chart.js
    function initChart() {
        const counts = {};
        Object.keys(groupLabels).forEach(k => counts[k] = 0);
        
        nodesArray.forEach(n => {
            if (n.group !== 'hub' && counts[n.group] !== undefined) {
                counts[n.group]++;
            }
        });

        const labels = Object.keys(counts).map(k => groupLabels[k]);
        const data = Object.values(counts);
        const bgColors = Object.keys(counts).map(k => groupColors[k]);

        const ctx = document.getElementById('stakeholderChart');
        if(!ctx) return;

        new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: bgColors,
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { display: false }
                }
            }
        });

        const legendContainer = document.getElementById('category-legend');
        Object.keys(counts).forEach(key => {
            if(counts[key] > 0) {
                legendContainer.innerHTML += `
                    <div class="legend-row">
                        <div class="legend-row-left">
                            <span class="legend-dot" style="background-color: ${groupColors[key]}"></span>
                            <span style="color: #334155">${groupLabels[key]}</span>
                        </div>
                        <span class="legend-count">${counts[key]}</span>
                    </div>
                `;
            }
        });
    }

    setTimeout(initChart, 200);
});
