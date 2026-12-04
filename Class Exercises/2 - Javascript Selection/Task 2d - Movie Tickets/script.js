// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the button element
    const calculateButton = document.getElementById('calculateButton');
    
    // Add click event listener to the button
    calculateButton.addEventListener('click', calculateTotal);
});

// Function to calculate the total ticket cost
function calculateTotal() {
    // TODO: Get values from all input fields
    let adultTickets = parseInt(document.getElementById('adultTickets').value);
    let childTickets = parseInt(document.getElementById('childTickets').value);
    let seniorTickets = parseInt(document.getElementById('seniorTickets').value);
    let dayOfWeek = document.getElementById('dayOfWeek').value;
    let showingTime = document.getElementById('showingTime');
    let discountDay;
    let discountTime;
    let subtotal;
    let familyTicket;
    let groupBooking;
    let finalTotal;
    // TODO: Calculate base costs
    // Adult: £12.00
    // Child: £8.00
    // Senior: £7.50
    const baseAdult = 12
    const baseChild = 8
    const baseSenior = 7.5
    // TODO: Apply day of week adjustments
    // Friday-Sunday: +£2.50 per ticket
    if (dayOfWeek === 'Friday' || 'Saturday' || 'Sunday') {
        discountDay = 2.5
    }
    else {
        discountDay = 0
    }
    // TODO: Apply time adjustments
    // Before 5 PM: -£1.50 per ticket
    if (showingTime < 17) {
        discountTime = -1.5
    }
    else {
        discountTime = 0
    }
    // TODO: Calculate subtotal
    subtotal = adultTickets * baseAdult + childTickets * baseChild + seniorTickets * baseSenior + discountDay + discountTime;
    // TODO: Check for and apply special discounts
    // Family ticket (2 adults + 2 children): 10% off
    // Group booking (6 or more tickets): 15% off
    if(adultTickets === '2' && childTickets === '2') {
        familyTicket = 0.9
    }
    else{
        familyTicket = 1
    }

    if(adultTickets + childTickets + seniorTickets >= 6) {
        groupBooking = 0.85
    }
    else{
        groupBooking = 1
    }

    finalTotal = subtotal * familyTicket * groupBooking;
    // TODO: Display price breakdown, subtotal, any discounts, and final total
    document.getElementById('subtotal').textContent = `Subtotal: ${subtotal}`;
    document.getElementById('discount').textContent = `Added tax for day: ${discountDay}`;
    document.getElementById('discount').textContent = `Discount Time: ${discountTime}`;
    document.getElementById('discount').textContent = `Discount for family ticket: ${familyTicket}`;
    document.getElementById('discount').textContent = `Group discount ${groupBooking}`;
    document.getElementById('finalTotal').textContent = `Final Total: ${finalTotal}`;
}
