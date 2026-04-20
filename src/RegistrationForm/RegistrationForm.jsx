import React, { useState } from 'react';
import s from './RegistrationForm.module.css';

const RegistrationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};

        // валидация имени
        if (!formData.name.trim()) {
            newErrors.name = 'Имя обязательно для заполнения';
        }

        // валидация почты (минимум 2 символа до @ + домен почты)
        const emailRegex = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        if (!formData.email) {
            newErrors.email = 'Email обязателен';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Некорректный формат email (минимум 2 символа до @)';
        }

        // валидация пароля
        if (!formData.password) {
            newErrors.password = 'Пароль обязателен';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Пароль должен быть не короче 6 символов';
        }

        // подтрвеждение пароля
        if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = 'Пароли не совпадают';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // чтобы старница не перезагружалась
        if (validate()) {
            console.log('Данные пользователя:', formData);
            alert('Регистрация прошла успешно!');

            setFormData({ name: '', email: '', password: '', confirmPassword: '' });
            setErrors({});
        }
    };

    return (
        <div className={s.formContainer}>
            <h2>Регистрация</h2>
            <form onSubmit={handleSubmit}>
                <div className={s.field}>
                    <label>Имя:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    {errors.name && <p className={s.error}>{errors.name}</p>}
                </div>

                <div className={s.field}>
                    <label>Email:</label>
                    <input
                        type="text"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p className={s.error}>{errors.email}</p>}
                </div>

                <div className={s.field}>
                    <label>Пароль:</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    {errors.password && <p className={s.error}>{errors.password}</p>}
                </div>

                <div className={s.field}>
                    <label>Подтверждение пароля:</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                    />
                    {errors.confirmPassword && (
                        <p className={s.error}>{errors.confirmPassword}</p>
                    )}
                </div>

                <button type="submit" className={s.submitBtn}>
                    Зарегистрироваться
                </button>
            </form>
        </div>
    );
};

export default RegistrationForm;