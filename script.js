document.getElementById('generateBtn').addEventListener('click', function() {
    const income = parseFloat(document.getElementById('income').value);
    const expenses = parseFloat(document.getElementById('expenses').value);

    if (isNaN(income) || isNaN(expenses) || income <= 0 || expenses < 0) {
        alert("Please enter valid, positive financial values.");
        return;
    }

    const netBalance = income - expenses;

    if (netBalance < 0) {
        document.getElementById('balanceDisplay').innerText = `-$${Math.abs(netBalance)} (Warning: Deficit!)`;
        document.getElementById('balanceDisplay').style.color = '#c53030';
        document.getElementById('needsDisplay').innerText = "$0";
        document.getElementById('wantsDisplay').innerText = "$0";
        document.getElementById('savingsDisplay').innerText = "$0";
        return;
    }

    const needs = (netBalance * 0.50).toFixed(2);
    const wants = (netBalance * 0.30).toFixed(2);
    const savings = (netBalance * 0.20).toFixed(2);

    document.getElementById('needsDisplay').innerText = `$${needs}`;
    document.getElementById('wantsDisplay').innerText = `$${wants}`;
    document.getElementById('savingsDisplay').innerText = `$${savings}`;
    
    document.getElementById('balanceDisplay').innerText = `$${netBalance.toFixed(2)}`;
    document.getElementById('balanceDisplay').style.color = '#2f855a';
});