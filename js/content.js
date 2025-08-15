//импорт

    let z = 1;
    let i = 4;
// Функция для загрузки контента из API



let currentPage = 1; // Переменная для отслеживания текущей страницы
let pageNext;
let pageOld = 1;
const host = `http://127.0.0.1:3000`; // http://video.dexsor.ru/api
const hostweb = `http://127.0.0.1:55770`; // http://video.dexsor.ru
let apiUrl = host + `/api/v1/films?page=${currentPage}`; // URL API  http://video.dexsor.ru/api/v1/films?page=${currentPage}
let previousID = 0;
let initB = false;
let topButtons ;
let leftButtons;
let posterButtons;
let cardButtons;
let previousFocus;
let urlPlayList;
let playButton;
let lvl = 0;
let buttoUrl = null;
let urlpath = '/api/v1/films?category=new';
let namec = "Новинки"
let start = 0;


async function loadContent(url) {
    try {
        // Получаем токен из куки
        const cookies = document.cookie;
        let token = null;
		checkAuth();
        if (cookies) {
            const cookieArray = cookies.split('; ');
            const tokenCookie = cookieArray.find(cookie => cookie.startsWith('token='));
            if (tokenCookie) {
                token = tokenCookie.split('=')[1]; // Извлекаем токен
            }
        }

        // Логируем токен
        console.log('Токен loadContent:', token);

        // Настраиваем заголовки запроса
        const headers = new Headers();
        if (token) {
            headers.append('Authorization',  `Bearer ${token}`); // Добавляем токен в заголовок
        }

        // Логируем заголовки
        console.log('Отправляемые заголовки:', headers);
		if(url === "error404"){
			let content = document.querySelector('#content');;
			content.innerHTML = '<h1>Нет результатов поиска</h1>';
			topButtons[0].focus();

			return;
		} else if(url === "error403"){
			let content = document.querySelector('#content');;
			content.innerHTML = '<h1>Авторизуйтесь для получения доступа</h1>';


			return;
		}

        const response = await fetch(url,


		{
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                credentials: 'include' // Включаем куки
            });



        // Логируем статус ответа
        console.log('Статус ответа:', response.status);

        // Проверяем статус ответа
        if (!response.ok) {
            const errorMessage = await response.text(); // Получаем текст ошибки
            console.error('Ошибка:', errorMessage);
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

      let content = document.querySelector('#content');
        let contentContainer = document.querySelector('#content-container');
        let categoryContainer = document.querySelector('#category-container');
        let footer = document.querySelector('#footer');

        if (categoryContainer === null) {
            content.innerHTML = '';
            categoryContainer = document.createElement('div'); // Создаем новый элемент
            categoryContainer.id = 'category-container'; // Устанавливаем ID
            categoryContainer.classList.add('category'); // Добавляем класс
            content.appendChild(categoryContainer); // Добавляем новый элемент в DOM
        }

        if (contentContainer === null) {
            // Если contentContainer не найден, создаем его
            contentContainer = document.createElement('div'); // Создаем новый элемент
            contentContainer.id = 'content-container'; // Устанавливаем ID
            contentContainer.classList.add('posters'); // Добавляем класс
            content.appendChild(contentContainer); // Добавляем новый элемент в DOM
        }

         if (footer === null) {
             // Если contentContainer не найден, создаем его
             footer = document.createElement('div'); // Создаем новый элемент
             footer.id = 'footer'; // Устанавливаем ID
             footer.classList.add('footer'); // Добавляем класс
             footer.innerHTML = `
                    <div class = "footer-content" id = "footer-container">
                    <div class="name"> название фильма</div>
                    <div class="relised"> 2055</div>
                    <div class="counrty"> страна, страна</div>
                    <div class="genry"> жанры, жанры</div>
                    <div class="description"> описание фильма, описание фильма....</div>
                    </div>
                    `;
            content.appendChild(footer); // Добавляем новый элемент в DOM
        }

        contentContainer.innerHTML = ``;
        categoryContainer.innerHTML = ``;
        currentPage = data.page.current;
        pageNext = data.page.next;
        if(currentPage > 1) {
            const buttonPrev = document.createElement('div');
            buttonPrev.classList.add('poster-navi');
            buttonPrev.innerHTML = `
                    <a tabindex="30" class="poster-button-prev" id="1">
                    <i class="fas fa-chevron-left "></i>
                    </a>
                    `;
            categoryContainer.appendChild(buttonPrev);

        } else {
            const buttonPrev = document.createElement('div');
            buttonPrev.classList.add('poster-navi');
            buttonPrev.innerHTML = `
                    <a  class="poster-button-no" id="1">
                    </a>
                    `;
            categoryContainer.appendChild(buttonPrev);

        }

        const buttonPrev = document.createElement('div');

        buttonPrev.innerHTML = `
                <div class="category-name">${namec}</div>
                `;
        categoryContainer.appendChild(buttonPrev);


        if (Array.isArray(data.films)) {
            // Ограничиваем количество загружаемых постеров до 7
            const filmsToDisplay = data.films.slice(0, data.films.length);
            filmsToDisplay.forEach((film) => {
                const filmCard = document.createElement('div');
                filmCard.classList.add('poster-card');
                filmCard.innerHTML = `
                        <a href="#" tabindex="${(31 + film.id)}" class="poster-button" id="${film.id}">
                        <img src="${film.url_poster}" alt="${film.name}" onerror="this.src='/img/posterError.jpg';">
                        </a>
                        <div class="poster-card-info">
                        ${film.name}
                        </div>
                        `;
                contentContainer.appendChild(filmCard);
            });

            console.log('Следующая страница = ' + pageNext); // Логируем текущую страницу

            if((currentPage > 0) && (pageNext != null)) {
                    console.log('Текущая страница = ' + currentPage); // Логируем текущую страницу
                    const buttonNext = document.createElement('div');
                    buttonNext.classList.add('poster-navi');
                    buttonNext.innerHTML = `
                        <a tabindex="50" class="poster-button-next" id="2">
                        <i class="fas fa-chevron-right "></i>
                        </a>
                        `;

                    categoryContainer.appendChild(buttonNext);
                }


                topButtons = document.querySelectorAll('.sidebar-top button, .sidebar-top input');
                leftButtons = document.querySelectorAll('.sidebar-left button');
                posterButtons = document.querySelectorAll('.poster-button');
                posterButtonsPrev = document.querySelectorAll('.poster-button-prev');
                posterButtonsNext = document.querySelectorAll('.poster-button-next');
                cardButtons = document.querySelectorAll('.card-button');
                playButton = document.getElementById('playButton');

                removeAllEventListeners(topButtons);
                removeAllEventListeners(leftButtons);
                removeAllEventListeners(posterButtons);



             //     window.initButtons(); // Вызываем функцию инициализации кнопок, каждый раз наслаивается? запросы к фильмам в цикле увеличивается +1 в арефметической прогрессии,


                // Добавляем новые обработчики событий
                attachButtonEventListeners();



			if(start === 0){
				leftButtons[0].focus();
				start++;
			}

              if ((posterButtons.length >0) & (lvl === 3)){
                    if(currentPage > pageOld){
                        posterButtons[0].focus(); // Устанавливаем фокус на первую кнопку
                    }
                    if(currentPage < pageOld){
                        posterButtons[(posterButtons.length - 1)].focus();
                    }
                }
            } else {
                console.error('Ответ от сервера не является массивом');
            }
    } catch (error) {
        console.error(error);
    }
}


// Функция для загрузки следующей страницы
async function loadNextPage(urlpath, currentPage) {
    const nextApiUrl = host + urlpath + `&page=${currentPage}`;
    console.log("Запрос к API:", nextApiUrl);

    // Получаем токен из куки
    const cookies = document.cookie;
    let token = null;
    if (cookies) {
        const cookieArray = cookies.split('; ');
        const tokenCookie = cookieArray.find(cookie => cookie.startsWith('token='));
        if (tokenCookie) {
            token = tokenCookie.split('=')[1]; // Извлекаем токен
        }
    }

    // Настраиваем заголовки запроса
    const headers = new Headers();
    if (token) {
        headers.append('Authorization', `Bearer ${token}`); // Добавляем токен в заголовок
    }

    const response = await fetch(nextApiUrl, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                credentials: 'include' // Включаем куки
            });

    // Логируем заголовки ответа
    console.log('Заголовки ответа:', response.headers);

    // Проверяем статус ответа
    if (!response.ok) {
		let errormsg = "error";
		if (urlpath.includes('search')) {
			errormsg = "error404";
		} else if (urlpath.includes('history') || urlpath.includes('bookmark')) {
			errormsg = "error403";
		}


        await loadContent(errormsg);
		return;

    }

    const data = await response.json();

  // Проверяем, есть ли фильмы в ответе
    if (Array.isArray(data.films) && data.films.length > 0) {
        await loadContent(nextApiUrl); // Загружаем контент, если фильмы есть
    } else {
        console.log('Нет больше фильмов для загрузки.'); // Логируем сообщение
    }
}


