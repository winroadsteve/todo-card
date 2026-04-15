import { useState } from "react";

export default function TodoCard() {
    const [isCompleted, setIsCompleted] = useState(false);
    const [completed, setCompleted] = useState(false); 

    return (
        <article data-testid="test-todo-card" className="todo-card">
            <h3 data-testid="test-todo-title"
                className="todo-title"
                style={{ textDecoration: isCompleted ? "line-through" : "none"  }}
                > Emmy Todo Card </h3>  

     
<span data-testid="test-todo-priority">
    <strong aria-label>Priority:</strong> 🔴 High </span>


<p data-testid="test-todo-description" className="todo-description"> This is a simple todo card component.</p>


<time 
data-testid="test-todo-due-date" className="todo-due-date">
Due Date: May 2nd, 2026 </time>

<div data-testid="todo-time-remaining" className="todo-time-remaining"> 
    <strong>Time Remaining:</strong> One month, three days
</div>

<span data-testid="test-todo-status">
    {completed ? "Done" : "In Progress"}    
</span>

<div> 
    <input
    type="checkbox"
    id = "todo-completed"
    data-testid="test-todo-complete-toggle"
    checked={completed}
    onChange={() => { setCompleted(!completed) }}
    />


    <label htmlFor="todo-completed"> Mark as Completed </label>
</div>

<ul data-testid="test-todo-tags" className="todo-tags">
    <li data-testid="test-todo-tag-work">Work</li>
    <li data-testid="test-todo-tag-personal">Personal</li>
    <li data-testid="test-todo-tag-design">Design</li>
</ul>   

<div> 
    <button data-testid="test-todo-edit-button" className="todo-edit-button"> Edit </button>
</div>

<div>
<button data-testid="test-todo-delete-button" className="todo-delete-button"> Delete </button>
</div>
           </article> 
    ); 
}

