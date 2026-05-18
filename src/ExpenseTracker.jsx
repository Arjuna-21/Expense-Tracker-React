import React, { useEffect, useState } from 'react'
import "./index.css"

const ExpenseTracker = () => {
    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState("Food")
    const [filterCategory, setFilterCategory] = useState("All")
    const [expense, setExpense] = useState(() => {
        const savedExpenses = localStorage.getItem("expense")
        return savedExpenses ? JSON.parse(savedExpenses) : []
    })
    useEffect(() => {
        localStorage.setItem("expense", JSON.stringify(expense))
    }, [expense])
    function addExpense() {
        const newExpense = {
            id: Date.now(),
            title: title,
            amount: amount,
            category : category
        }
        setExpense([...expense, newExpense])
        setTitle("")
        setAmount("")
    }
    function deleteExpenses(id) {
        const updateExpenses = expense.filter((expenses) => 
        expenses.id !== id
    )
    setExpense(updateExpenses)
    }
    const totalAmount = expense.reduce((total, expenses) => 
        total + Number (expenses.amount), 0
    )
    const filterExpenses = filterCategory === "All" ? expense : expense.filter((expenses) => 
        expenses.category === filterCategory
    )
    return (
        <div className="container">
            <div className="card">
                <h1 className="title">Expense Tracker</h1>
                <input type="text" placeholder='Enter Expense' value={title} onChange={(e) => setTitle(e.target.value)} className='input-box' />
                <input type="number" placeholder='Enter Amount' value={amount} onChange={(e) => setAmount(e.target.value)} className='input-box' />
                <label htmlFor="" className="select-label">Category</label>
                <select value={category} className='select-box' onChange={(e) => setCategory(e.target.value)}>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                </select>

                <button onClick={addExpense} className='add-btn'>Add Expense</button>

                <hr />

                <label htmlFor="" className='select-label'>Filter Expenses</label>

                <select value={filterCategory} className='select-box' onChange={(e) => setFilterCategory(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                </select>
            </div>
            <div className="table-container">
            <h1 className='total-expense'>Total Expenses : {totalAmount}</h1>


                <table className="expense-table">
                    <thead>
                        <tr>

                            <th>Item</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Delete</th>
                        
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filterExpenses.map((expenses) => (
                                <tr key={expenses.id} className='expense-row'>
                                    <td className="">{expenses.title}</td>
                                    <td className='amount-text'> ₹{expenses.amount}</td>
                                    <td><span className='category-badge'>{expenses.category}</span></td>
                                    <td><button className='delete-btn' onClick={() => deleteExpenses(expenses.id)}>Delete</button></td>
                                </tr>
                            ))
                        }
                    </tbody>           
                </table>
        </div>
        </div >
    )
}

export default ExpenseTracker