// Функция для добавления обработчиков событий
function attachButtonEventListeners() {

     if (leftButtons.length > 0) {
         leftButtons.forEach(button => {
             button.addEventListener('click', handleButtonClick);
             // button.addEventListener('keydown', handleLeftButtonKeyDown);
             button.addEventListener('focus', handleButtonFocus);
             button.addEventListener('keydown', handleLeftButtonKeyDown);
             //  button.addEventListener('mouseenter', handleButtonMouseEnter);
             //  button.addEventListener('mouseleave', handleButtonMouseLeave);
             button.addEventListener('mouseover', handleButtonMouseOver);
         });
     }


     if (cardButtons.length > 0) {
        cardButtons.forEach(button => {
            button.addEventListener('keydown', handleCardButtonKeyDown);
            button.addEventListener('click', handleCardButtonClick);
        });
     }

     if (topButtons.length > 0) {
         topButtons.forEach(button => {
             button.addEventListener('keydown', handleTopButtonKeyDown);
         });
     }

    // const posterButtons = document.querySelectorAll('.poster-button');
    if (posterButtons.length > 0) {
        posterButtons.forEach(button => {
            button.addEventListener('click', handlePosterButtonClick);
            button.addEventListener('keydown', handlePosterButtonKeyDown);
            button.addEventListener('focus', handleButtonFocus);
        //  button.addEventListener('mouseenter', handleButtonMouseEnter);
        //  button.addEventListener('mouseleave', handleButtonMouseLeave);
            button.addEventListener('mouseover', handleButtonMouseOver);
        });
    }

    if (posterButtonsPrev.length > 0) {
        posterButtonsPrev.forEach(button => {
            button.addEventListener('focus', handleButtonPrevFocus);
        });
    }else {
        console.warn("Кнопки posterButtonsPrev не найдены для добавления обработчиков событий.");
    }
    if (posterButtonsNext.length > 0) {
        posterButtonsNext.forEach(button => {
            button.addEventListener('focus', handleButtonNextFocus);
        });
    } else {
        console.warn("Кнопки posterButtonsNext не найдены для добавления обработчиков событий.");
    }

}


