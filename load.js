document.addEventListener("DOMContentLoaded", () => {

    const loader = document.querySelector(".page-loader");
    const fill = document.querySelector(".loader-fill");
    const percent = document.getElementById("loaderPercent");

    let loading = false;

    document.querySelectorAll('a[href$=".html"]').forEach(link => {

        link.addEventListener("click", function(e){

            if(loading) return;

            if(this.hostname !== location.hostname || this.target){
                return;
            }

            e.preventDefault();

            loading = true;

            loader.classList.add("show");

            const url = this.href;

            let progress = 0;

            const timer = setInterval(()=>{

                // سرعت متغیر
                progress += Math.random() * 7 + 2;

                if(progress > 100)
                    progress = 100;

                fill.style.width = progress + "%";

                percent.textContent = Math.floor(progress) + "%";

                if(progress >= 100){

                    clearInterval(timer);

                    loader.classList.add("finish");

                    setTimeout(()=>{

                        window.location.href = url;

                    },250);

                }

            },35);

        });

    });

});