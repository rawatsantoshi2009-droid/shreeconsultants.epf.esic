document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Navigation Logic
    window.showSection = (id) => {
        const sections = document.querySelectorAll('.content-section');
        const navLinks = document.querySelectorAll('nav a');

        sections.forEach(s => s.classList.remove('active'));
        navLinks.forEach(a => a.classList.remove('active'));

        const targetSection = document.getElementById(id);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Handle active state in nav
        const activeLink = Array.from(navLinks).find(link => 
            link.getAttribute('onclick').includes(id)
        );
        if (activeLink) {
            activeLink.classList.add('active');
        }
    };

    // Simulated ECR Generation
    const ecrBtn = document.querySelector('#ecr .btn-primary');
    if (ecrBtn) {
        ecrBtn.addEventListener('click', () => {
            const originalText = ecrBtn.innerText;
            ecrBtn.innerText = 'Processing Data...';
            ecrBtn.disabled = true;
            ecrBtn.style.opacity = '0.7';

            setTimeout(() => {
                alert('Success! ECR Draft for April 2026 has been generated. You can now download the TXT file for upload to the EPFO portal.');
                ecrBtn.innerText = originalText;
                ecrBtn.disabled = false;
                ecrBtn.style.opacity = '1';
            }, 2000);
        });
    }

    // Simulated Claim Initiation
    const claimBtn = document.querySelector('#claims .btn-primary');
    if (claimBtn) {
        claimBtn.addEventListener('click', () => {
            const uan = document.querySelector('#claims input').value;
            if (!uan) {
                alert('Please enter a valid UAN');
                return;
            }
            
            claimBtn.innerText = 'Verifying UAN...';
            setTimeout(() => {
                alert('UAN Verified. Aadhaar OTP has been sent to the registered mobile number. Please check the EPFO portal for final submission.');
                claimBtn.innerText = 'Verify & Initiate Claim';
            }, 1500);
        });
    }

    // Add some dynamic count-up effect to stats
    const values = document.querySelectorAll('.stats-card .value');
    values.forEach(val => {
        if (val.innerText.includes('₹')) {
            // Simulated count up could go here
        }
    });
});