// Функция для удаления всех обработчиков событий
function removeAllEventListeners(buttons) {
    buttons.forEach(button => {
     // Удаляем все обработчики событий
        button.removeEventListener('click', handleButtonClick);
     // button.removeEventListener('keydown', handleButtonKeyDown);
        button.removeEventListener('focus', handleButtonFocus);
     // button.removeEventListener('mouseenter', handleButtonMouseEnter);
     // button.removeEventListener('mouseleave', handleButtonMouseLeave);
        button.removeEventListener('mouseover', handleButtonMouseOver);

    });

     leftButtons.forEach((button, index) => {
        button.removeEventListener('keydown', handleLeftButtonKeyDown);
    });


    topButtons.forEach((button, index) => {
        button.removeEventListener('keydown', handleTopButtonKeyDown);
    });

    leftButtons.forEach((button, index) => {
        button.removeEventListener('keydown', handleLeftButtonKeyDown);

    });

    posterButtons.forEach((button, index) => {
        button.removeEventListener('keydown', handlePosterButtonKeyDown);
    });

    cardButtons.forEach((button, index) => {
        button.removeEventListener('keydown', handleCardButtonKeyDown);
        button.removeEventListener('click', handleCardButtonClick);
        button.addEventListener('mouseover', handleButtonMouseOver);
    });
}

// Обработчики событий
function handleButtonClick() {
    const buttonIndex = this.getAttribute('tabindex');
    buttoUrl = this.getAttribute('url');

     console.log("лефт боттон юрл = " + buttoUrl);
    if (buttoUrl !== null){
        urlpath = buttoUrl;
		namec = this.getAttribute('name');
    loadNextPage(buttoUrl, 1);
    }
   // previousFocus =  this.focus();
}


// Обработчики событий
function handlePosterButtonClick() {

    const movieId = this.getAttribute('id');
    loadFilmCard(movieId.id);
        index = Array.from(posterButtons).indexOf(this)
        previousFocus =  (index  % posterButtons.length);
     // previousFocus =  this.focus();
 }


