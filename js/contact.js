document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const messageDiv = document.getElementById('messageDiv');

    const inputs = document.querySelectorAll('#contactForm input, #contactForm textarea, #contactForm select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        removeError(field);

        if (field.hasAttribute('required') && value === '') {
            isValid = false;
            errorMessage = 'Ce champ est obligatoire';
        } else if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Veuillez entrer une adresse email valide';
            }
        } else if (field.type === 'tel' && value !== '') {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Veuillez entrer un numéro de téléphone valide';
            }
        } else if (field.id === 'message' && value.length < 10) {
            isValid = false;
            errorMessage = 'Le message doit contenir au moins 10 caractères';
        }

        if (!isValid) {
            showError(field, errorMessage);
        } else {
            showSuccess(field);
        }

        return isValid;
    }

    function showError(field, message) {
        field.classList.add('error');
        field.classList.remove('success');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.id = field.id + '-error';
        
        field.parentNode.appendChild(errorDiv);
    }

    function showSuccess(field) {
        field.classList.add('success');
        field.classList.remove('error');
    }

    function removeError(field) {
        field.classList.remove('error', 'success');
        const errorDiv = field.parentNode.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    function validateForm() {
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        return isFormValid;
    }

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateForm()) {
            showMessage('Veuillez corriger les erreurs dans le formulaire.', 'error');
            return;
        }

        const formData = {
            nom: document.getElementById('nom').value.trim(),
            email: document.getElementById('email').value.trim(),
            telephone: document.getElementById('telephone').value.trim(),
            sujet: document.getElementById('sujet').value,
            message: document.getElementById('message').value.trim()
        };

        showMessage('Envoi du message en cours...', 'loading');

        setTimeout(function() {
            showMessage('Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
            
            displayMessageSummary(formData);

            contactForm.reset();
            
            inputs.forEach(input => {
                input.classList.remove('success', 'error');
            });

            document.querySelectorAll('.error-message').forEach(error => {
                error.remove();
            });
        }, 1500);
    });

    function showMessage(text, type) {
        const existingMessage = messageDiv.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageElement = document.createElement('div');
        messageElement.className = `form-message ${type}`;
        
        let icon = '';
        if (type === 'success') {
            icon = '<i class="fas fa-check-circle"></i> ';
        } else if (type === 'error') {
            icon = '<i class="fas fa-exclamation-circle"></i> ';
        } else if (type === 'loading') {
            icon = '<i class="fas fa-spinner fa-spin"></i> ';
        }

        messageElement.innerHTML = icon + text;
        messageDiv.appendChild(messageElement);

        messageElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        if (type !== 'loading') {
            setTimeout(function() {
                messageElement.style.opacity = '0';
                messageElement.style.transition = 'opacity 0.5s';
                setTimeout(function() {
                    messageElement.remove();
                }, 500);
            }, 5000);
        }
    }

    function displayMessageSummary(data) {
        const summaryDiv = document.createElement('div');
        summaryDiv.className = 'message-summary';
        summaryDiv.innerHTML = `
            <h3><i class="fas fa-info-circle"></i> Résumé de votre message</h3>
            <div class="summary-content">
                <p><strong>Nom :</strong> ${data.nom}</p>
                <p><strong>Email :</strong> ${data.email}</p>
                ${data.telephone ? `<p><strong>Téléphone :</strong> ${data.telephone}</p>` : ''}
                <p><strong>Sujet :</strong> ${getSubjectLabel(data.sujet)}</p>
                <p><strong>Message :</strong></p>
                <div class="message-preview">${escapeHtml(data.message)}</div>
            </div>
        `;
        
        messageDiv.appendChild(summaryDiv);

        setTimeout(function() {
            summaryDiv.style.opacity = '0';
            summaryDiv.style.transition = 'opacity 0.5s';
            setTimeout(function() {
                summaryDiv.remove();
            }, 500);
        }, 10000);
    }

    function getSubjectLabel(value) {
        const subjects = {
            'question': 'Question générale',
            'projet': 'Proposition de projet',
            'collaboration': 'Collaboration',
            'autre': 'Autre'
        };
        return subjects[value] || value;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});
