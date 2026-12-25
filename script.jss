function calculatePower() {
    let voltage = Number(document.getElementById("voltage").value);
    let current = Number(document.getElementById("current").value);
    let pf = Number(document.getElementById("pf").value);

    if (voltage <= 0 || current <= 0 || pf < 0 || pf > 1) {
        document.getElementById("result").innerHTML =
            "Please enter valid values.";
        return;
    }

    let power = voltage * current * pf;

    document.getElementById("result").innerHTML =
        "Power = " + power.toFixed(2) + " Watts";
}