function handleCardButtonClick() {
   event.preventDefault();
	let   tb = this.getAttribute('tb');
	 if (tb === "play"){

             player(urlPlayList);
        } else if (tb === "bookmark"){
			let   filmId = this.getAttribute('id');
			addBookmark(filmId);
            }

}



 function handleTopButtonKeyDown(event) {
      index = Array.from(topButtons).indexOf(this);

        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            topButtons[(index - 1 + topButtons.length) % topButtons.length].focus();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            topButtons[(index + 1) % topButtons.length].focus();
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            leftButtons[0].focus();
        } else if (event.key === 'Entet') {
            event.preventDefault();
            openModal();
            //leftButtons[0].focus();
        }


    }


function handleLeftButtonKeyDown(event) {
  let index = Array.from(leftButtons).indexOf(this);
    if (event.key === 'ArrowUp') {
            if (index === 0) {
                event.preventDefault();
                topButtons[0].focus();
            } else {
                event.preventDefault();
                let prevIndex = (index - 1 + leftButtons.length) % leftButtons.length;
				namec = leftButtons[prevIndex].getAttribute('name');
                leftButtons[prevIndex].focus();
                buttoUrl = leftButtons[prevIndex].getAttribute('url');;
                urlpath = buttoUrl;
                loadNextPage(buttoUrl, 1);

            }
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            let nextIndex = (index + 1) % leftButtons.length; // Следующий индекс
			namec = leftButtons[nextIndex].getAttribute('name');
            leftButtons[nextIndex].focus();
            buttoUrl = leftButtons[nextIndex].getAttribute('url');
            urlpath = buttoUrl;
            loadNextPage(buttoUrl, 1);


            console.log("1левый сайдбар вниз кнопка 1 раз нажатие = " + z++);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            posterButtons[0].focus();
            previousID = index % leftButtons.length;
             console.log("Переходим на карточки, чтсло карточек = " + posterButtons.length);
        }

}





function handleButtonKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
        const movieId = this.getAttribute('id');
        loadMovieData(movieId);
        event.preventDefault();
    }
}




function handlePosterButtonKeyDown(event) {
    lvl=3;
    console.log("постерботтон начало");
    const index = Array.from(posterButtons).indexOf(this);
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            if ((index === 0) & (currentPage ===1)) {
                leftButtons[previousID].focus();
                lvl = 2;
            } else {
                posterButtons[(index - 1 + posterButtons.length) % posterButtons.length].focus();
            }
            if ((index === 0) & (currentPage  > 1)) {
                pageOld = currentPage;
                currentPage--;
                loadNextPage(urlpath, currentPage);
            }
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            if ((index === posterButtons.length - 1) & (pageNext != null)) {
                // Если фокус на последней карточке, загружаем следующую страницу
                pageOld = currentPage;
                currentPage++;
                loadNextPage(urlpath, currentPage);
                // posterButtons[(index + 1) % posterButtons.length].focus();
                 console.log('индекс1 = ' + index + ' | posterButtons.length - 2  =' + (posterButtons.length - 2) + ' обработчик = ' + (i++) );
            } else {
                posterButtons[(index + 1) % posterButtons.length].focus();
                console.log('индекс = ' + index + ' | posterButtons.length - 2  =' + (posterButtons.length - 2) + ' обработчик = ' + (i++) );
            }
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            leftButtons[previousID].focus();
             lvl = 2;
        } else if (event.key === 'Enter') {
            event.preventDefault();
            loadFilmCard(posterButtons.id);
            previousFocus =  (index  % posterButtons.length);
            console.log("постер боттон нажаитеи энтер текущий фокус = " + previousFocus);
            lvl = 4;
        }
  };


function handleCardButtonKeyDown(event) {
    lvl =4;
     const index = Array.from(cardButtons).indexOf(this);
         if (event.key === 'ArrowLeft') {
            event.preventDefault();
           if (index === 0) {
                loadbackPosters();
            } else {
                cardButtons[(index - 1 + cardButtons.length) % cardButtons.length].focus();
            }
         } else  if (event.key === 'ArrowUp') {
            if (index === 0) {
                loadbackPosters();
            } else {
                event.preventDefault();
                cardButtons[(index - 1 + cardButtons.length) % cardButtons.length].focus();
            }
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            cardButtons[(index + 1) % cardButtons.length].focus();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            cardButtons[(index + 1) % cardButtons.length].focus();
        } else if (event.key === 'Enter') {
       let   tb = this.getAttribute('tb');
    if (tb === "play"){
            event.preventDefault();
             player(urlPlayList);
        } else if (tb === "bookmark"){
			let   filmId = this.getAttribute('id');
			addBookmark(filmId);
            }
        }

    }


