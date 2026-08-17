document.addEventListener("DOMContentLoaded", function () {

    updateBalance();

    updatePoints();

    renderTransactions();

    checkLogin();

});


function checkLogin() {

    const loggedIn =
        localStorage.getItem("payflowLoggedIn");

    const authScreen =
        document.getElementById("authScreen");


    if (loggedIn === "true") {

        authScreen.style.display = "none";

    } else {

        authScreen.style.display = "flex";

    }

}


function showSignup() {

    document
        .getElementById("loginBox")
        .classList.add("hidden");

    document
        .getElementById("signupBox")
        .classList.remove("hidden");

}


function showLogin() {

    document
        .getElementById("signupBox")
        .classList.add("hidden");

    document
        .getElementById("loginBox")
        .classList.remove("hidden");

}

function signup(event) {

    event.preventDefault();


    const name =
        document
            .getElementById("signupName")
            .value
            .trim();

    const email =
        document
            .getElementById("signupEmail")
            .value
            .trim()
            .toLowerCase();

    const password =
        document
            .getElementById("signupPassword")
            .value;

    const confirmPassword =
        document
            .getElementById("confirmPassword")
            .value;


    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;

    }




    localStorage.setItem(
        "payflowUser",
        JSON.stringify({
            name: name,
            email: email,
            password: password
        })
    );


    localStorage.setItem(
        "payflowLoggedIn",
        "true"
    );



    const profileName =
        document.querySelector(".profile h2");

    if (profileName) {
        profileName.textContent = name;
    }


    document
        .getElementById("authScreen")
        .style.display = "none";


    showToast(
        "Account created successfully!"
    );

}

function login(event) {

    event.preventDefault();


    const email =
        document
            .getElementById("loginEmail")
            .value
            .trim()
            .toLowerCase();

    const password =
        document
            .getElementById("loginPassword")
            .value;


    const savedUser =
        JSON.parse(
            localStorage.getItem("payflowUser")
        );


    if (!savedUser) {

        alert(
            "No demo account found. Please sign up first."
        );

        return;

    }


    if (
        email !== savedUser.email ||
        password !== savedUser.password
    ) {

        alert(
            "Incorrect email or password."
        );

        return;

    }


    localStorage.setItem(
        "payflowLoggedIn",
        "true"
    );


    document
        .getElementById("authScreen")
        .style.display = "none";


    showToast(
        "Welcome back, " + savedUser.name
    );

}


function togglePassword(inputID, button) {

    const input =
        document.getElementById(inputID);

    const icon =
        button.querySelector("i");


    if (input.type === "password") {

        input.type = "text";

        icon.className =
            "fa-regular fa-eye-slash";

    } else {

        input.type = "password";

        icon.className =
            "fa-regular fa-eye";

    }

}


function logout() {

    localStorage.removeItem(
        "payflowLoggedIn"
    );

    location.reload();

}


let balance =
    Number(localStorage.getItem("payflowBalance")) || 125450;

let points =
    Number(localStorage.getItem("payflowPoints")) || 2450;

let transactions =
    JSON.parse(
        localStorage.getItem("payflowTransactions")
    ) || [

        {
            type: "Received",
            description: "Demo wallet funding",
            amount: 50000,
            icon: "fa-arrow-down"
        },

        {
            type: "Transfer",
            description: "Demo transfer",
            amount: -12000,
            icon: "fa-paper-plane"
        },

        {
            type: "Airtime",
            description: "08012345678",
            amount: -2500,
            icon: "fa-mobile-screen-button"
        }

    ];



document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateBalance();

        updatePoints();

        renderTransactions();

    }
);


