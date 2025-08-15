const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const resultsContainer = document.getElementById('search-results');

searchButton.addEventListener('click', async () => {
    const searchTerm = searchInput.value.trim();
    console.log(`Searching for: ${searchTerm}`);
    try {
        const buttonUrl1 = `/api/v1/user/search?name=${searchTerm}`; // Пример URL для следующей страницы
		lvl=3;
		currentPage = 1;
		pageOld = 0;
        loadNextPage(buttonUrl1, 1); // Вызываем функцию loadNextPage


		namec = "Результаты поиска";



	    } catch (error) {
        console.error('Ошибка:', error);
        }
});
