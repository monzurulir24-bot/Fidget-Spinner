document.querySelectorAll('.spinner-viewport').forEach(viewport => {
    const body = viewport.querySelector('.spinner-body');
    
    let rotation = 0;
    let velocity = 0;
    let friction = 0.982; 
    let isActive = false;

    // DESKTOP EVENTS: Mouse over / out
    viewport.addEventListener('mouseenter', () => {
        isActive = true;
    });
    viewport.addEventListener('mouseleave', () => {
        isActive = false;
    });

    // MOBILE CHROME FIX: Unified pointer tracking
    // Handles touch holding and finger interactions flawlessly without stutters
    viewport.addEventListener('pointerdown', (e) => {
        isActive = true;
        // Prevents nasty dragging lag glitches on mobile touch viewports
        if(e.pointerType === 'touch') {
            viewport.setPointerCapture(e.pointerId);
        }
    });

    viewport.addEventListener('pointerup', (e) => {
        isActive = false;
        if(e.pointerType === 'touch') {
            viewport.releasePointerCapture(e.pointerId);
        }
    });

    viewport.addEventListener('pointercancel', () => {
        isActive = false;
    });

    // Hardware accelerated decoupled loop frame
    function frameUpdate() {
        if (isActive) {
            if (velocity < 40) {
                velocity += 1.2; 
            }
        } else {
            velocity *= friction;
            if (Math.abs(velocity) < 0.01) velocity = 0;
        }

        rotation += velocity;
        body.style.transform = `rotate(${rotation}deg)`;
        
        requestAnimationFrame(frameUpdate);
    }
    
    requestAnimationFrame(frameUpdate);
});