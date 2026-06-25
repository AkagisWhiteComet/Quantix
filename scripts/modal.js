const openModalBtns = document.querySelectorAll('.open-demo-btn');
const modal = document.getElementById('demoModal');
const closeModal = document.getElementById('closeModal');

// Открытие модалки по клику на любую кнопку с классом open-demo-btn
openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('active');
    });
});

// Закрытие по крестику
if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}

// Закрытие по клику вне окна (по темному фону)
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}