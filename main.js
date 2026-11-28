/* ==============================
   Login and Registration Popup
============================== */

const authModal = document.getElementById("authModal");
const loginOverlay = document.getElementById("loginOverlay");

const openLogin = document.getElementById("openLogin");
const closeLogin = document.getElementById("closeLogin");

const switchToRegister = document.querySelector(".switch-to-register");
const switchToLogin = document.querySelector(".switch-to-login");

function openAuthModal() {
    if (!authModal || !loginOverlay) return;

    authModal.classList.add("active-popup");
    loginOverlay.classList.add("active-popup");
    authModal.classList.remove("active");
    document.body.style.overflow = "hidden";
}

function closeAuthModal() {
    if (!authModal || !loginOverlay) return;

    authModal.classList.remove("active-popup", "active");
    loginOverlay.classList.remove("active-popup");
    document.body.style.overflow = "";
}

openLogin?.addEventListener("click", openAuthModal);
closeLogin?.addEventListener("click", closeAuthModal);
loginOverlay?.addEventListener("click", closeAuthModal);

switchToRegister?.addEventListener("click", function () {
    authModal?.classList.add("active");
});

switchToLogin?.addEventListener("click", function () {
    authModal?.classList.remove("active");
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeAuthModal();
    }
});

/* ==============================
   Current Year
============================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* ==============================
   Login Form
============================== */

const loginForm = document.getElementById("loginForm");

loginForm?.addEventListener("submit", function (event) {
    event.preventDefault();

    alert(document.documentElement.lang === "en" ? "This is a demo interface. Real login requires an authentication system." : "هذه واجهة تجريبية. تسجيل الدخول الحقيقي يحتاج إلى ربط نظام مصادقة.");
});

/* ==============================
   Create Account Form
============================== */

const createAccountForm = document.getElementById("createAccountForm");

createAccountForm?.addEventListener("submit", function (event) {
    event.preventDefault();

    alert(document.documentElement.lang === "en" ? "This is a demo interface. Creating a real account requires connecting a database or authentication service." : "هذه واجهة تجريبية. إنشاء الحساب الحقيقي يحتاج إلى ربط قاعدة بيانات أو خدمة مصادقة.");
});

/* ==============================
   Student Registration
============================== */

const studentName = document.getElementById("studentName");
const registrationForm = studentName?.closest("form");

if (registrationForm) {

    const interestCheckboxes = registrationForm.querySelectorAll(
        'input[type="checkbox"]:not(#acceptTerms)'
    );

    const registrationMessage = document.getElementById("registrationMessage");

    // منع اختيار أكثر من ثلاثة اهتمامات
    interestCheckboxes.forEach(function (checkbox) {

        checkbox.addEventListener("change", function () {

            const selectedInterests = registrationForm.querySelectorAll(
                'input[type="checkbox"]:not(#acceptTerms):checked'
            );

            if (selectedInterests.length > 3) {
                checkbox.checked = false;

                if (registrationMessage) {
                    registrationMessage.textContent =
                        document.documentElement.lang === "en" ? "You can select up to three interests." : "يمكنك اختيار ثلاثة اهتمامات فقط.";
                    registrationMessage.style.color = "#c0392b";
                }
            } else if (registrationMessage) {
                registrationMessage.textContent = "";
            }
        });
    });

    // التحقق من نموذج التسجيل
    registrationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedInterests = registrationForm.querySelectorAll(
            'input[type="checkbox"]:not(#acceptTerms):checked'
        );

        if (selectedInterests.length > 3) {
            if (registrationMessage) {
                registrationMessage.textContent =
                    document.documentElement.lang === "en" ? "You cannot select more than three interests." : "لا يمكنك اختيار أكثر من ثلاثة اهتمامات.";
                registrationMessage.style.color = "#c0392b";
            }
            return;
        }

        if (!registrationForm.checkValidity()) {
            registrationForm.reportValidity();
            return;
        }

        if (registrationMessage) {
            registrationMessage.textContent =
                document.documentElement.lang === "en" ? "Your information has been validated successfully. This is a demo form; your submission has not been sent or saved." : "تم التحقق من البيانات بنجاح. النموذج تجريبي ولم يتم إرسال الطلب أو حفظه.";
            registrationMessage.style.color = "#426987";
        }
    });
}


/* ==============================
   Arabic / English Language System
============================== */

(function () {
    const languageToggle = document.getElementById("languageToggle");

    let currentLanguage = "ar";

    try {
        const savedLanguage = localStorage.getItem("schoolLanguage");

        if (savedLanguage === "ar" || savedLanguage === "en") {
            currentLanguage = savedLanguage;
        }
    } catch (error) {
        currentLanguage = "ar";
    }

    function applyLanguage(language) {
        currentLanguage = language === "en" ? "en" : "ar";

        document.documentElement.lang = currentLanguage;
        document.documentElement.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";

        document.body.classList.toggle(
            "english-mode",
            currentLanguage === "en"
        );

        document.querySelectorAll("[data-ar][data-en]").forEach(function (element) {
            element.textContent = element.getAttribute(
                currentLanguage === "ar" ? "data-ar" : "data-en"
            );
        });

        document.querySelectorAll("[data-ar-placeholder][data-en-placeholder]").forEach(function (element) {
            element.placeholder = element.getAttribute(
                currentLanguage === "ar"
                    ? "data-ar-placeholder"
                    : "data-en-placeholder"
            );
        });

        document.querySelectorAll("[data-ar-alt][data-en-alt]").forEach(function (element) {
            element.alt = element.getAttribute(
                currentLanguage === "ar" ? "data-ar-alt" : "data-en-alt"
            );
        });

        document.querySelectorAll("[data-ar-aria-label][data-en-aria-label]").forEach(function (element) {
            element.setAttribute(
                "aria-label",
                element.getAttribute(
                    currentLanguage === "ar"
                        ? "data-ar-aria-label"
                        : "data-en-aria-label"
                )
            );
        });

        document.querySelectorAll("title[data-ar][data-en]").forEach(function (element) {
            document.title = element.getAttribute(
                currentLanguage === "ar" ? "data-ar" : "data-en"
            );
        });

        document.querySelectorAll('meta[name="description"][data-ar][data-en]').forEach(function (element) {
            element.setAttribute(
                "content",
                element.getAttribute(
                    currentLanguage === "ar" ? "data-ar" : "data-en"
                )
            );
        });

        if (languageToggle) {
            languageToggle.textContent =
                currentLanguage === "ar" ? "EN" : "AR";

            languageToggle.setAttribute(
                "aria-label",
                currentLanguage === "ar"
                    ? "Switch to English"
                    : "التبديل إلى العربية"
            );
        }

        try {
            localStorage.setItem("schoolLanguage", currentLanguage);
        } catch (error) {
            // يستمر تبديل اللغة حتى إذا تعذر الحفظ في المتصفح.
        }
    }

    languageToggle?.addEventListener("click", function () {
        applyLanguage(currentLanguage === "ar" ? "en" : "ar");
    });

    applyLanguage(currentLanguage);
})();
