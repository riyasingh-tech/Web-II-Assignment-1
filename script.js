const eventForm = document.getElementById('event-form');
const eventsContainer = document.getElementById('events-container');
const clearAllBtn = document.getElementById('clear-all');
const addSamplesBtn = document.getElementById('add-samples');
const keyDisplay = document.querySelector('#key-display span');


eventForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const date = document.getElementById('date').value;
    const category = document.getElementById('category').value;
    const description = document.getElementById('description').value;

    createEventCard(title, date, category, description);
    eventForm.reset();
});


function createEventCard(title, date, category, desc) {
   
    const emptyMsg = document.querySelector('.empty-msg');
    if (emptyMsg) emptyMsg.remove();

    const card = document.createElement('div');
    card.className = 'event-card';
    
    card.innerHTML = `
        <h3>${title}</h3>
        <p>📅 ${date}</p>
        <span class="category-tag">${category}</span>
        <p>${desc}</p>
        <button class="delete-btn">×</button>
    `;
    
    eventsContainer.appendChild(card);
}


eventsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        e.target.parentElement.remove();
        
        if (eventsContainer.children.length === 0) {
            eventsContainer.innerHTML = '<p class="empty-msg">No events yet. Add your first event!</p>';
        }
    }
});


addSamplesBtn.addEventListener('click', () => {
    createEventCard('Web Dev Conference', '2026-02-18', 'Conference', 'Advanced JS Workshop');
    createEventCard('JS Meetup', '2026-03-05', 'Meetup', 'Networking and snacks');
});

clearAllBtn.addEventListener('click', () => {
    eventsContainer.innerHTML = '<p class="empty-msg">No events yet. Add your first event!</p>';
});


document.addEventListener('keydown', (e) => {
    keyDisplay.textContent = e.key === ' ' ? 'Space' : e.key;
});