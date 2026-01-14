document.addEventListener('DOMContentLoaded', () => {
    
    const sloganElement = document.querySelector(".slogan");
    
    // Eğer slogan alanının içi boşsa daktilo efektini başlat
    if (sloganElement && sloganElement.innerHTML.trim() === "") {
        const academicText = "Computer Engineering Student | Ankara University"; 
        let i = 0;
        
        function typeWriter() {
            if (i < academicText.length) {
                sloganElement.innerHTML += academicText.charAt(i);
                i++;
                setTimeout(typeWriter, 100); // Yazma hızı
            }
        }
        typeWriter();
    }

    //FORM AND FEEDBACK SELECTORS
    const contactForm = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    //CONTACT FORM SUBMISSION LOGIC
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            feedback.style.display = "none";

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === "" || email === "" || message === "") {
                showFeedback("All fields are required.", "error");
                return;
            }

            if (!validateEmail(email)) {
                showFeedback("Please enter a valid email.", "error");
                return;
            }

            showFeedback("Thank you! Your message has been sent successfully.", "success");
            contactForm.reset();
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showFeedback(text, type) {
        feedback.innerText = text;
        feedback.style.display = "block";
        feedback.style.color = (type === "success") ? "#2ec26c" : "#e02d2d";
        
        feedback.style.opacity = "0";
        setTimeout(() => {
            feedback.style.transition = "opacity 0.4s ease";
            feedback.style.opacity = "1";
        }, 10);
    }
});