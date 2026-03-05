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
export function deposit(id, amount) {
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
export function withdraw(id, amount) {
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
export function checkBalance(id) {
    const customer = customers.find((customer) => customer.id === id);
    //customer id is unique so we can use find method to get the customer object
    console.log(customer);
}
export function showTransactions(id) {
    const customer = customers.find((customer) => customer.id === id);
    console.log(customer.transactions);
}