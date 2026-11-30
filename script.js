fetch('data.json')
    .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);

        return response.json();
    })
    .then((data) => {
        const template = document.querySelector('#template-card');
        const container = document.querySelector('.container-card');
        const cards = [];
        let currentPeriod = 'weekly';

        data.forEach((item) => {
            const clone = template.content.cloneNode(true);

            clone.querySelector('.header__title').textContent = item.title;
            clone.querySelector('.information-card').classList.add(`card--${item.title.toLowerCase()}`, 'icon');
            clone.querySelector('.hours__current').textContent = item.timeframes.weekly.current + 'hrs';
            clone.querySelector('.hours__previous').textContent = 'Last Week - ' + item.timeframes.weekly.previous + 'hrs';

            container.append(clone);

            const cardElement = container.lastElementChild;
            cards.push({element: cardElement, data: item});
        });
        
        const periodBtns = document.querySelectorAll('.period__btn');

        function updateCards(period) {
            const labels = { daily: 'Last Day', weekly: 'Last Week', monthly: 'Last Month' };

            cards.forEach((card) => {
                const tf = card.data.timeframes[period];
                card.element.querySelector('.hours__current').textContent = tf.current + 'hrs';
                card.element.querySelector('.hours__previous').textContent = labels[period] + ' - ' + tf.previous + 'hrs';
            });
        }

        periodBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                periodBtns.forEach((b) => {
                    b.classList.remove('period__btn--active');
                });
                btn.classList.add('period__btn--active');

                currentPeriod = btn.dataset.period;
                updateCards(currentPeriod);
            });
        });
    })
    .catch((error) => {
        console.error(error);
    });
