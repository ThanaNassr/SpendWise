import { Transaction } from "../types/transaction";

export const transactions: Transaction[] = [
    {
        id: "1",
        title: "Transaction 1",
        amount: 100,
        date:  "Yesterday",
        category: "Shopping",
        type: "income",
    },
    {
        id: "2",
        title: "Transaction 2",
        amount: 200,
        date:  "Today",
        category: "Food",
        type: "expense",
    },
    {
        id: "3",
        title: "Transaction 3",
        amount: 300,
        date:  "Yesterday",
        category: "Transport",
        type: "expense",
    }
]
