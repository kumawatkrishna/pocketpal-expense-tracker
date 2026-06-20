function calculateGST(){

    let amount =
    parseFloat(document.getElementById("amount").value);

    let gst =
    parseFloat(document.getElementById("gst").value);

    let gstAmount =
    amount * gst / 100;

    let total =
    amount + gstAmount;

    document.getElementById("gstAmount").innerHTML =
    "GST Amount: ₹" + gstAmount.toFixed(2);

    document.getElementById("totalAmount").innerHTML =
    "Total Amount: ₹" + total.toFixed(2);
}