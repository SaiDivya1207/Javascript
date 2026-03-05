//Create a JavaScript-based system that manages customers and transactions. You are building a simplified version of Bank.
let customers = [
    {
        id: 1,
        name:"SaiDivya",
        balance: 5000,
        transactions: [],
    },
    {
        id: 2,
        name:"Akshitha",
        balance: 3000,
        transactions: [],
    },
];
//create deposit(id,amount),withdraw(id,amount),checkBalance(id),showTransactions(id)  functions
function deposit(id, amount) {
    customers= customers.map((customer) => {
        if(customer.id === id) {
            return{
                ...customer,
                balance: customer.balance + amount,
                transactions: [
                    ...customer.transactions, {
                     type: "deposit",
                     amount: amount,
                    date: new Date(),
                    },
                ],
            };
        }else{
            return customer;
        }
            });
        }
function withdraw(id, amount) {
    customers = customers.map((customer) => {
        if (customer.id === id) {
            if (customer.balance >= amount) {
                return {
                    ...customer,
                    balance: customer.balance - amount,
                    transactions: [
                        ...customer.transactions, {
                            type: "withdraw",
                            amount: amount,
                            date: new Date(),
                        },
                    ],
                };
            } else {
                console.log("Insufficient funds");
                return customer;
            }
        } else {
            return customer;
        }
    });
}
function checkBalance(id) {
    const customer = customers.find((customer) => customer.id === id);
    console.log(customer);
}
function showTransactions(id) {
    const customer = customers.find((customer) => customer.id === id);
    console.log(customer.transactions);
}
//Test the functions
//verify customer 1
deposit(1, 1000);
withdraw(1, 2000);
checkBalance(1);
showTransactions(1);

// verify customer 2
deposit(2, 500);
withdraw(2, 1000);
checkBalance(2);
showTransactions(2);
