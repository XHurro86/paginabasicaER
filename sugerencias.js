// Ensure EmailJS is initialized before proceeding
(function() {
    emailjs.init('WZf9ArbU7SnUPOC2z'); // Replace with your actual EmailJS Public Key
})();

const form = document.getElementById('form');
const submitButton = document.getElementById('button');

form.addEventListener('submit', async function(event) {
    event.preventDefault(); 

   
    const nameInput = document.getElementById('nombre');
    const messageInput = document.getElementById('mensaje');
    const phoneInput = document.getElementById('telefono');

    if (!nameInput.value.trim() || !messageInput.value.trim() || !phoneInput.value.trim()) {
        alert('Please fill in all fields before sending your suggestion.');
        return; 
    }

   
    submitButton.value = 'Sending...';
    submitButton.disabled = true; 

    const serviceID = 'default_service'; 
    const templateID = 'template_1isbc2i';

    try {
        await emailjs.sendForm(serviceID, templateID, this);
        alert('Thank you! Your suggestion has been sent successfully.');
        form.reset(); 
    } catch (error) {
        console.error('Email sending failed:', error);
        let errorMessage = 'Oops! Something went wrong while sending your suggestion.';

        if (error.status && error.text) {
            errorMessage += `\nError: ${error.status} - ${error.text}`;
        } else if (error.message) {
            errorMessage += `\nError: ${error.message}`;
        }
        alert(errorMessage + '\nPlease try again.');
    } finally {
       
        submitButton.value = 'Enviar sugerencia';
        submitButton.disabled = false;
    }
});