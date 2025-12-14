// Form Submit karne par message show karega
document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Page reload nahi hoga

    // User ka data collect karo (Asal mein ye server par bhejna hoga)
    const name = this.querySelector('input[type="text"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const service = this.querySelector('select').value;

    // Success message show karo
    alert(`Shukriya ${name}!\nAapki booking request submit ho gayi hai.\nHum jald aapko phone karenge (${phone}).\nService: ${service}`);

    // Form ko reset kar do
    this.reset();

    // WhatsApp message bhejne ka option (Optional)
    const whatsappMsg = `Hello! I just booked a service from your website.\nName: ${name}\nPhone: ${phone}\nService: ${service}`;
    const whatsappUrl = `https://wa.me/966536824559?text=${encodeURIComponent(whatsappMsg)}`;
    console.log("WhatsApp Link for confirmation: ", whatsappUrl); // Developer dek sake
});

// WhatsApp button ko extra interactive banane ke liye
const whatsappBtn = document.querySelector('.float-whatsapp');
whatsappBtn.addEventListener('click', function() {
    // Click hone par kuch animation ya sound add kar sakte hain
    console.log("WhatsApp button clicked. Opening chat...");
});

// Simple "Book Now" button scroll animation
document.querySelectorAll('.btn-book, .btn-hero').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#book') {
            e.preventDefault();
            document.getElementById('book').scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});