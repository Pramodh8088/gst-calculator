function calculateGST(){

    let amount = parseFloat(document.getElementById("amount").value);
    let gst = parseFloat(document.getElementById("gst").value);

    if(isNaN(amount) || amount<=0){
        document.getElementById("result").innerHTML =
        "Please enter a valid amount";
        return;
    }

    let gstAmount = amount * gst / 100;
    let totalAmount = amount + gstAmount;

    document.getElementById("result").innerHTML=`
    <h2>Results</h2>
    <br>
    <h3>💰 GST Amount : ₹${gstAmount.toFixed(2)}</h3>
    <br>
    <h3>🧾 Total Amount : ₹${totalAmount.toFixed(2)}</h3>
`;
}

function resetFields(){
    document.getElementById("amount").value="";
    document.getElementById("gst").value="5";
    document.getElementById("result").innerHTML="";
}