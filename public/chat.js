const socket = io();

const messagesDiv = document.getElementById('messages');
const input = document.getElementById('msg');

function send() {
    if (input.value.trim() === '') return;

    socket.emit('send_message', {
        content: input.value,
    });

    input.value = '';
}

socket.on('receive_message', (message) => {
    const p = document.createElement('p');
    p.textContent = `[${new Date(message.date).toLocaleTimeString()}] ${message.content}`;
    messagesDiv.appendChild(p);
});
