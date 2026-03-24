const textInput = document.getElementById('tasks');

textInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        addNewTask();
    }
});

function addNewTask() {
    const jobs = document.querySelector('.work4');
    const jobValue = textInput.value;

    if (jobValue.trim() === '') return; // Avoid adding empty tasks

    const newDiv = document.createElement('div');
    newDiv.draggable = true;
    newDiv.textContent = jobValue;
    newDiv.classList.add('newtask');

    // Attach drag event listeners
    addDragEvents(newDiv);

    jobs.appendChild(newDiv);

    // Attach the double click to remove behavior
    addRemoveOnDblClick(newDiv);

    // Clear the input field
    textInput.value = '';
}
// adding important tasks for mobile layout
const mobileFirst = document.querySelector('.task-1');
const mobileFirstForm = document.querySelector('.mobile-task-form-1');

mobileFirstForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addImportantMobileTask();
});

function addImportantMobileTask() {
    const jobs = document.querySelector('.work1');
    const jobValue = mobileFirst.value;
    

    if (jobValue.trim() === '') return; // Avoid adding empty tasks

    const newDiv = document.createElement('div');
    newDiv.draggable = true;
    newDiv.textContent = jobValue;
    newDiv.classList.add('newtask');

    // Attach drag event listeners
    addDragEvents(newDiv);

    jobs.appendChild(newDiv);

    // Attach the double click to remove behavior
    addRemoveOnClick(newDiv);

    // Clear the input field
    mobileFirst.value = '';
}
//adding mobile needs to be done tasks
const mobileSecond = document.querySelector('.task-2');
const mobileSecondForm = document.querySelector('.mobile-task-form-2');

mobileSecondForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addNeededMobileTask();
});

function addNeededMobileTask() {
    const jobs = document.querySelector('.work2');
    const jobValue = mobileSecond.value;
    

    if (jobValue.trim() === '') return; // Avoid adding empty tasks

    const newDiv = document.createElement('div');
    newDiv.draggable = true;
    newDiv.textContent = jobValue;
    newDiv.classList.add('newtask');

    // Attach drag event listeners
    addDragEvents(newDiv);

    jobs.appendChild(newDiv);

    // Attach the double click to remove behavior
    addRemoveOnClick(newDiv);

    // Clear the input field
    mobileSecond.value = '';
}
//adding mobile nice to be done tasks
const mobileThird = document.querySelector('.task-3');
const mobileThirdForm = document.querySelector('.mobile-task-form-3');

mobileThirdForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addNiceMobileTask();
});

function addNiceMobileTask() {
    const jobs = document.querySelector('.work3');
    const jobValue = mobileThird.value;
    

    if (jobValue.trim() === '') return; // Avoid adding empty tasks

    const newDiv = document.createElement('div');
    newDiv.draggable = true;
    newDiv.textContent = jobValue;
    newDiv.classList.add('newtask');

    // Attach drag event listeners
    addDragEvents(newDiv);

    jobs.appendChild(newDiv);

    // Attach the double click to remove behavior
    addRemoveOnClick(newDiv);

    // Clear the input field
    mobileThird.value = '';

}

document.addEventListener('dblclick', () => console.log('dblclick fired'));
document.addEventListener('click', () => console.log('click fired'));
document.addEventListener('pointerup', (e) => console.log('pointerup', e.pointerType));

function addDragEvents(newtask) {
  const work1 = document.querySelector('.work1');
  const work2 = document.querySelector('.work2');
  const work3 = document.querySelector('.work3');

  newtask.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', '');
    newtask.classList.add('beingDragged'); // ✅ add class
  });

  newtask.addEventListener('dragend', () => {
    newtask.classList.remove('beingDragged'); // ✅ remove class
  });


  // NOTE: these listeners get added repeatedly in your current design
  // (we can refactor later), but leaving them for now:

  work3.addEventListener('dragover', (e) => e.preventDefault());
  work3.addEventListener('drop', (e) => {
    if (newtask.classList.contains('beingDragged')) {
      const afterElement = getDragAfterElement(work3, e.clientY);
      if (afterElement == null) work3.appendChild(newtask);
      else work3.insertBefore(newtask, afterElement);
    }
  });

  work2.addEventListener('dragover', (e) => e.preventDefault());
  work2.addEventListener('drop', (e) => {
    if (newtask.classList.contains('beingDragged')) {
      const afterElement = getDragAfterElement(work2, e.clientY);
      if (afterElement == null) work2.appendChild(newtask);
      else work2.insertBefore(newtask, afterElement);
    }
  });

  work1.addEventListener('dragover', (e) => e.preventDefault());
  work1.addEventListener('drop', (e) => {
    if (newtask.classList.contains('beingDragged')) {
      const afterElement = getDragAfterElement(work1, e.clientY);
      if (afterElement == null) work1.appendChild(newtask);
      else work1.insertBefore(newtask, afterElement);
    }
  });
}

// function for remove the newTask if not needed
function addRemoveOnDblClick(el) {
    el.addEventListener('dblclick', function() {
        el.remove();
    });
}
//function for remove task on mobile
function addRemoveOnClick(el) {
    el.addEventListener('click', function() {
        el.remove();
    });
}

// Function to get the closest element after the dragged one
function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.newtask:not(.beingDragged)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        console.log(box); // This will log the box dimensions to the console
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

//change placeholder on screen size
const input = document.getElementById("tasks");

function updatePlaceholder() {
  if (window.innerWidth <= 500) {
    input.placeholder = "  task";
  } else if (window.innerWidth <= 930) {
    input.placeholder = "  Add task";
  } else {
    input.placeholder = "  put your tasks here";
  }
}

updatePlaceholder();
window.addEventListener("resize", updatePlaceholder);

//go home
document.querySelector(".logo").addEventListener("click", () => {
  window.parent.postMessage("goBack", "*");
});