function navigate(page, element) {

    document
        .querySelectorAll(".page")
        .forEach(function (item) {

            item.classList.remove("active");

        });


    document
        .getElementById(page)
        .classList.add("active");


    document
        .querySelectorAll(".nav-item")
        .forEach(function (item) {

            item.classList.remove("active");

        });


    element.classList.add("active");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function formatMoney(amount) {

    return "₦" +
        Number(amount).toLocaleString(
            "en-NG",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

}


function updateBalance() {

    document.getElementById("balance")
        .textContent = formatMoney(balance);

}


function toggleBalance() {

    const balanceElement =
        document.getElementById("balance");

    const icon =
        document.getElementById("eyeIcon");


    if (
        balanceElement.dataset.hidden === "true"
    ) {

        updateBalance();

        balanceElement.dataset.hidden = "false";

        icon.className =
            "fa-regular fa-eye";

    } else {

        balanceElement.textContent =
            "₦ ••••••";

        balanceElement.dataset.hidden =
            "true";

        icon.className =
            "fa-regular fa-eye-slash";

    }

}


function copyWalletID() {

    navigator.clipboard
        .writeText("FP203948")
        .then(function () {

            showToast("Wallet ID copied");

        })
        .catch(function () {

            showToast("Wallet ID: FP203948");

        });

}


function openModal(id) {

    document
        .getElementById(id)
        .classList.add("show");

}


function closeModal(id) {

    document
        .getElementById(id)
        .classList.remove("show");

}

function transferMoney() {

    const recipient =
        document
            .getElementById("recipient")
            .value
            .trim();

    const account =
        document
            .getElementById("account")
            .value
            .trim();

    const amount =
        Number(
            document
                .getElementById("transferAmount")
                .value
        );


    if (!recipient || !account || !amount) {

        showToast("Complete all fields");

        return;

    }


    if (account.length !== 10) {

        showToast("Account number must be 10 digits");

        return;

    }


    if (amount <= 0) {

        showToast("Enter a valid amount");

        return;

    }


    if (amount > balance) {

        showToast("Insufficient demo balance");

        return;

    }


    balance -= amount;


    transactions.unshift({

        type: "Transfer",

        description: recipient,

        amount: -amount,

        icon: "fa-paper-plane"

    });


    saveData();

    updateBalance();

    renderTransactions();

    closeModal("transferModal");


    document.getElementById("recipient").value = "";

    document.getElementById("account").value = "";

    document.getElementById("transferAmount").value = "";


    showToast(
        "Transfer successful — DEMO ONLY"
    );

}

function buyAirtime() {

    const phone =
        document
            .getElementById("airtimePhone")
            .value
            .trim();

    const amount =
        Number(
            document
                .getElementById("airtimeAmount")
                .value
        );


    if (!phone || !amount) {

        showToast("Complete all fields");

        return;

    }


    if (amount > balance) {

        showToast("Insufficient demo balance");

        return;

    }


    balance -= amount;


    transactions.unshift({

        type: "Airtime",

        description: phone,

        amount: -amount,

        icon: "fa-mobile-screen-button"

    });


    saveData();

    updateBalance();

    renderTransactions();

    closeModal("airtimeModal");


    document.getElementById("airtimePhone").value = "";

    document.getElementById("airtimeAmount").value = "";


    showToast(
        "Airtime purchased — DEMO ONLY"
    );

}


function buyData() {

    const phone =
        document
            .getElementById("dataPhone")
            .value
            .trim();

    const amount =
        Number(
            document
                .getElementById("dataPlan")
                .value
        );


    if (!phone) {

        showToast("Enter a phone number");

        return;

    }


    if (amount > balance) {

        showToast("Insufficient demo balance");

        return;

    }


    balance -= amount;


    transactions.unshift({

        type: "Data",

        description: phone,

        amount: -amount,

        icon: "fa-wifi"

    });


    saveData();

    updateBalance();

    renderTransactions();

    closeModal("dataModal");


    document.getElementById("dataPhone").value = "";


    showToast(
        "Data purchased — DEMO ONLY"
    );

}


function payBill() {

    const type =
        document
            .getElementById("billType")
            .value;

    const customer =
        document
            .getElementById("customerID")
            .value
            .trim();

    const amount =
        Number(
            document
                .getElementById("billAmount")
                .value
        );


    if (!customer || !amount) {

        showToast("Complete all fields");

        return;

    }


    if (amount > balance) {

        showToast("Insufficient demo balance");

        return;

    }


    balance -= amount;


    transactions.unshift({

        type: "Bill",

        description: type,

        amount: -amount,

        icon: "fa-file-invoice-dollar"

    });


    saveData();

    updateBalance();

    renderTransactions();

    closeModal("billsModal");


    document.getElementById("customerID").value = "";

    document.getElementById("billAmount").value = "";


    showToast(
        "Bill paid — DEMO ONLY"
    );

}


function renderTransactions() {

    const container =
        document.getElementById("transactions");


    container.innerHTML = "";


    transactions
        .slice(0, 5)
        .forEach(function (transaction) {

            const row =
                document.createElement("div");


            row.className =
                "transaction";


            const amount =
                transaction.amount >= 0
                    ? "+" + formatMoney(
                        transaction.amount
                    )
                    : "-" + formatMoney(
                        Math.abs(
                            transaction.amount
                        )
                    );


            row.innerHTML = `

                <div class="transaction-left">

                    <div class="transaction-icon">

                        <i class="fa-solid ${
                            transaction.icon
                        }"></i>

                    </div>

                    <div>

                        <strong>
                            ${transaction.type}
                        </strong>

                        <small>
                            ${transaction.description}
                        </small>

                    </div>

                </div>

                <div class="transaction-amount">

                    ${amount}

                </div>

            `;


            container.appendChild(row);

        });

}


function viewTransactions() {

    showToast(
        `${transactions.length} demo transactions`
    );

}

function updatePoints() {

    document
        .getElementById("points")
        .textContent =
        points.toLocaleString();

}


function claimReward() {

    const button =
        document.getElementById("claimButton");


    if (button.disabled) {

        showToast("Reward already claimed");

        return;

    }


    points += 100;


    button.disabled = true;

    button.textContent = "Claimed";


    saveData();

    updatePoints();


    showToast("+100 reward points!");

}

function createCard() {

    showToast(
        "Virtual card created in demo mode"
    );

}


/* ---------- NOTIFICATIONS ---------- */

function notifications() {

    showToast(
        "You have no new notifications"
    );

}


let toastTimer;


function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent = message;

    toast.style.display = "block";


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(function () {

            toast.style.display = "none";

        }, 2500);

}


function saveData() {

    localStorage.setItem(
        "payflowBalance",
        balance
    );


    localStorage.setItem(
        "payflowPoints",
        points
    );


    localStorage.setItem(
        "payflowTransactions",
        JSON.stringify(transactions)
    );

}


function resetDemo() {

    const confirmed =
        confirm(
            "Reset the entire demo?"
        );


    if (!confirmed) {
        return;
    }


    localStorage.removeItem(
        "payflowBalance"
    );

    localStorage.removeItem(
        "payflowPoints"
    );

    localStorage.removeItem(
        "payflowTransactions"
    );


    location.reload();

}