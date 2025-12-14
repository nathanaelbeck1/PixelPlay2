const searchIcon = document.querySelector('.searchIcon');
const searchBox = document.querySelector('.searchContainer');

searchIcon.addEventListener('click', () => {
    searchBox.classList.toggle('active');
    e.stopPropagation(); // empêcher que le click se propage au document
});
document.addEventListener('click', (e) => {
    // Vérifie si le click n'est pas sur la barre ni sur la loupe
    if (!searchBox.contains(e.target) && !searchIcon.contains(e.target)) {
        searchBox.classList.remove('active');
    }
});
// Empêche de fermer quand on clique sur la barre elle-même
searchBox.addEventListener('click', (e) => {
    e.stopPropagation();
});