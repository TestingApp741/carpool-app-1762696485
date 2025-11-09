document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('authForm');
    const loginLink = document.getElementById('loginLink');
    const feedbackMessage = document.getElementById('feedbackMessage');

    const showFeedback = (message, isError = false) => {
        feedbackMessage.textContent = message;
        feedbackMessage.style.color = isError ? 'red' : 'green';
        feedbackMessage.style.display = 'block';
    };

    const validateForm = (event) => {
        event.preventDefault();
        const username = authForm.username.value.trim();
        const password = authForm.password.value.trim();

        if (!username || !password) {
            showFeedback('Please fill in all fields.', true);
            return false;
        }
        return true;
    };

    const handleFormSubmit = async (event) => {
        if (!validateForm(event)) return;

        const formData = new FormData(authForm);
        try {
            const response = await fetch('/api/auth', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                showFeedback(errorData.message || 'Authentication failed.', true);
                return;
            }

            const data = await response.json();
            showFeedback('Login successful! Redirecting...', false);
            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 2000);
        } catch (error) {
            showFeedback('An error occurred. Please try again.', true);
        }
    };

    authForm.addEventListener('submit', handleFormSubmit);
    loginLink.addEventListener('click', (event) => {
        event.preventDefault();
        authForm.reset();
        feedbackMessage.style.display = 'none';
    });
});

// CSS for styling
const style = document.createElement('style');
style.textContent = `
    body {
        font-family: 'Arial', sans-serif;
        background-color: #f9f9f9;
        color: #333;
        margin: 0;
        padding: 20px;
    }
    #authForm {
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        padding: 20px;
        max-width: 400px;
        margin: auto;
    }
    input[type="text"], input[type="password"] {
        width: 100%;
        padding: 10px;
        margin: 10px 0;
        border: 1px solid #ccc;
        border-radius: 4px;
        transition: border-color 0.3s;
    }
    input[type="text"]:focus, input[type="password"]:focus {
        border-color: #007bff;
        outline: none;
    }
    button {
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 10px;
        cursor: pointer;
        width: 100%;
        transition: background-color 0.3s;
    }
    button:hover {
        background-color: #0056b3;
    }
    #feedbackMessage {
        display: none;
        margin-top: 10px;
        font-size: 14px;
    }
`;
document.head.appendChild(style);