function handleButtonFocus() {
    buttoUrl = this.getAttribute('url');
    if (buttoUrl === null){
        const movieId = this.getAttribute('id');
        loadMovieData(movieId);
    }
}

function handleButtonPrevFocus() {
    pageOld = currentPage;
    currentPage--;
    loadNextPage(urlpath, currentPage);
    event.preventDefault();
}

function handleButtonNextFocus() {
    pageOld = currentPage;
    currentPage++;
    loadNextPage(urlpath, currentPage);
    event.preventDefault();
}



function handleButtonMouseEnter() {
    this.style.backgroundColor = '#0056b3';
    this.style.color = '#fff';
}

function handleButtonMouseLeave() {
    this.style.backgroundColor = '';
    this.style.color = '';
}

//Добавка фокуса.
function handleButtonMouseOver() {
     this.focus();
}



/*function handlePosterButtonKeyDown(event, index) {
     index = Array.from(posterButtons).indexOf(this);
        console.log("Poster button key down:", event.key);
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            posterButtons[(index - 1 + posterButtons.length) % posterButtons.length].focus();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            posterButtons[(index + 1) % posterButtons.length].focus();
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            leftButtons[0].focus();
        }
    } */


// Функция для загрузки информации о фильме/  УДАЛИТЬ!
async function loadFilm(id) {
    try {

        // Получаем токен из куки
        const cookies = document.cookie;
        let token = null;
        if (cookies) {
            const cookieArray = cookies.split('; ');
            const tokenCookie = cookieArray.find(cookie => cookie.startsWith('token='));
            if (tokenCookie) {
                token = tokenCookie.split('=')[1]; // Извлекаем токен
            }
        }

        // Логируем токен
        console.log('Токен loadFilm:', token);

        // Настраиваем заголовки запроса
        const headers = new Headers();
        if (token) {
            headers.append('Authorization', `Bearer ${token}`); // Добавляем токен в заголовок
        }

        // Логируем заголовки
        console.log('Отправляемые заголовки:', headers);

        const response = await fetch(host +`/api/v1/films/${id}`, { headers }); // Передаем заголовки в fetch

        // Логируем статус ответа
        console.log('Статус ответа:', response.status);

        // Проверяем статус ответа
        if (!response.ok) {
            const errorMessage = await response.text(); // Получаем текст ошибки
            console.error('Ошибка:', errorMessage);
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();


        // Отправляем запрос на API для получения информации о фильме
       // const response = await fetch(host +`/api/v1/films/${id}`);
        //const data = await response.json();
        // Создаем новый элемент div и добавляем его к странице
        const filmContainer = document.createElement('div');
        filmContainer.classList.add('film-container');
        document.body.appendChild(filmContainer);
        // Добавляем элементы, которые будут содержать данные о фильме
        const filmTitle = document.createElement('h2');
        filmTitle.textContent = data.name;
        filmContainer.appendChild(filmTitle);
        const filmDescription = document.createElement('p');
        filmDescription.textContent = data.description;
        filmContainer.appendChild(filmDescription);
        const filmPoster = document.createElement('img');
        filmPoster.src = data.url_poster;
        filmContainer.appendChild(filmPoster);

    } catch (error) {
        console.error(error);
    }
}



async function loadMovieData(id) {
    const apiUrl = `${host}/api/v1/films/${id}`;

    console.log(id); // Логируем ID фильма

    // Получаем куки
    const cookies = document.cookie;
    let token = null;
    if (cookies) {
        const cookieArray = cookies.split('; ');
        const tokenCookie = cookieArray.find(cookie => cookie.startsWith('token='));
        if (tokenCookie) {
            token = tokenCookie.split('=')[1]; // Извлекаем токен
        }
    }

    // Логируем токен
    console.log('Токен loadMovieData:', token);

    // Настраиваем заголовки запроса
    const headers = new Headers();
    if (token) {
        headers.append('Authorization', `Bearer ${token}`); // Добавляем токен в заголовок
    }

    // Логируем заголовки
    console.log('Отправляемые заголовки1:', headers);

    try {
        const response = await fetch(apiUrl, {
            method: 'GET', // Укажите метод запроса (по умолчанию GET)
            headers,       // Передаем заголовки
            credentials: 'include' // Включаем куки
        });

        // Логируем статус ответа
        console.log('Статус ответа:', response.status);

        // Проверяем статус ответа
        if (!response.ok) {
            const errorMessage = await response.text(); // Получаем текст ошибки
            console.error('Ошибка:', errorMessage);
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data); // Логируем данные

        const footer = document.querySelector('.footer');
        footer.querySelector('.name').textContent = data.name || 'Неизвестно';
        footer.querySelector('.relised').textContent = data.released || 'Неизвестно';
        footer.querySelector('.counrty').textContent = data.country || 'Неизвестно';
        footer.querySelector('.genry').textContent = data.genre || 'Неизвестно';
        footer.querySelector('.description').textContent = data.description || 'Неизвестно';

        // Сохраняем данные в localStorage в формате JSON
        localStorage.setItem('moveData', JSON.stringify(data));

        // Сохраняем текущий фокус (если это необходимо)
        // localStorage.setItem('focusCard', JSON.stringify(this.focus()));

    } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
    }
}

