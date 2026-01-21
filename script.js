document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentBalance = 0.00;

    // DOM Elements
    const balanceDisplay = document.getElementById('balanceDisplay');
    const amountInput = document.getElementById('amountInput');
    const depositBtn = document.getElementById('depositBtn');
    const withdrawBtn = document.getElementById('withdrawBtn');
    const feedbackMessage = document.getElementById('feedbackMessage');

    // Utility Functions
   

    const updateUI = () => {
        balanceDisplay.textContent = currentBalance;
        // Clear input after successful transaction
        amountInput.value = '';
    };

    const showFeedback = (message, type) => {
        feedbackMessage.textContent = message;
        feedbackMessage.className = 'feedback-message'; // Reset classes
        feedbackMessage.classList.add(type === 'error' ? 'feedback-error' : 'feedback-success');

        // Clear message after 3 seconds
        setTimeout(() => {
            feedbackMessage.textContent = '';
            feedbackMessage.className = 'feedback-message';
        }, 3000);
    };

    const getAmount = () => {
        const val = parseFloat(amountInput.value);
        if (isNaN(val) || val <= 0) {
            return null;
        }
        return val;
    };

    // Event Handlers
    depositBtn.addEventListener('click', () => {
        const amount = getAmount();
        
        if (amount === null) {
            showFeedback('Please enter a valid positive amount.', 'error');
            return;
        }

        currentBalance += amount;
        updateUI();
        showFeedback(`Successfully deposited ${amount}`, 'success');
    });

    withdrawBtn.addEventListener('click', () => {
        const amount = getAmount();

        if (amount === null) {
            showFeedback('Please enter a valid positive amount.', 'error');
            return;
        }

        if (amount > currentBalance) {
            showFeedback('Insufficient funds for this withdrawal.', 'error');
            return;
        }

        currentBalance -= amount;
        updateUI();
        showFeedback(`Successfully withdrew ${amount}`, 'success');
    });

    // Initial Render
    updateUI();
});
