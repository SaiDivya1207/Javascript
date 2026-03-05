import { deposit, withdraw, checkBalance, showTransactions } from "./bank.js";

deposit(1, 2000);
withdraw(1, 500);
checkBalance(1);
showTransactions(1);
deposit(2, 1000);
withdraw(2, 1500);
checkBalance(2);
showTransactions(2);