 // تابع باز کردن پنجره
        function openCustomModal(modalId) {
            document.getElementById(modalId).style.display = "block";
        }

        // تابع بستن پنجره
        function closeCustomModal(modalId) {
            document.getElementById(modalId).style.display = "none";
        }

        // بستن پنجره با کلیک روی فضای خالی بیرون کادر
        window.onclick = function(event) {
            if (event.target.classList.contains('custom-modal')) {
                event.target.style.display = "none";
            }
        }


const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitButton");

// Regex ها
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^09\d{9}$|^\+?98\d{10}$/;

// inputs
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

// =============================
// Submit
// =============================
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();

    // 1. چک فیلدهای ضروری
    if (!name || !phone || !message) {
        Swal.fire({
            icon: "warning",
            title: "فرم ناقص است",
            text: "نام، شماره تماس و پیام الزامی هستند",
            confirmButtonColor: "#7c3aed"
        });
        return;
    }

    // 2. چک شماره تلفن
    if (!phoneRegex.test(phone)) {
       Swal.fire({
    icon: "error",
    title: "شماره تلفن نامعتبر",
    text: "شماره باید 11 رقم باشد و با 09 شروع شود (مثل 09123456789)"
});
        return;
    }

    // 3. ایمیل (اختیاری)
    if (email && !emailRegex.test(email)) {
        Swal.fire({
            icon: "error",
            title: "ایمیل اشتباه است",
            text: "فرمت ایمیل صحیح نیست",
            confirmButtonColor: "#ef4444"
        });
        return;
    }

    // 4. loading
    Swal.fire({
        title: "در حال ارسال...",
        text: "لطفاً صبر کنید",
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    // 5. شبیه‌سازی ارسال
    setTimeout(() => {
        Swal.fire({
            icon: "success",
            title: "ارسال موفق 🎉",
            text: "پیام شما با موفقیت ثبت شد",
            confirmButtonColor: "#22c55e"
        });

        form.reset();
    }, 1200);
});


document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // جلوگیری از ریفرش ناگهانی برای مدیریت پیام‌ها

    let form = this;
    let formData = new FormData(form);

    fetch(form.action, {
        method: form.method,
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        if (data.trim() === "success") {
            // نمایش پیام موفقیت سبز رنگ خودتان
            document.getElementById("submitSuccessMessage").classList.remove("d-none");
            document.getElementById("submitErrorMessage").classList.add("d-none");
            form.reset(); // خالی کردن فرم بعد از ارسال
        } else {
            // نمایش پیام خطای خودتان
            document.getElementById("submitErrorMessage").classList.remove("d-none");
            document.getElementById("submitSuccessMessage").classList.add("d-none");
            console.log("خطای سرور: " . data);
        }
    })
    .catch(error => {
        document.getElementById("submitErrorMessage").classList.remove("d-none");
    });
});



    const backToTopBtn = document.getElementById('backToTopBtn');

    // ظاهر شدن دکمه موقع اسکرول
    window.addEventListener('scroll', () => {
        if (window.scrollY > 350) {
            backToTopBtn.classList.remove('d-none');
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.classList.add('d-none');
        }
    });

    // کلیک → برگشتن نرم به بالا
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // برای وقتی صفحه از اول لود می‌شه
    window.addEventListener('load', () => {
        if (window.scrollY > 350) {
            backToTopBtn.classList.remove('d-none');
            backToTopBtn.style.display = 'flex';
        }
    });
/*******************************
 * PWA Install Prompt
 *******************************/

let deferredPrompt = null;

// ثبت Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("./service-worker.js")
            .then(() => console.log("Service Worker Registered"))
            .catch(err => console.error(err));
    });
}

// وقتی مرورگر اجازه نصب داد
window.addEventListener("beforeinstallprompt", (e) => {

    e.preventDefault();

    deferredPrompt = e;

    // اگر اپ نصب شده است
    if (window.matchMedia("(display-mode: standalone)").matches) {
        return;
    }

    // اگر کمتر از 24 ساعت از رد کردن گذشته
    const lastDismiss = Number(localStorage.getItem("install-dismissed"));

    if (
        lastDismiss &&
        Date.now() - lastDismiss < 24 * 60 * 60 * 1000
    ) {
        return;
    }

    setTimeout(showInstallAlert, 1500);

});

// نمایش SweetAlert
function showInstallAlert() {

    if (!deferredPrompt) return;

    Swal.fire({

        icon: "question",

        title: "نصب اپلیکیشن",

        html: `
            <b>پارس خزر</b><br><br>
            برای دسترسی سریع‌تر و تجربه بهتر،
            اپلیکیشن را روی دستگاه خود نصب کنید.
        `,

        showCancelButton: true,

        confirmButtonText: "📲 نصب",

        cancelButtonText: "بعداً",

        confirmButtonColor: "#dc2626",

        cancelButtonColor: "#6b7280",

        allowOutsideClick: false,

        reverseButtons: true

    }).then(async (result) => {

        if (result.isConfirmed) {

            deferredPrompt.prompt();

            const { outcome } = await deferredPrompt.userChoice;

            if (outcome === "accepted") {

                console.log("User accepted install");

            } else {

                console.log("User dismissed install");

                localStorage.setItem(
                    "install-dismissed",
                    Date.now()
                );

            }

            deferredPrompt = null;

        } else {

            localStorage.setItem(
                "install-dismissed",
                Date.now()
            );

            deferredPrompt = null;

        }

    });

}

// بعد از نصب موفق
window.addEventListener("appinstalled", () => {

    console.log("PWA Installed");

    localStorage.removeItem("install-dismissed");

    deferredPrompt = null;

    Swal.fire({

        icon: "success",

        title: "🎉 نصب با موفقیت انجام شد",

        text: "از این به بعد می‌توانید برنامه را مانند یک اپلیکیشن اجرا کنید.",

        confirmButtonColor: "#22c55e"

    });

});