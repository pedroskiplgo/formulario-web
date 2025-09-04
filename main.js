document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validación de campos
            let isValid = true;
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Limpiar errores previos
            document.getElementById('nameError').textContent = '';
            document.getElementById('emailError').textContent = '';
            document.getElementById('subjectError').textContent = '';
            document.getElementById('messageError').textContent = '';
            
            // Validar nombre
            if (name === '') {
                document.getElementById('nameError').textContent = 'Por favor ingresa tu nombre';
                isValid = false;
            }
            
            // Validar email
            if (email === '') {
                document.getElementById('emailError').textContent = 'Por favor ingresa tu correo electrónico';
                isValid = false;
            } else if (!isValidEmail(email)) {
                document.getElementById('emailError').textContent = 'Ingresa un correo electrónico válido';
                isValid = false;
            }

            // validar numero de telefono
            const phone = document.getElementById('phone').value.trim();
            if (phone !== '' && !/^\d{7,15}$/.test(phone)) {
                document.getElementById('phoneError').textContent = 'Ingresa un número de teléfono válido (7 a 15 dígitos)';
                isValid = false;
            }
            
            // Validar asunto
            if (subject === '') {
                document.getElementById('subjectError').textContent = 'Por favor ingresa el asunto';
                isValid = false;
            }
            
            // Validar mensaje
            if (message === '') {
                document.getElementById('messageError').textContent = 'Por favor escribe tu mensaje';
                isValid = false;
            }
            
            if (!isValid) {
                return;
            }
            
            // Enviar datos (simulación)
            showLoadingState();
            
            // Simulación de envío a servidor
            // EN UN CASO REAL, AQUÍ SE HARÍA UNA PETICIÓN AJAX:

            
            // fetch('api/contact', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({
            //         name,
            //         email,
            //         phone: document.getElementById('phone').value.trim(),
            //         subject,
            //         message
            //     })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     hideLoadingState();
            //     if (data.success) {
            //         showSuccess();
            //         document.getElementById('contactForm').reset();
            //     } else {
            //         showError();
            //     }
            // })
            // .catch(error => {
            //     hideLoadingState();
            //     showError();
            // });
            
            // Simulamos que el envío fue exitoso después de 1.5 segundos
            setTimeout(() => {
                hideLoadingState();
                showSuccess();
                document.getElementById('contactForm').reset();
                
                // En un caso real, aquí podrías redirigir o mostrar un mensaje de éxito
                console.log('Datos para enviar a la base de datos:', {
                    name,
                    email,
                    phone: document.getElementById('phone').value.trim(),
                    subject,
                    message
                });
            }, 1500);
        });
        
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        function showLoadingState() {
            const btn = document.querySelector('.submit-btn');
            btn.disabled = true;
            btn.textContent = 'Enviando...';
        }
        
        function hideLoadingState() {
            const btn = document.querySelector('.submit-btn');
            btn.disabled = false;
            btn.textContent = 'Enviar Mensaje';
        }
        
        function showSuccess() {
            document.getElementById('successMessage').style.display = 'block';
            document.getElementById('errorMessage').style.display = 'none';
        }
        
        function showError() {
            document.getElementById('successMessage').style.display = 'none';
            document.getElementById('errorMessage').style.display = 'block';
        }
