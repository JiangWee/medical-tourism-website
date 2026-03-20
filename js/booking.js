// ========================================
// Booking Form JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');

    // API配置 - 使用Railway后端API
    const API_URL = 'https://gift-shop-backend-production.up.railway.app/api/medical-inquiry';

    // 表单提交处理
    if (bookingForm) {
        bookingForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // 验证表单
            if (!validateForm()) {
                return;
            }

            // 收集表单数据
            const formData = collectFormData();

            // 显示加载状态
            setLoadingState(true);

            try {
                // 发送API请求
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    // 显示成功消息
                    showSuccess();
                } else {
                    // 显示错误消息
                    showError(result.message || 'Failed to submit form. Please try again.');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                // 如果是开发环境，可能没有后端，显示成功模拟
                if (isDevelopment()) {
                    console.log('Development mode: Simulating success');
                    showSuccess();
                } else {
                    showError('Network error. Please check your connection and try again.');
                }
            } finally {
                setLoadingState(false);
            }
        });
    }

    // 验证表单
    function validateForm() {
        const requiredFields = [
            'firstName', 'lastName', 'email', 'phone', 'country', 'serviceType'
        ];
        
        let isValid = true;

        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && !field.value.trim()) {
                field.classList.add('error');
                isValid = false;
            } else if (field) {
                field.classList.remove('error');
            }
        });

        // 验证邮箱格式
        const emailField = document.getElementById('email');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                emailField.classList.add('error');
                isValid = false;
            }
        }

        return isValid;
    }

    // 收集表单数据
    function collectFormData() {
        const formData = new FormData(bookingForm);
        
        // 处理复选框
        const conditions = [];
        document.querySelectorAll('input[name="conditions"]:checked').forEach(checkbox => {
            conditions.push(checkbox.value);
        });

        return {
            // Personal Information
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            country: formData.get('country'),
            dateOfBirth: formData.get('dateOfBirth'),
            
            // Medical Information
            serviceType: formData.get('serviceType'),
            conditions: conditions,
            medicalHistory: formData.get('medicalHistory'),
            
            // Travel Preferences
            preferredDate: formData.get('preferredDate'),
            duration: formData.get('duration'),
            groupSize: formData.get('groupSize'),
            accommodation: formData.get('accommodation'),
            specialRequests: formData.get('specialRequests'),
            
            // Metadata
            submittedAt: new Date().toISOString(),
            language: 'en'
        };
    }

    // 设置加载状态
    function setLoadingState(isLoading) {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        if (isLoading) {
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline-flex';
        } else {
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    }

    // 显示成功消息
    function showSuccess() {
        bookingForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // 滚动到成功消息
        successMessage.scrollIntoView({ behavior: 'smooth' });
    }

    // 显示错误消息
    function showError(message) {
        const errorText = errorMessage.querySelector('p');
        if (errorText) {
            errorText.textContent = message;
        }
        errorMessage.style.display = 'block';
        
        // 滚动到错误消息
        errorMessage.scrollIntoView({ behavior: 'smooth' });
        
        // 5秒后隐藏错误消息
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    }

    // 检查是否为开发环境
    function isDevelopment() {
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1' ||
               window.location.protocol === 'file:';
    }

    // 清除错误状态（当用户输入时）
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('input', function() {
            this.classList.remove('error');
        });
    });
});
