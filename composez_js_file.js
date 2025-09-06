// Configuration
const PHONE_NUMBER = '+221773563260';
const EMAIL = 'sidney4work@gmail.com';

// Fonction pour récupérer toutes les données du formulaire
function getFormData() {
    const formData = {
        nom: document.getElementById("nom").value.trim(),
        email: document.getElementById("email").value.trim(),
        voyageurs: document.getElementById("voyageurs").value || "0",
        enfants: document.getElementById("enfants").value || "0",
        dateArrivee: document.getElementById("dateArrivee").value || "À définir",
        duree: document.getElementById("duree").value || "À définir",
        budget: document.getElementById("budget").value || "Non précisé",
        hebergement: document.getElementById("hebergement").value || "Pas de préférence",
        mobilite: document.getElementById("mobilite").value || "Bonne mobilité",
        message: document.getElementById("message").value.trim()
    };

    // Récupérer les centres d'intérêts sélectionnés
    const selectedInterests = [];
    document.querySelectorAll('input[name="interests"]:checked').forEach(checkbox => {
        selectedInterests.push(checkbox.value);
    });
    
    const otherInterests = document.getElementById("interets").value.trim();
    if (otherInterests) {
        selectedInterests.push(otherInterests);
    }
    
    formData.interets = selectedInterests.length > 0 ? selectedInterests.join(', ') : "Non précisé";

    // Récupérer les régions sélectionnées
    const selectedRegions = [];
    document.querySelectorAll('input[name="regions"]:checked').forEach(checkbox => {
        selectedRegions.push(checkbox.value);
    });
    
    formData.regions = selectedRegions.length > 0 ? selectedRegions.join(', ') : "Toutes régions";

    return formData;
}

// Fonction pour formater le message
function formatMessage(data) {
    const totalPersonnes = parseInt(data.voyageurs) + parseInt(data.enfants);
    
    return `🇸🇳 DEMANDE DE CIRCUIT SUR-MESURE

👤 INFORMATIONS PERSONNELLES
• Nom : ${data.nom}
• Email : ${data.email}

👥 GROUPE DE VOYAGE
• Voyageurs (+10 ans) : ${data.voyageurs}
• Enfants (2-10 ans) : ${data.enfants}
• Total : ${totalPersonnes} personne(s)

📅 DATES & DURÉE
• Date d'arrivée souhaitée : ${data.dateArrivee}
• Durée du séjour : ${data.duree} jours

💰 BUDGET & HÉBERGEMENT
• Budget approximatif : ${data.budget}
• Type d'hébergement : ${data.hebergement}

🌍 RÉGIONS À VISITER
${data.regions}

🎯 CENTRES D'INTÉRÊTS
${data.interets}

🚶 MOBILITÉ
${data.mobilite}

💬 MESSAGE PERSONNALISÉ
${data.message || "Aucun message supplémentaire"}

---
Demande envoyée depuis le formulaire Sénégal Découvertes
Guide Waly - 26 ans d'expérience`;
}

// Validation du formulaire
function validateForm() {
    const errors = [];
    
    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    
    if (!nom) {
        errors.push("Le nom est obligatoire");
        document.getElementById("nom").focus();
    }
    
    if (!email) {
        errors.push("L'email est obligatoire");
        if (errors.length === 1) document.getElementById("email").focus();
    } else if (!isValidEmail(email)) {
        errors.push("L'adresse email n'est pas valide");
        if (errors.length === 1) document.getElementById("email").focus();
    }
    
    return errors;
}

