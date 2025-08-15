

window.initButtons1 = function() {
const topButtons = document.querySelectorAll('.sidebar-top button');
const leftButtons = document.querySelectorAll('.sidebar-left button');
const posterButtonsPrev = document.querySelectorAll('.poster-button-prev');
const posterButtonsNext = document.querySelectorAll('.poster-button-next');
const cardButtons = document.querySelectorAll('.card-button');


            let z = 1;




topButtons.forEach((button, index) => {
    button.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            topButtons[(index - 1 + topButtons.length) % topButtons.length].focus();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            topButtons[(index + 1) % topButtons.length].focus();
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            leftButtons[0].focus();
        }
    });
});


leftButtons.forEach((button, index) => {
    button.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowUp') {
            if (index === 0) {
                event.preventDefault();
                topButtons[0].focus();
            } else {
                event.preventDefault();
                leftButtons[(index - 1 + leftButtons.length) % leftButtons.length].focus();
            }
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            leftButtons[(index + 1) % leftButtons.length].focus();
         loadNextPage(currentPage); //Подгрузка категорий через url


            console.log("левый сайдбар вниз кнопка 1 раз нажатие = " + z++);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            posterButtons[0].focus();
            previousID = index % leftButtons.length;
        }
    });
});


// Обработчик событий для кнопок
posterButtons.forEach((button, index) => {
    if( i === 4){
    i = 1;
    }

    button.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            if ((index === 0) & (currentPage ===1)) {
                leftButtons[previousID].focus();
            } else {
                posterButtons[(index - 1 + posterButtons.length) % posterButtons.length].focus();
            }
            if ((index === 0) & (currentPage  > 1)) {
                pageOld = currentPage;
                currentPage--;
                loadNextPage(currentPage);
            }
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            if ((index === posterButtons.length - 1) & (pageNext != null)) {
                // Если фокус на последней карточке, загружаем следующую страницу
                pageOld = currentPage;
                currentPage++;
                loadNextPage(currentPage);
                // posterButtons[(index + 1) % posterButtons.length].focus();
                 console.log('индекс1 = ' + index + ' | posterButtons.length - 2  =' + (posterButtons.length - 2) + ' обработчик = ' + (i++) );
            } else {
                posterButtons[(index + 1) % posterButtons.length].focus();
                console.log('индекс = ' + index + ' | posterButtons.length - 2  =' + (posterButtons.length - 2) + ' обработчик = ' + (i++) );
            }
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            leftButtons[previousID].focus();
        } else if (event.key === 'Enter') {
            event.preventDefault();
            loadFilmCard(posterButtons.id);
            previousFocus =  posterButtons[index  % posterButtons.length].focus();



        }
  });
});


cardButtons.forEach((button, index) => {
    button.addEventListener('keydown', (event) => {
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
            event.preventDefault();
             player(urlPlayList);
        }

    });
});





}



