

    let btn = document.getElementById("toggleBtn");
    let darkMode = false; // الحالة الافتراضية

    function toggleBtn(){
        darkMode = !darkMode; // قلب الحالة
        
        if (darkMode) {
            document.body.classList.add("dark"); // فعل الوضع الداكن
            btn.textContent = "تفعيل الوضع الفاتح"; // غير نص الزر
        } else {
            document.body.classList.remove("dark"); // ألغِ الوضع الداكن
            btn.textContent = "تفعيل الوضع الداكن"; // غير نص الزر
        }
    };
    btn.addEventListener("click", toggleBtn)