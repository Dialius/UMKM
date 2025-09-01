function populateDates() {
            const daySelect = document.getElementById('day');
            const monthSelect = document.getElementById('month');
            const yearSelect = document.getElementById('year');

            // Days
            for (let i = 1; i <= 31; i++) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i;
                daySelect.appendChild(option);
            }

            // Months
            const months = [
                'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
            ];
            months.forEach((month, index) => {
                const option = document.createElement('option');
                option.value = index + 1;
                option.textContent = month;
                monthSelect.appendChild(option);
            });

            // Years (from current year down to 100 years ago)
            const currentYear = new Date().getFullYear();
            for (let i = currentYear; i >= currentYear - 100; i--) {
                const option = document.createElement('option');
                option.value = i;
                option.textContent = i;
                yearSelect.appendChild(option);
            }
        }

        // Gender selection
        document.querySelectorAll('.gender-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('.gender-option').forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                checkFormValidity();
            });
        });

        // Show error message
        function showError(message) {
            const errorDiv = document.getElementById('error-message');
            const successDiv = document.getElementById('success-message');
            
            successDiv.style.display = 'none';
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            
            setTimeout(() => {
                errorDiv.style.display = 'none';
            }, 5000);
        }

        // Show success message
        function showSuccess(message) {
            const errorDiv = document.getElementById('error-message');
            const successDiv = document.getElementById('success-message');
            
            errorDiv.style.display = 'none';
            successDiv.textContent = message;
            successDiv.style.display = 'block';
            
            setTimeout(() => {
                successDiv.style.display = 'none';
            }, 3000);
        }

        // Check form validity
        function checkFormValidity() {
            const day = document.getElementById('day').value;
            const month = document.getElementById('month').value;
            const year = document.getElementById('year').value;
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const registerBtn = document.getElementById('registerBtn');

            const isValid = day && month && year && username.trim() && password.length >= 8;
            
            registerBtn.disabled = !isValid;
            if (isValid) {
                registerBtn.classList.add('valid');
            } else {
                registerBtn.classList.remove('valid');
            }
        }

        // Add event listeners for form validation
        document.querySelectorAll('input, select').forEach(element => {
            element.addEventListener('input', checkFormValidity);
            element.addEventListener('change', checkFormValidity);
        });

        // Form submission
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const day = document.getElementById('day').value;
            const month = document.getElementById('month').value;
            const year = document.getElementById('year').value;
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const selectedGender = document.querySelector('.gender-option.selected');
            const registerBtn = document.getElementById('registerBtn');

            // Validation
            if (!day || !month || !year) {
                showError('Mohon pilih tanggal lahir yang lengkap!');
                return;
            }

            if (!username) {
                showError('Mohon masukkan nama pengguna!');
                return;
            }

            if (username.length < 3) {
                showError('Nama pengguna harus minimal 3 karakter!');
                return;
            }

            if (password.length < 8) {
                showError('Password harus minimal 8 karakter!');
                return;
            }

            // Check age (must be at least 13)
            const birthDate = new Date(year, month - 1, day);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }

            if (age < 13) {
                showError('Anda harus berusia minimal 13 tahun untuk mendaftar!');
                return;
            }

            // Show loading state
            registerBtn.textContent = 'Mendaftar...';
            registerBtn.disabled = true;

            // Simulate registration process
            setTimeout(() => {
                const userData = {
                    birthDate: `${day}/${month}/${year}`,
                    username: username,
                    password: password,
                    gender: selectedGender ? selectedGender.dataset.gender : null,
                    age: age
                };

                console.log('User Data:', userData);
                showSuccess('Pendaftaran berhasil! Selamat datang di Roblox!');
                
                setTimeout(() => {
                    alert('Akun berhasil dibuat!\nUsername: ' + username + '\nAnda akan dialihkan ke halaman login.');
                    // In real app, redirect to login or dashboard
                    // window.location.href = '/login';
                }, 1500);

                registerBtn.textContent = 'Daftar';
                checkFormValidity();
            }, 2000);
        });

        // Terms and Privacy functions
        function showTerms() {
            alert('Ketentuan Penggunaan akan ditampilkan di sini.');
        }

        function showPrivacy() {
            alert('Kebijakan Privasi akan ditampilkan di sini.');
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            populateDates();
            checkFormValidity();
        });

        // Console info
        console.log('🎮 Form Pendaftaran Roblox Style');
        console.log('✅ Fitur: Validasi umur, username, password');
        console.log('🎂 Minimal umur: 13 tahun');
        console.log('🔐 Minimal password: 8 karakter');