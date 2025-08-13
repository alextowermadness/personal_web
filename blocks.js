/*
 * blocks.js
 * Handles interactive block manipulation and layout management
 * Supports drag-resize, color changes, and layout persistence
 */

document.addEventListener('DOMContentLoaded', function() {
    // Set up initial state
    initializeColorPickers();
    initializeResizeHandlers();
    
    // Restore previous session or use defaults
    if (localStorage.getItem('savedLayout')) {
        loadSavedLayout();
    } else {
        loadTemplate('default');
    }
});

// Color management system
function initializeColorPickers() {
    const colorMappings = {
        headerColor: 'headerBlock',
        leftColor: 'leftBlock',
        rightColor: 'rightBlock',
        footerColor: 'footerBlock'
    };

    Object.entries(colorMappings).forEach(([inputId, blockId]) => {
        const input = document.getElementById(inputId);
        const block = document.getElementById(blockId);
        
        if (input && block) {
            block.style.backgroundColor = input.value;
            input.addEventListener('input', () => {
                block.style.backgroundColor = input.value;
            });
        }
    });
}

// Block resize system
function initializeResizeHandlers() {
    const resizeHandles = document.querySelectorAll('.resize-handle');
    
    resizeHandles.forEach(handle => {
        handle.addEventListener('mousedown', initResize);
        handle.style.opacity = '0';
        handle.parentElement.addEventListener('mouseover', () => {
            handle.style.opacity = '0.2';
        });
        handle.parentElement.addEventListener('mouseout', () => {
            handle.style.opacity = '0';
        });
    });
}

function initResize(e) {
    e.preventDefault();
    const block = e.target.parentElement;
    let startY = e.clientY;
    let startHeight = block.offsetHeight;
    
    function resize(e) {
        const newHeight = startHeight + (e.clientY - startY);
        if (newHeight >= 50) {
            block.style.height = `${newHeight}px`;
        }
    }
    
    function stopResize() {
        window.removeEventListener('mousemove', resize);
        window.removeEventListener('mouseup', stopResize);
    }
    
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResize);
}

// Preset layout configurations
function loadTemplate(template) {
    const layouts = {
        default: {
            header: { height: '100px', width: '100%' },
            left: { width: '33%', height: '200px' },
            right: { width: '67%', height: '200px' },
            footer: { height: '100px', width: '100%' }
        },
        wide: {
            header: { height: '80px', width: '100%' },
            left: { width: '50%', height: '250px' },
            right: { width: '50%', height: '250px' },
            footer: { height: '80px', width: '100%' }
        },
        narrow: {
            header: { height: '60px', width: '100%' },
            left: { width: '25%', height: '300px' },
            right: { width: '75%', height: '300px' },
            footer: { height: '60px', width: '100%' }
        }
    };

    const selectedLayout = layouts[template];
    if (!selectedLayout) return;

    Object.entries(selectedLayout).forEach(([blockName, styles]) => {
        const block = document.getElementById(`${blockName}Block`);
        if (block) {
            block.style.transition = 'all 0.3s ease-in-out';
            Object.assign(block.style, styles);
            
            setTimeout(() => {
                block.style.transition = '';
            }, 300);
        }
    });
}

// Layout persistence handlers
function saveLayout() {
    const layout = {
        header: {
            color: document.getElementById('headerColor').value,
            height: document.getElementById('headerBlock').style.height,
            width: document.getElementById('headerBlock').style.width
        },
        left: {
            color: document.getElementById('leftColor').value,
            height: document.getElementById('leftBlock').style.height,
            width: document.getElementById('leftBlock').style.width
        },
        right: {
            color: document.getElementById('rightColor').value,
            height: document.getElementById('rightBlock').style.height,
            width: document.getElementById('rightBlock').style.width
        },
        footer: {
            color: document.getElementById('footerColor').value,
            height: document.getElementById('footerBlock').style.height,
            width: document.getElementById('footerBlock').style.width
        }
    };
    
    localStorage.setItem('savedLayout', JSON.stringify(layout));
    
    const message = document.createElement('div');
    message.textContent = 'Layout saved successfully!';
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px;
        border-radius: 5px;
        animation: fadeOut 3s forwards;
    `;
    document.body.appendChild(message);
    setTimeout(() => message.remove(), 3000);
}

function loadSavedLayout() {
    const savedLayout = localStorage.getItem('savedLayout');
    if (!savedLayout) {
        alert('No saved layout found!');
        return;
    }
    
    try {
        const layout = JSON.parse(savedLayout);
        
        Object.entries(layout).forEach(([blockName, styles]) => {
            const block = document.getElementById(`${blockName}Block`);
            const colorInput = document.getElementById(`${blockName}Color`);
            
            if (block && styles) {
                block.style.transition = 'all 0.3s ease-in-out';
                
                block.style.backgroundColor = styles.color;
                block.style.height = styles.height || '';
                block.style.width = styles.width || '';
                
                if (colorInput) {
                    colorInput.value = styles.color;
                }
                
                setTimeout(() => {
                    block.style.transition = '';
                }, 300);
            }
        });
    } catch (error) {
        alert('Error loading saved layout');
        console.error('Error loading layout:', error);
    }
}