function startSurprise() {
    console.log("Нажатие сработало!"); // Это для проверки
    const msg = document.getElementById('love-message');
    
    if (msg) {
        msg.classList.remove('fade-out');
        msg.style.display = 'block';
        
        setTimeout(() => {
            msg.classList.add('fade-out');
            setTimeout(() => {
                msg.style.display = 'none';
            }, 700); 
        }, 4000);
    }

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            const types = ['❤️', '💖', '💐', '✨', '🌹', '❤️‍🔥'];
            heart.innerHTML = types[Math.floor(Math.random() * types.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.bottom = '-5vh';
            heart.style.fontSize = Math.random() * 20 + 25 + 'px';
            heart.style.animationDuration = Math.random() * 2 + 2 + 's';
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }
}

    
   
