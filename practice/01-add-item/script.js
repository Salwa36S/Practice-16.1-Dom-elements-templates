// Task 1: addItem (Easy)
// Add one fruit to the list with JavaScript.
//
// - Create an li element.
// - Set its text to "Mango" and append it to #list.
//
// Expected result:
// The list shows Apple, Banana, Mango.

// your code
const list = document.querySelector('#list')
const item = document.createElement('li')
item.textContent ='Mango'
item.classList.add('mango')
list.append(item)
