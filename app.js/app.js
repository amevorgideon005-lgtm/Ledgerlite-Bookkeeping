// Data Storage
let transactions = [];
let totalBalance = 0;

// DOM References
const balanceDisplay = document.getElementById("balance-display");

const ledgerForm = document.getElementById("ledger-form");
const txDesc = document.getElementById("tx-desc");
const txAmount = document.getElementById("tx-amount");
const txType = document.getElementById("tx-type");

const ledgerList = document.getElementById("ledger-list");

// Event Listener
ledgerForm.addEventListener("submit", recordTransaction);

// Add Transaction
function recordTransaction(event) {

    event.preventDefault();

    let description = txDesc.value.trim();
    let amountValue = Number(txAmount.value);
    let typeValue = txType.value;

    if (!description || isNaN(amountValue) || amountValue <= 0) {

        alert("❌ 1000");

        return;
    }

    let finalAmount =
        typeValue === "expense"
            ? -amountValue
            : amountValue;

    transactions.push({
        id: Date.now(),
        description,
        amount: finalAmount
    });

    updateLedgerInterface();

    ledgerForm.reset();
}

// Refresh UI
function updateLedgerInterface() {

    ledgerList.innerHTML = "";

    totalBalance = 0;

    transactions.forEach(transaction => {

        totalBalance += transaction.amount;

        const li = document.createElement("li");

        li.className =
            "flex justify-between items-center bg-slate-700/50 border border-slate-600/40 rounded-lg p-3 text-sm";

        const color =
            transaction.amount >= 0
                ? "text-emerald-400"
                : "text-rose-400";

        const sign =
            transaction.amount >= 0
                ? "+"
                : "";

        li.innerHTML = `
            <span class="font-medium text-slate-200">
                ${transaction.description}
            </span>

            <span class="font-bold font-mono ${color}">
                ${sign}$${Math.abs(transaction.amount).toFixed(2)}
            </span>
        `;

        ledgerList.appendChild(li);

    });

    balanceDisplay.textContent = `$${totalBalance.toFixed(2)}`;

    balanceDisplay.className =
        totalBalance >= 0
            ? "text-4xl font-extrabold text-emerald-400 mt-1"
            : "text-4xl font-extrabold text-rose-400 mt-1";
}