export function createTodos(){
    const todos = []
    for (let i = 0; i < 100; i++) {
        todos.push({
        id:i+1,
        text: `Todo ${i + 1}`,
        completed: Math.random() < 0.5
        })
    }
    return todos;
}

export function filterTodos(todos,tab) {
    return todos.filter(todo => {
        if(tab === 'all'){
            return true
        }else if(tab === 'active'){
            return !todo.completed;
        }else if(tab === 'completed'){
            return todo.completed;
        }
})
}

 function isMagical(n) {
  return (n + 1) % 1_000_000 === 0;

} 
export const nums =(length) => new Array(length).fill(0).map((_, i) => {
  return {
    index: i,
    isMagical: isMagical(i)
  }
})

