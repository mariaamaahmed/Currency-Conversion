// converter.js

async function convertCurrency() {
    const amount = document.getElementById('amount').value;
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;
    const resultDiv = document.getElementById('result');

    if (amount === '' || fromCurrency === toCurrency) {
        resultDiv.textContent = 'يرجى إدخال مبلغ صحيح واختيار عملتين مختلفتين.';
        return;
    }

    try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
        const data = await response.json();
        const rate = data.rates[toCurrency];
        const result = amount * rate;
        resultDiv.textContent = `النتيجة: ${result.toFixed(2)} ${toCurrency}`;
    } catch (error) {
        resultDiv.textContent = 'حدث خطأ أثناء جلب بيانات التحويل.';
    }
}
