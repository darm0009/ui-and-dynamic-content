// Save the reference to text-field into a variable
const inputField = document.querySelector('input[type="text"]');

// Save the reference to new-item button into a variable
const addButton = document.querySelector('button');

// Save the reference to unordered list into a variable
const groceryList = document.querySelector('ul');

// Save the reference to paragraph for feedback
const feedbackMessage = document.querySelector('.feedback');

// Start function addItem
function addItem() {
    // Create list-item and store output in a variable
    const newItem = document.createElement('li');
    
    // Check if user entered the value in input text-field
    const inputValue = inputField.value.trim(); // .trim() prevents empty spaces from counting as an item

    // If so:
    if (inputValue !== '') {
        // Use textContent property on created list-item and assign it with the value
        newItem.textContent = inputValue;
        
        // Append list item to unordered list
        groceryList.appendChild(newItem);
        
        // Clear a feedback-message
        feedbackMessage.textContent = '';
        
        // Clear the text-field
        inputField.value = '';
        
        // Put the cursor back to text-field
        inputField.focus();
    } 
    // Otherwise:
    else {
        // Print the message nothing entered in the paragraph "feedback"
        feedbackMessage.textContent = 'Nothing entered!';
    }
} // End function addItem

// Register your function addItem for click event on button
addButton.addEventListener('click', addItem);