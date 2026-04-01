document.addEventListener('DOMContentLoaded', () => {
            const appState = {
                isLoggedIn: sessionStorage.getItem('isLoggedIn') === 'true',
                userName: sessionStorage.getItem('userName') || '',
                isFirstVisit: !sessionStorage.getItem('hasVisited')
            };

            const btnLogin = document.getElementById('btnLogin');
            const btnSignup = document.getElementById('btnSignup');
            const btnCtaSignup = document.getElementById('btnCtaSignup');
            const btnLogout = document.getElementById('btnLogout');
            const loginModal = document.getElementById('loginModal');
            const signupModal = document.getElementById('signupModal');
            const closeLogin = document.getElementById('closeLogin');
            const closeSignup = document.getElementById('closeSignup');
            const switchToSignup = document.getElementById('switchToSignup');
            const switchToLogin = document.getElementById('switchToLogin');
            const loginForm = document.getElementById('loginForm');
            const signupForm = document.getElementById('signupForm');
            const uploadBox = document.getElementById('uploadBox');
            const fileInput = document.getElementById('fileInput');
            const previewContainer = document.getElementById('previewContainer');
            const imagePreview = document.getElementById('imagePreview');
            const btnAnalyze = document.getElementById('btnAnalyze');
            const btnRemove = document.getElementById('btnRemove');
            const overlay = document.getElementById('overlay');
            const successPopup = document.getElementById('successPopup');
            const successTitle = document.getElementById('successTitle');
            const successMessage = document.getElementById('successMessage');
            const navButtons = document.getElementById('navButtons');
            const userInfo = document.getElementById('userInfo');
            const userNameDisplay = document.getElementById('userName');

            function initApp() {
                if (appState.isFirstVisit) {
                    sessionStorage.setItem('hasVisited', 'true');
                    setTimeout(() => {
                        openModal(signupModal);
                    }, 800);
                } else if (appState.isLoggedIn) {
                    updateNavbar();
                }
            }

            function updateNavbar() {
                if (appState.isLoggedIn) {
                    navButtons.style.display = 'none';
                    userInfo.style.display = 'flex';
                    userNameDisplay.textContent = `Hello, ${appState.userName}!`;
                } else {
                    navButtons.style.display = 'flex';
                    userInfo.style.display = 'none';
                }
            }

            function generateOtp(len = 4) {
                let otp = '';
                for (let i = 0; i < len; i++) otp += Math.floor(Math.random() * 10);
                return otp;
            }

            function maskContact(contact) {
                if (!contact) return '';
                const trimmed = contact.trim();
                if (/@/.test(trimmed)) {
                    const [user, domain] = trimmed.split('@');
                    return (user.slice(0, 2) + '***@' + domain);
                }
                return trimmed.slice(0, 3) + '***' + trimmed.slice(-2);
            }

            function askOtpWithPrompt(contact, actionType, userName = '') {
                const otp = generateOtp(4);
                console.log(`🔐 OTP for ${contact}: ${otp}`);
                alert(`OTP sent to ${maskContact(contact)}\n\n(Demo OTP: ${otp})`);

                const entered = prompt(`${actionType} Verification\n\nEnter 4-digit OTP sent to ${maskContact(contact)}:`);

                if (entered === null) {
                    alert('OTP verification cancelled.');
                    return false;
                }

                if (entered.trim() === otp) {
                    if (actionType === 'Signup') {
                        appState.isLoggedIn = true;
                        appState.userName = userName;
                        sessionStorage.setItem('isLoggedIn', 'true');
                        sessionStorage.setItem('userName', userName);
                        showSuccessPopup('Signup Successful! 🎊', `Welcome ${userName}!`, '🎉');
                    } else {
                        appState.isLoggedIn = true;
                        appState.userName = contact.split('@')[0] || contact;
                        sessionStorage.setItem('isLoggedIn', 'true');
                        sessionStorage.setItem('userName', appState.userName);
                        showSuccessPopup('Login Successful! ✅', 'Welcome back!', '👋');
                    }
                    updateNavbar();
                    return true;
                } else {
                    alert('❌ Wrong OTP. Try again.');
                    return false;
                }
            }

            function showSuccessPopup(title, message, icon = '✨') {
                successTitle.textContent = title;
                successMessage.textContent = message;
                document.querySelector('.success-icon').textContent = icon;
                overlay.classList.add('show');
                successPopup.classList.add('show');
                setTimeout(() => hideSuccessPopup(), 3000);
            }

            function hideSuccessPopup() {
                overlay.classList.remove('show');
                successPopup.classList.remove('show');
            }

            function openModal(modal) {
                if (modal) modal.classList.add('show');
            }

            function closeModal(modal) {
                if (modal) modal.classList.remove('show');
            }

            btnLogin.addEventListener('click', () => openModal(loginModal));
            btnSignup.addEventListener('click', () => openModal(signupModal));
            btnCtaSignup.addEventListener('click', () => openModal(signupModal));
            closeLogin.addEventListener('click', () => closeModal(loginModal));
            closeSignup.addEventListener('click', () => closeModal(signupModal));

            switchToSignup.addEventListener('click', () => {
                closeModal(loginModal);
                openModal(signupModal);
            });

            switchToLogin.addEventListener('click', () => {
                closeModal(signupModal);
                openModal(loginModal);
            });

            btnLogout.addEventListener('click', () => {
                appState.isLoggedIn = false;
                appState.userName = '';
                sessionStorage.removeItem('isLoggedIn');
                sessionStorage.removeItem('userName');
                updateNavbar();
                showSuccessPopup('Logged Out', 'Goodbye!', '👋');
            });

            window.addEventListener('click', (e) => {
                if (e.target === loginModal) closeModal(loginModal);
                if (e.target === signupModal) closeModal(signupModal);
            });

            overlay.addEventListener('click', hideSuccessPopup);

            loginForm.addEventListener('submit', (ev) => {
                ev.preventDefault();
                const contact = document.getElementById('login-email').value.trim();
                if (!contact) {
                    alert('Please enter email or phone.');
                    return;
                }
                closeModal(loginModal);
                const success = askOtpWithPrompt(contact, 'Login');
                if (success) loginForm.reset();
                else openModal(loginModal);
            });

            signupForm.addEventListener('submit', (ev) => {
                ev.preventDefault();
                const name = document.getElementById('signup-name').value.trim();
                const contact = document.getElementById('signup-email').value.trim();
                if (!name || !contact) {
                    alert('Please fill all fields.');
                    return;
                }
                closeModal(signupModal);
                const success = askOtpWithPrompt(contact, 'Signup', name);
                if (success) signupForm.reset();
                else openModal(signupModal);
            });

            uploadBox.addEventListener('click', () => fileInput.click());

            fileInput.addEventListener('change', (event) => {
                const file = event.target.files[0];
                if (!file) return;
                if (file.size > 10 * 1024 * 1024) {
                    alert('File must be under 10MB');
                    return;
                }
                if (!file.type.match('image.*')) {
                    alert('Please upload an image');
                    return;
                }
                const reader = new FileReader();
                reader.onload = (e) => {
                    imagePreview.src = e.target.result;
                    uploadBox.style.display = 'none';
                    previewContainer.style.display = 'block';
                };
                reader.readAsDataURL(file);
            });

            btnRemove.addEventListener('click', () => {
                fileInput.value = '';
                uploadBox.style.display = 'block';
                previewContainer.style.display = 'none';
            });

            btnAnalyze.addEventListener('click', async () => {
                if (!fileInput.files || fileInput.files.length === 0) {
                    showSuccessPopup('No image', 'Please upload an image first.', '⚠️');
                    return;
                }

                const file = fileInput.files[0];

                // UI feedback
                btnAnalyze.disabled = true;
                btnAnalyze.textContent = 'Analyzing...';

                try {
                    const form = new FormData();
                    form.append('image', file, file.name);

                    const resp = await fetch('http://127.0.0.1:5000/predict', {
                        method: 'POST',
                        body: form
                    });

                    if (!resp.ok) {
                        const text = await resp.text();
                        console.error('Server error:', resp.status, text);
                        showSuccessPopup('Server error', `Status ${resp.status}`, '⚠️');
                        return;
                    }

                    const json = await resp.json();
                    const prediction = json.prediction || 'Unknown';
                    showSuccessPopup('Result', `Prediction: ${prediction}`, '✨');

                } catch (err) {
                    console.error('Network error:', err);
                    showSuccessPopup('Network error', 'Could not contact the backend. Is it running?', '⚠️');
                } finally {
                    btnAnalyze.disabled = false;
                    btnAnalyze.textContent = 'Analyze Image';
                }
            });


            uploadBox.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadBox.style.background = '#eef0ff';
                uploadBox.style.borderColor = '#764ba2';
            });

            uploadBox.addEventListener('dragleave', () => {
                uploadBox.style.background = '#f8f9ff';
                uploadBox.style.borderColor = '#667eea';
            });

            uploadBox.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadBox.style.background = '#f8f9ff';
                uploadBox.style.borderColor = '#667eea';
                const file = e.dataTransfer.files[0];
                if (file) {
                    const dataTransfer = new DataTransfer();
                    dataTransfer.items.add(file);
                    fileInput.files = dataTransfer.files;
                    fileInput.dispatchEvent(new Event('change'));
                }
            });

            initApp();
        });