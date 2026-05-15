(function() {
    const dropdown = document.querySelector('.dropdown');
    const btn = dropdown && dropdown.querySelector('.dropdownBtn');
    const content = dropdown && dropdown.querySelector('.dropdownContent');
    
    if (!btn || !menu) return;

    btn.addEventListener('click', function(e) {
        const open = dropdown.classList.toggle('show');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            dropdown.classList.remove('show');
            btn.setAttribute('aria-expanded', 'false');
            btn.focus();
        }
    });
})();