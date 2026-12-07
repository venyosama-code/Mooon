// ⚙️ إعدادات التخصيص (عدّل هنا براحتك)
const SECRET_PASS = "1472011"; // <-- ضع كلمة السر التي يعرفها صاحبك هنا
const FRIEND_MESSAGE ="I LOVE YOU ";
// التحقق من كلمة السر عند الضغط على زر دخول أو Enter
document.getElementById("password-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
            checkPassword();
                }
                });

                function checkPassword() {
                    const input = document.getElementById("password-input").value;
                        const errorMsg = document.getElementById("error-msg");

                            if (input === SECRET_PASS) {
                                    errorMsg.textContent = "";
                                            switchScreen("login-screen", "loading-screen");
                                                    startFakeLoading();
                                                        } else {
                                                                errorMsg.textContent = "❌ خطأ في الوصول (Access Denied): كلمة السر غير صحيحة!";
                                                                    }
                                                                    }

                                                                    // دالة الانتقال بين الشاشات
                                                                    function switchScreen(hideId, showId) {
                                                                        document.getElementById(hideId).classList.remove("active");
                                                                            document.getElementById(showId).classList.add("active");
                                                                            }

                                                                            // شاشة التحميل الوهمية
                                                                            function startFakeLoading() {
                                                                                let progress = 0;
                                                                                    const fill = document.getElementById("progress-fill");
                                                                                        const status = document.getElementById("loading-status");

                                                                                            const interval = setInterval(() => {
                                                                                                    progress += 5;
                                                                                                            fill.style.width = progress + "%";
                                                                                                                    status.textContent = `جاري فك التشفير... ${progress}%`;

                                                                                                                            if (progress >= 100) {
                                                                                                                                        clearInterval(interval);
                                                                                                                                                    setTimeout(() => {
                                                                                                                                                                    switchScreen("loading-screen", "slide-1");
                                                                                                                                                                                }, 500);
                                                                                                                                                                                        }
                                                                                                                                                                                            }, 100);
                                                                                                                                                                                            }

                                                                                                                                                                                            // التنقل بين الشرائح وتفعيل الكتابة التلقائية والاحتفال
                                                                                                                                                                                            let isTyped = false;
                                                                                                                                                                                            function nextSlide(currentId, nextId) {
                                                                                                                                                                                                switchScreen(currentId, nextId);

                                                                                                                                                                                                    if (nextId === "slide-2" && !isTyped) {
                                                                                                                                                                                                            isTyped = true;
                                                                                                                                                                                                                    typeWriterEffect(FRIEND_MESSAGE, "typewriter-text", 45);
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                            if (nextId === "slide-3") {
                                                                                                                                                                                                                                    triggerConfetti();
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        // تأثير الآلة الكاتبة للرسالة
                                                                                                                                                                                                                                        function typeWriterEffect(text, elementId, speed) {
                                                                                                                                                                                                                                            let i = 0;
                                                                                                                                                                                                                                                const element = document.getElementById(elementId);
                                                                                                                                                                                                                                                    element.innerHTML = "";

                                                                                                                                                                                                                                                        function type() {
                                                                                                                                                                                                                                                                if (i < text.length) {
                                                                                                                                                                                                                                                                            element.innerHTML += text.charAt(i);
                                                                                                                                                                                                                                                                                        i++;
                                                                                                                                                                                                                                                                                                    setTimeout(type, speed);
                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                    type();
                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                    // إطلاق القصاصات الملونة
                                                                                                                                                                                                                                                                                                                    function triggerConfetti() {
                                                                                                                                                                                                                                                                                                                        confetti({
                                                                                                                                                                                                                                                                                                                                particleCount: 120,
                                                                                                                                                                                                                                                                                                                                        spread: 80,
                                                                                                                                                                                                                                                                                                                                                origin: { y: 0.6 }
                                                                                                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                                                                                    