// Инициализация загрузки контента
loadContent(apiUrl); // Загружаем контент с первой страницы



// Обновление блока контент для загрузки формы карточки фильма с кнопками просмотра
async function loadFilmCard() {
    try {

        //Читаем блок контент
        const contentContainer = document.querySelector('#content');
        //вводим переменную
        const contentContainerOld = contentContainer.innerHTML;
         localStorage.setItem('contentContainerInnerHTML', contentContainer.innerHTML);

        //Очищаем блок контейнера
        contentContainer.innerHTML = ``;


           // Проверяем содержимое localStorage перед парсингом
        let dataFC = localStorage.getItem('moveData');
        console.log('Содержимое localStorage:', dataFC); // Логируем содержимое
        localStorage.removeItem('moveData');

        if (dataFC) {
            try {
                dataFC = JSON.parse(dataFC); // Преобразуем строку в объект
                console.log(dataFC.id); // Теперь можно получить доступ к свойству id
            } catch (error) {
                console.error('Ошибка парсинга JSON:', error); // Обработка ошибки
            }
        } else {
            console.log('Данные не найдены'); // Обработка случая, когда данные отсутствуют
        }

        let film = dataFC;

        const pFC = document.createElement('div');
        pFC.classList.add('poster-film-container');
        pFC.innerHTML = `
                        <div class="poster-film-card">
                        <img src="${film.url_poster}" alt="${film.name}" onerror="this.src='/img/posterError.jpg';">
                        </div>
                        <div class="poster-film-card-info" id="poster-film-card-info">
                        <div class="name">${film.name}</div>
                        <div class="relised">${film.released}</div>
                        <div class="director">${film.director}</div>
                        <div class="counrty">${film.country}</div>
                        <div class="genry">${film.genre}</div>
                        <div class="age">+${film.age}</div>
                        <div class="description">${film.description}</div>
                        </div>

                        `;

        const pFF = document.createElement('div');
        pFF.classList.add('poster-film-card-footer');
        pFF.innerHTML = `
                        <div class = "poster-film-card-button">
                        <div class = "card-button" tabindex="90" tb="play" id="${film.id}"><a><i class="fas fa-play"></i> Смотреть</a>
                        </div>

                        <div class = "card-button" tabindex="91" tb="bookmark" id="${film.id}"><a><i class="fas fa-bookmark"></i> В закладки</a>
                        </div>
                        </div>


                        `;

        contentContainer.appendChild(pFC);
        contentContainer.appendChild(pFF);

        lvl = 2;
        console.log('уровень = ' + lvl); // Логируем текущую страницу
        console.log('Следующая страница = ' + pageNext); // Логируем текущую страницу



        cardButtons = document.querySelectorAll('.card-button');
        // posterButtons = document.querySelectorAll('.poster-button');
        // posterButtonsPrev = document.querySelectorAll('.poster-button-prev');
        // posterButtonsNext = document.querySelectorAll('.poster-button-next');


     //   window.initButtons(); // Вызываем функцию инициализации кнопок, каждый раз наслаивается? запросы к фильмам в цикле увеличивается +1 в арефметической прогрессии,

        removeAllEventListeners(posterButtons);
        // Добавляем новые обработчики событий
        attachButtonEventListeners();
         cardButtons[0].focus();
        urlPlayList = film.url_playlist;
        console.log("ссылка на фильм "+ film.url_playlist);


//loadbackPosters();

    } catch (error) {
        console.error(error);
    }
}


