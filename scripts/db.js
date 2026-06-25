// 1. Обработка формы модального окна (Заявка на демо)
const submitDemoBtn = document.getElementById('submitDemoForm');

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

if (submitDemoBtn) {
    submitDemoBtn.addEventListener('click', () => {
        const name = document.getElementById('demoName').value.trim();
        const email = document.getElementById('demoEmail').value.trim();
        const company = document.getElementById('demoCompany').value.trim();
        const teamSize = document.getElementById('demoTeamSize').value;

        // Валидация
        if (!name) {
            alert('Пожалуйста, введите ваше имя');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Пожалуйста, введите корректный email адрес');
            return;
        }

        // Сохранение в локальную БД
        const newRequest = {
            id: Date.now(),
            name,
            email,
            company,
            teamSize,
            date: new Date().toLocaleString()
        };
        const dbRequests = JSON.parse(localStorage.getItem('quantix_demo_requests')) || [];
        dbRequests.push(newRequest);
        localStorage.setItem('quantix_demo_requests', JSON.stringify(dbRequests));

        // Переключение контента на галочку и текст успеха
        const formState = document.getElementById('modalFormState');
        const successState = document.getElementById('modalSuccessState');
        if (formState && successState) {
            formState.style.display = 'none';
            successState.style.display = 'block';
        }

        // Автоматическое закрытие через 3.5 секунды и сброс формы назад
        setTimeout(() => {
            const modal = document.getElementById('demoModal');
            if (modal) {
                modal.classList.remove('active'); // Закрываем модалку
            }
            
            // Ждем завершения анимации закрытия окна (300мс) и плавно возвращаем форму обратно в исходный вид
            setTimeout(() => {
                document.getElementById('demoName').value = '';
                document.getElementById('demoEmail').value = '';
                document.getElementById('demoCompany').value = '';
                document.getElementById('demoTeamSize').selectedIndex = 0;
                
                if (formState && successState) {
                    formState.style.display = 'block';
                    successState.style.display = 'none';
                }
            }, 300);
        }, 3500);
    });
}

// 2. Обработка подписки на рассылку (В футере)
const subBtn = document.getElementById('subBtn');
if (subBtn) {
    subBtn.addEventListener('click', () => {
        const emailInput = document.getElementById('subEmail');
        const email = emailInput.value.trim();

        // Валидация
        if (!isValidEmail(email)) {
            alert('Пожалуйста, введите корректный email адрес');
            return;
        }

        const dbSubscribers = JSON.parse(localStorage.getItem('quantix_subscribers')) || [];
        if (dbSubscribers.some(sub => sub.email === email)) {
            alert('Этот email уже подписан на рассылку');
            return;
        }

        // Сохранение в локальную БД
        dbSubscribers.push({ id: Date.now(), email, date: new Date().toLocaleString() });
        localStorage.setItem('quantix_subscribers', JSON.stringify(dbSubscribers));

        // Переключение инпутов на сообщение об успехе
        const subFormState = document.getElementById('subscribeFormState');
        const subSuccessState = document.getElementById('subscribeSuccessState');
        if (subFormState && subSuccessState) {
            subFormState.style.display = 'none';
            subSuccessState.style.display = 'block';
        }

        // Автоматический возврат инпутов через 3.5 секунды
        setTimeout(() => {
            emailInput.value = ''; // Очищаем поле ввода
            if (subFormState && subSuccessState) {
                subFormState.style.display = ''; // Сбрасываем display:none (возвращает flex из CSS)
                subSuccessState.style.display = 'none';
            }
        }, 3500);
    });
}