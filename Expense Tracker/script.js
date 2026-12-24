const form = document.getElementById('expenseForm');
const amountInput = document.getElementById('amount');
const descriptionInput = document.getElementById('description');
const categoryInput = document.getElementById('category');
const expenseList = document.getElementById('expenseList');



form.addEventListener('submit',(event)=>{
     event.preventDefault();

     const amount = amountInput.value.trim();
     const description = descriptionInput.value.trim();
     const category = categoryInput.value;

     const expense = {
        id: Date.now().toString(),
        amount : amount,
        description : description,
        category: category
     }

     localStorage.setItem(expense.id, JSON.stringify(expense));
     displayExpenseOnScreen(expense);

     form.reset();
});

function displayExpenseOnScreen(expense){
    const li = document.createElement('li');
    li.textContent = `${expense.amount} - ${expense.category} - ${expense.description}`;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete Expense";
    deleteBtn.addEventListener('click',()=>{
       localStorage.removeItem(expense.id);
       expenseList.removeChild(li);
    });

    const editBtn = document.createElement('button');
    editBtn.textContent = "Edit Expense";
    editBtn.addEventListener('click',()=>{

        localStorage.removeItem(expense.id);
        expenseList.removeChild(li);

        amountInput.value = expense.amount;
        descriptionInput.value = expense.description;
        categoryInput.value = expense.category;


    });
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);
    expenseList.appendChild(li);
};