// Обновление блока контент-возврат к списку постеров
async function loadbackPosters() {
    try {

        console.log("возврат");

        const contentContainer = document.querySelector('#content');
        // Проверяем содержимое localStorage перед парсингом contentContainerInnerHTML
        let cCIH = localStorage.getItem('contentContainerInnerHTML');
        console.log('Содержимое localStorage lbp:', cCIH); // Логируем содержимое
        localStorage.removeItem('contentContainerInnerHTML');
        if (cCIH) {
            contentContainer.innerHTML = ``;
            contentContainer.innerHTML = cCIH;
        } else {
            console.log('Данные не найдены'); // Обработка случая, когда данные отсутствуют
        }
            //contentContainer.innerHTML = ``;
            //contentContainer.innerHTML = contentContainerOld;
            // Убедиться, что previousFocus указывает на существующий элемент

        posterButtons = document.querySelectorAll('.poster-button');
        posterButtonsPrev = document.querySelectorAll('.poster-button-prev');
        posterButtonsNext = document.querySelectorAll('.poster-button-next');
         cardButtons = document.querySelectorAll('.card-button');

       // window.initButtons(); // Вызываем функцию инициализации кнопок, каждый раз наслаивается? запросы к фильмам в цикле увеличивается +1 в арефметической прогрессии,

         removeAllEventListeners(posterButtons);
         removeAllEventListeners(cardButtons);
     attachButtonEventListeners();



        if (previousFocus > -1) {
            posterButtons[previousFocus].focus();
            } else {
                console.warn('Элемент для фокуса не найден:', previousFocus);
            }


    } catch (error) {
        console.error(error);
    }
}

 function openModal() {
        document.getElementById("authModal").style.display = "block";
        loadLoginForm(); // Загружаем форму входа по умолчанию
    }


    function closeModal() {
        document.getElementById("authModal").style.display = "none";
    }

function loadLoginForm() {
    const modalBody = document.getElementById("modal-body");
    modalBody.innerHTML = `
        <h1>Авторизация</h1>
        <form id="login-form">
            <label for="username">Логин:</label>
            <input type="text" id="username" name="username" required>
            <label for="password">Пароль:</label>
            <input type="password" id="password" name="password" required>
            <button type="submit" class="button-submit">Войти</button>
            <div id="error-message" class="error"></div>
        </form>
    `;

    const form = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = {
            username: document.getElementById('username').value,
            password: document.getElementById('password').value,
        };

        fetch(host + '/api/v1/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
        .then((response) => response.json())
        .then((data) => {
            if (data.message === 'Неправильный логин или пароль') {
                errorMessage.textContent = 'Неправильный логин или пароль';
            } else if (data.token) {
                document.cookie = "token=" + data.token + "; path=/; SameSite=Lax;";
                errorMessage.textContent = 'Вы успешно авторизованы';
                window.location.href = hostweb;
            }
        })
        .catch((error) => {
            errorMessage.textContent = 'Ошибка авторизации';
        });
    });

    // Обработчик клавиатурных событий для навигации
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); // Предотвращаем стандартное поведение
            form.dispatchEvent(new Event('submit')); // Отправляем форму
        }
    });


    // Обновляем видимость кнопок
    document.getElementById("switch-to-register").style.display = "block";
    document.getElementById("switch-to-login").style.display = "none";
}

function loadRegisterForm() {
    const modalBody = document.getElementById("modal-body");
    modalBody.innerHTML = `
        <h1>Регистрация</h1>
        <form id="register-form">
            <label for="reg-username">Логин:</label>
            <input type="text" id="reg-username" name="username" required>
            <label for="reg-password">Пароль:</label>
            <input type="password" id="reg-password" name="password" required>
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required>
            <button type="submit" class="button-submit">Зарегистрироваться</button>
            <div id="error-message" class="error"></div>
        </form>
    `;

    const form = document.getElementById('register-form');
    const errorMessage = document.getElementById('error-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = {
            username: document.getElementById('reg-username').value,
            password: document.getElementById('reg-password').value,
            email: document.getElementById('email').value,
        };

        fetch(host + '/api/v1/auth/reg', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
        .then((response) => response.json())
        .then((data) => {
            if (data.message === 'Логин или почта уже используется') {
                               errorMessage.textContent = 'Логин или почта уже используется';
            } else if (data.message === 'Слабый пароль') {
                errorMessage.textContent = 'Пароль должен быть не менее 8 символов в длину и содержать хотя бы одну букву в верхнем и нижнем регистре, одну цифру и один специальный символ';
            } else if (data.message === 'Вы успешно зарегистрированы') {
                errorMessage.textContent = 'Вы успешно зарегистрированы';
                // Закрыть модальное окно или переключиться на форму входа
                setTimeout(() => {
                    closeModal();
                }, 2000); // Закрыть через 2 секунды
            }
        })
        .catch((error) => {
            errorMessage.textContent = 'Ошибка регистрации';
        });
    });


    // Обработчик клавиатурных событий для навигации
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); // Предотвращаем стандартное поведение
            form.dispatchEvent(new Event('submit')); // Отправляем форму
        }
    });

    // Обновляем видимость кнопок
    document.getElementById("switch-to-register").style.display = "none";
    document.getElementById("switch-to-login").style.display = "block";
}



