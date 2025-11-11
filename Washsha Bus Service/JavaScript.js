        // Set up payment method listeners when page loads
        document.addEventListener('DOMContentLoaded', function() {
            const paymentOptions = document.querySelectorAll('input[name="payment"]');
            const voucherField = document.getElementById('voucherField');
            
            // Add event listeners to payment options
            paymentOptions.forEach(option => {
                option.addEventListener('change', function() {
                    if (this.value === 'voucher') {
                        voucherField.style.display = 'block';
                    } else {
                        voucherField.style.display = 'none';
                    }
                });
            });
        });


function bookTicket(event){

    event.preventDefault();

    const route = document.getElementById("selectRoute").value;
    const travelDate = document.getElementById("date").value;
    const numberOfPassengers = document.getElementById("passengers").value;
    const passengerName = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phoneNumber = document.getElementById("phone").value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;

    // Validations
    if (!route){
        alert("Please select route");
        return;
    }

    if (!travelDate){
        alert("Please enter the date on which you wish to travel");
        return;
    }

    if (numberOfPassengers < 1 || numberOfPassengers > 10){
        alert("Please enter a valid number of passengers (1-10)");
        return;
    }

    if (!passengerName){
        alert("Please enter your name");
        return;
    }

    if (!email || !email.includes("@") || !email.includes(".")){
        alert("Please enter a valid email address");
        return;
    }

    if (!phoneNumber){
        alert("Please enter your phone number");
        return;
    }

    // Validate voucher if selected
    if (paymentMethod === "voucher"){
        const voucherCode = document.getElementById("voucherCode").value;
        if (!voucherCode){
            alert("Please enter voucher code");
            return;
        }
    }
    alert("Thank you for your booking! A confirmation will be sent to your email.");

    // Reset the form after successful booking
    document.getElementById("ticketForm").reset();
    document.getElementById("voucherField").style.display = "none";
}