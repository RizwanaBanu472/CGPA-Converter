function convert() {
    let cgpa = parseFloat(document.getElementById('cgpa').value);
    let result = document.getElementById('result');

    if(isNaN(cgpa) || cgpa<0 || cgpa>10) {
        result.innerHTML="Please enter a valid CGPA(0-10)";
        result.style.color="red";
        return;
    }
    let percentage = (cgpa*9.5).toFixed(2);
    result.style.color="green";
    result.innerHTML=`Your Percentage is: ${percentage}%`;
}