// Функция для переключения на форму регистрации
function switchToRegister() {
    loadRegisterForm();
}

// Функция для переключения на форму входа
function switchToLogin() {
    loadLoginForm();
}

// Функция для проверки наличия куки и срока действия токена
async function checkAuth() {
    const token = getCookie('token'); // Получаем куки с токеном
    const authButton = document.getElementById('auth-button');

    if (token) {
        // Если токен существует, проверяем его срок действия
        try {
            const response = await fetch(host + '/api/v1/protected', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                credentials: 'include' // Включаем куки
            });

            if (response.ok) {
                // Если токен действителен, меняем текст кнопки на "Выйти"
                authButton.innerHTML = '<i class="fas fa-user-slash"></i> Выйти';
            } else {
                // Если токен недействителен или срок действия истек
                const data = await response.json();
                if (data.message === "Срок действия токена истек") {

                    // Удаляем токен из куки
                   document.cookie = "token=; Max-Age=0; path=/; SameSite=Lax;"; // Удаляем токен
                }
                // Меняем текст кнопки на "Войти"
                authButton.innerHTML = '<i class="fas fa-user"></i> Войти';
            }
        } catch (error) {
            console.error('Ошибка при проверке токена:', error);
            // В случае ошибки также меняем текст кнопки на "Войти"
            authButton.innerHTML = '<i class="fas fa-user"></i> Войти';
        }
    } else {
        // Если токена нет, оставляем текст "Войти"
        authButton.innerHTML = '<i class="fas fa-user"></i> Войти';
    }
}

// Функция для получения значения куки по имени
function getCookie(name) {
    const value = `; ${document.cookie}`; // Добавляем `; ` в начало для корректного поиска
    const parts = value.split(`; ${name}=`); // Разделяем по имени куки
    if (parts.length === 2) {
        const cookieValue = parts.pop().split(';').shift(); // Извлекаем значение куки
        console.log(`Кука "${name}":`, cookieValue); // Логируем значение куки
        return cookieValue; // Возвращаем значение куки
    }
    console.log(`Кука "${name}" не найдена.`); // Логируем, если кука не найдена
    return null; // Если кука не найдена, возвращаем null
}

// Обработчик клика по кнопке авторизации
function handleAuthButtonClick() {
    const token = getCookie('token'); // Получаем токен из куки
    console.log('Текущий токен:', token); // Логируем текущий токен

    if (token) {
        // Если токен существует, выполняем выход
        console.log('Выход из системы'); // Логируем действие выхода
        logoutUser ();
    } else {
        // Если токена нет, открываем модальное окно для входа
        console.log('Открытие модального окна для входа'); // Логируем действие открытия модального окна
        openModal();
    }
}

// Функция для выхода
function logoutUser () {
    // Удаляем куки
    document.cookie = "token=; Max-Age=0; path=/; SameSite=Lax;";
    // Обновляем интерфейс
    checkAuth();
}

// Вызов функции проверки авторизации при загрузке страницы
window.onload = checkAuth;


// Функция для добавления фильма в закладки

async function addBookmark(filmId) {
    try {
        const cookies = document.cookie;
        let token = null;
        if (cookies) {
            const cookieArray = cookies.split('; ');
            const tokenCookie = cookieArray.find(cookie => cookie.startsWith('token='));
            if (tokenCookie) {
                token = tokenCookie.split('=')[1]; // Извлекаем токен
            }
        }

        const response = await fetch(`${host}/api/v1/user/bookmark/add/${filmId}`, {
            method: 'POST',
            credentials: 'include', // Включаем куки для авторизации
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` // Добавляем токен в заголовок
            },
        });

        if (!response.ok) {
            const errorMessage = await response.text(); // Получаем текст ошибки
            console.error('Ошибка:', errorMessage);
            alert(`Ошибка: ${errorMessage}`); // Отображаем текст ошибки
            return; // Выходим из функции, если произошла ошибка
        }

        const data = await response.json();
        alert(data.message); // Успешное добавление
    } catch (error) {
        console.error('Ошибка при добавлении закладки:', error);
        alert('Произошла ошибка при добавлении закладки.');
    }
}
