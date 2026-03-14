function openMenu() {
    var NavBar = document.getElementsByTagName('nav')[0];
    var Menu = document.getElementById('MenuContainer');
    var MenuIcon = document.getElementById('MenuIcon');
    var CloseIcon = document.getElementById('CloseIcon');

    NavBar.classList.toggle('Open');
    Menu.classList.toggle('Open');
    MenuIcon.classList.toggle('Open');
    CloseIcon.classList.toggle('Open');
}