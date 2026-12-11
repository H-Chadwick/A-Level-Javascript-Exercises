// TODO: Write the function to generate the sequence
function generateSequence() {
    // Get input values
    const start = parseInt(document.getElementById('start').value);
    const end = parseInt(document.getElementById('end').value);
    const step = parseInt(document.getElementById('step').value);
    
    // Get output element
    const output = document.getElementById('sequenceOutput');
    
    // TODO: Validate inputs
    // Check if values are valid numbers
    let isValid = true;     
    if (isNaN(start) || isNaN(end) || isNaN(step)) {
        output.innerHTML = "Check numbers are valid"
        isValid = false;
    }

    // Check if step is positive
    if (step <= 0) {
        output.innerHTML = "Step must be a positive number"
        isValid = false;
    }

    // Check if end is greater than start
    if (end <= start) {
        output.innerHTML = "End must be greater than start"
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // TODO: Create array to store sequence
    let sequence = [];
    
    // TODO: Use for loop with step to generate sequence
    // Remember to use the step in the for loop increment
    for (i = start; i <= end; i += step) {
        output.innerHTML = "Secquence is valid"
    }
    // TODO: Create array to store sequence
    let sequence = [];
    
    // TODO: Use for loop with step to generate sequence
    // Remember to use the step in the for loop increment
    for (i = start; i <= end; i += step) {
        sequence.push(i + "=>");
    }

    output.innerHTML = sequence;
    
    // TODO: Display the sequence
    // Join the numbers with arrows between them
    
}

// Initialize the page
window.onload = function() {
    //generateSequence();
};
