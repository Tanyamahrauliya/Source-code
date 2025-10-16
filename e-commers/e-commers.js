  function openNav() {
    document.getElementById("sidenav").style.width = "250px";
    document.getElementById("sidenav").style.marginLeft = "250px";
    document.getElementById("openBtn").style.opacity = "0%";
    document.getElementById("shop").style.opacity = "0%";

  }

  function closeNav() {
    document.getElementById("sidenav").style.width = "0px";
    document.getElementById("sidenav").style.marginLeft = "400px";
    document.getElementById("shop").style.opacity = "100%";
    document.getElementById("openBtn").style.opacity = "100%";
  }

    const  headerEL = document.querySelector('.header');
    window.addEventListener('scroll',()=> {
        if(window.scrollY > 50){
            headerEL.classList.add('header-scrolled');
        }
        else if(window.scrollY <= 50){
            headerEL.classList.remove('header-scrolled');
        }
    })