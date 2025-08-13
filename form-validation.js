/*
 * form-validation.js
 * Client-side input validation with French phone format support
 */

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    // Validation patterns
    const validations = {
        firstName: /^[A-Za-z\s]{2,30}$/,
        lastName: /^[A-Za-z\s]{2,30}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^(\+33|0033|0)[1-9](\d{8})$/,
        message: /^[\s\S]{10,500}$/
    };
    
    // Error messages
    const errorMessages = {
        firstName: 'First name must contain only letters (2-30 characters)',
        lastName: 'Last name must contain only letters (2-30 characters)',
        dateOfBirth: 'You must be at least 16 years old',
        email: 'Please enter a valid email address',
        phone: 'Please enter a valid French phone number (e.g., +33123456789)',
        profilePicture: 'Please upload a profile picture (max 5MB)',
        message: 'Message must be between 10 and 500 characters',
        contactMethod: 'Please select a preferred contact method',
        skills: 'Please select at least one skill'
    };

    // Input field validator
    function validateField(field) {
        const fieldName = field.name;
        const errorElement = document.getElementById(`${fieldName}Error`) || 
                           field.parentElement.querySelector('.error-message');
        let isValid = true;
        
        if (errorElement) {
            errorElement.textContent = '';
        }

        if (field.required && !field.value.trim()) {
            if (errorElement) {
                errorElement.textContent = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
            }
            isValid = false;
        }
        else if (field.value.trim()) {
            switch (fieldName) {
                case 'firstName':
                case 'lastName':
                    isValid = validations[fieldName].test(field.value.trim());
                    if (!isValid && errorElement) {
                        errorElement.textContent = errorMessages[fieldName];
                    }
                    break;

                case 'dateOfBirth':
                    const birthDate = new Date(field.value);
                    const today = new Date();
                    const age = today.getFullYear() - birthDate.getFullYear();
                    const monthDiff = today.getMonth() - birthDate.getMonth();
                    
                    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                        age--;
                    }
                    
                    isValid = age >= 16;
                    if (!isValid && errorElement) {
                        errorElement.textContent = errorMessages.dateOfBirth;
                    }
                    break;

                case 'email':
                    isValid = validations.email.test(field.value.trim());
                    if (!isValid && errorElement) {
                        errorElement.textContent = errorMessages.email;
                    }
                    break;

                case 'phone':
                    const phoneNumber = field.value.trim().replace(/\s+/g, '');
                    isValid = validations.phone.test(phoneNumber);
                    if (!isValid && errorElement) {
                        errorElement.textContent = errorMessages.phone;
                    }
                    break;

                case 'message':
                    isValid = validations.message.test(field.value.trim());
                    if (!isValid && errorElement) {
                        errorElement.textContent = errorMessages.message;
                    }
                    break;
            }
        }

        field.classList.toggle('invalid', !isValid);
        field.classList.toggle('valid', isValid);
        
        return isValid;
    }

    // Media upload validator
    function validateProfilePicture() {
        const input = document.getElementById('profilePicture');
        const errorElement = document.getElementById('profilePictureError') || 
                           input.parentElement.querySelector('.error-message');
        
        if (!input.files || !input.files[0]) {
            if (errorElement) {
                errorElement.textContent = errorMessages.profilePicture;
            }
            return false;
        }

        const file = input.files[0];
        const maxSize = 5 * 1024 * 1024;

        if (file.size > maxSize) {
            if (errorElement) {
                errorElement.textContent = 'File size must be less than 5MB';
            }
            return false;
        }

        if (!file.type.startsWith('image/')) {
            if (errorElement) {
                errorElement.textContent = 'Please upload an image file';
            }
            return false;
        }

        return true;
    }

    // Skills validation
    function validateSkills() {
        const skills = document.querySelectorAll('input[name="skills"]:checked');
        const errorElement = document.querySelector('.checkbox-group .error-message');
        
        if (skills.length === 0) {
            if (!errorElement) {
                const error = document.createElement('span');
                error.className = 'error-message';
                error.textContent = errorMessages.skills;
                document.querySelector('.checkbox-group').appendChild(error);
            } else {
                errorElement.textContent = errorMessages.skills;
            }
            return false;
        }
        
        if (errorElement) {
            errorElement.textContent = '';
        }
        return true;
    }

    // Image preview handler
    const profilePicture = document.getElementById('profilePicture');
    if (profilePicture) {
        profilePicture.addEventListener('change', function(e) {
            const file = e.target.files[0];
            const preview = document.getElementById('imagePreview');
            
            if (file && validateProfilePicture()) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.style.backgroundImage = `url(${e.target.result})`;
                }
                reader.readAsDataURL(file);
            } else {
                preview.style.backgroundImage = '';
            }
        });
    }

    // Real-time validation
    form.querySelectorAll('input, textarea').forEach(input => {
        if (input.type !== 'file' && input.type !== 'checkbox' && input.type !== 'radio') {
            input.addEventListener('input', () => validateField(input));
            input.addEventListener('blur', () => validateField(input));
        }
    });

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let isFormValid = true;

        // Validate all fields
        form.querySelectorAll('input, textarea').forEach(input => {
            if (input.type !== 'file' && input.type !== 'checkbox' && input.type !== 'radio') {
                if (!validateField(input)) {
                    isFormValid = false;
                }
            }
        });

        // Validate profile picture
        if (!validateProfilePicture()) {
            isFormValid = false;
        }

        // Validate skills
        if (!validateSkills()) {
            isFormValid = false;
        }

        // Validate contact method
        const contactMethod = form.querySelector('input[name="contactMethod"]:checked');
        if (!contactMethod) {
            const radioGroup = form.querySelector('.radio-group');
            let errorElement = radioGroup.querySelector('.error-message');
            if (!errorElement) {
                errorElement = document.createElement('span');
                errorElement.className = 'error-message';
                radioGroup.appendChild(errorElement);
            }
            errorElement.textContent = errorMessages.contactMethod;
            isFormValid = false;
        }

        // If form is valid
        if (isFormValid) {
            alert('Form submitted successfully!');
            form.reset();
            
            // Reset validation classes
            form.querySelectorAll('input, textarea').forEach(input => {
                input.classList.remove('valid', 'invalid');
            });
            
            // Clear error messages
            document.querySelectorAll('.error-message').forEach(error => {
                error.textContent = '';
            });

            // Clear image preview
            const imagePreview = document.getElementById('imagePreview');
            if (imagePreview) {
                imagePreview.style.backgroundImage = '';
            }
        }
    });
});