// Validation email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Afficher un message
function showMessage(text, type = 'info') {
    // Supprimer les anciens messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = text;
    
    const form = document.getElementById('contactForm');
    form.insertBefore(messageDiv, form.firstChild);
    
    // Auto-supprimer après 5 secondes
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Bouton loading state
function setButtonLoading(button, loading = true) {
    if (loading) {
        button.disabled = true;
        button.classList.add('loading');
    } else {
        button.disabled = false;
        button.classList.remove('loading');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    
    // Bouton WhatsApp
    document.getElementById("btnWhatsApp").addEventListener("click", function() {
        const errors = validateForm();
        
        if (errors.length > 0) {
            showMessage(errors.join(', '), 'error');
            return;
        }
        
        const button = this;
        setButtonLoading(button, true);
        
        try {
            const formData = getFormData();
            const message = formatMessage(formData);
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${PHONE_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
            
            // Ouvrir WhatsApp
            window.open(whatsappUrl, '_blank');
            
            showMessage('Redirection vers WhatsApp...', 'success');
            
            // Analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    event_category: 'Contact',
                    event_label: 'WhatsApp_Custom_Circuit'
                });
            }
            
        } catch (error) {
            console.error('Erreur WhatsApp:', error);
            showMessage('Erreur lors de la préparation du message WhatsApp', 'error');
        } finally {
            setTimeout(() => setButtonLoading(button, false), 2000);
        }
    });

    // Bouton Email
    document.getElementById("btnEmail").addEventListener("click", function() {
        const errors = validateForm();
        
        if (errors.length > 0) {
            showMessage(errors.join(', '), 'error');
            return;
        }
        
        const button = this;
        setButtonLoading(button, true);
        
        try {
            const formData = getFormData();
            const message = formatMessage(formData);
            const subject = `Circuit sur-mesure - ${formData.nom}`;
            
            const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
            
            // Ouvrir le client email
            window.location.href = mailtoUrl;
            
            showMessage('Ouverture de votre client email...', 'success');
            
            // Analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    event_category: 'Contact',
                    event_label: 'Email_Custom_Circuit'
                });
            }
            
        } catch (error) {
            console.error('Erreur Email:', error);
            showMessage('Erreur lors de la préparation de l\'email', 'error');
        } finally {
            setTimeout(() => setButtonLoading(button, false), 2000);
        }
    });
    
    // Sauvegarde automatique dans localStorage (optionnel)
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, textarea, select');
    
    // Charger les données sauvegardées
    inputs.forEach(input => {
        const savedValue = localStorage.getItem(`composez_${input.id || input.name}`);
        if (savedValue && input.type !== 'checkbox') {
            input.value = savedValue;
        } else if (savedValue && input.type === 'checkbox') {
            input.checked = savedValue === 'true';
        }
    });
    
    // Sauvegarder les modifications
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.type === 'checkbox') {
                localStorage.setItem(`composez_${this.id || this.name}`, this.checked);
            } else {
                localStorage.setItem(`composez_${this.id || this.name}`, this.value);
            }
        });
    });
    
    // Validation en temps réel
    document.getElementById('email').addEventListener('blur', function() {
        const email = this.value.trim();
        if (email && !isValidEmail(email)) {
            this.style.borderColor = 'rgba(227, 27, 35, 0.5)';
            showMessage('Format d\'email invalide', 'error');
        } else if (email) {
            this.style.borderColor = 'rgba(0, 133, 63, 0.5)';
        }
    });
    
    // Date minimum = aujourd'hui
    const dateInput = document.getElementById('dateArrivee');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Nettoyage localStorage au départ (optionnel)
    window.addEventListener('beforeunload', function() {
        // Optionnel: nettoyer le localStorage après envoi réussi
        // Object.keys(localStorage).forEach(key => {
        //     if (key.startsWith('composez_')) {
        //         localStorage.removeItem(key);
        //     }
        // });
    });
});

// Fonction pour nettoyer le formulaire
function clearForm() {
    document.getElementById('contactForm').reset();
    
    // Nettoyer localStorage
    Object.keys(localStorage).forEach(key => {
        if (key.startsWith('composez_')) {
            localStorage.removeItem(key);
        }
    });
    
    showMessage('Formulaire réinitialisé', 'success');
}

// Fonction d'export des données (pour debug)
function exportFormData() {
    const data = getFormData();
    const jsonData = JSON.stringify(data, null, 2);
    console.log('Données du formulaire:', jsonData);
    
    // Créer un fichier téléchargeable (optionnel)
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `circuit-demande-${data.nom.replace(/\s+/g, '-')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Analytics et tracking
function trackFormInteraction(action, element) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: 'Form_Interaction',
            event_label: element
        });
    }
    console.log(`Form interaction: ${action} - ${element}`);
}

// Suivre les interactions importantes
document.addEventListener('DOMContentLoaded', function() {
    // Track form start
    let formStarted = false;
    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('focus', function() {
            if (!formStarted) {
                trackFormInteraction('form_start', 'first_input_focus');
                formStarted = true;
            }
        });
    });
    
    // Track specific field interactions
    document.getElementById('regions')?.addEventListener('change', () => {
        trackFormInteraction('region_selected', this.value);
    });
    
    document.getElementById('budget')?.addEventListener('change', () => {
        trackFormInteraction('budget_selected', this.value);
    });
});

console.log('🇸🇳 Formulaire Sénégal Découvertes chargé - Guide Waly depuis 26 ans');