import React, { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    age: '',
    email: ''
  });

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    age: '',
    email: ''
  });

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
      })
      .catch((error) => {
        console.log('Ошибка:', error);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const newErrors = {
      firstName: '',
      lastName: '',
      age: '',
      email: ''
    };

    let isValid = true;

    if (!form.firstName.trim()) {
      newErrors.firstName = 'Введите имя';
      isValid = false;
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = 'Введите фамилию';
      isValid = false;
    }

    if (!form.email.includes('@')) {
      newErrors.email = 'Email должен содержать @';
      isValid = false;
    }

    if (+form.age <= 0) {
      newErrors.age = 'Возраст должен быть больше 0';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const newUser = {
      id: Date.now(),
      firstName: form.firstName,
      lastName: form.lastName,
      age: form.age,
      email: form.email
    };

    setUsers((prev) => [newUser, ...prev]);

    setForm({
      firstName: '',
      lastName: '',
      age: '',
      email: ''
    });

    setErrors({
      firstName: '',
      lastName: '',
      age: '',
      email: ''
    });
  };

  const filteredUsers = users.filter((user) => {
    const text = `${user.firstName} ${user.lastName} ${user.email}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div className="app">
      <div className="container">
        <h1 className="app__title">Список пользователей</h1>

        <form className="form" onSubmit={handleSubmit}>
          <h2 className="form__title">Добавить пользователя</h2>

          <div className="form__group">
            <input
              className="form__input"
              type="text"
              name="firstName"
              placeholder="Имя"
              value={form.firstName}
              onChange={handleChange}
            />
            {errors.firstName && <p className="form__error">{errors.firstName}</p>}
          </div>

          <div className="form__group">
            <input
              className="form__input"
              type="text"
              name="lastName"
              placeholder="Фамилия"
              value={form.lastName}
              onChange={handleChange}
            />
            {errors.lastName && <p className="form__error">{errors.lastName}</p>}
          </div>

          <div className="form__group">
            <input
              className="form__input"
              type="number"
              name="age"
              placeholder="Возраст"
              value={form.age}
              onChange={handleChange}
            />
            {errors.age && <p className="form__error">{errors.age}</p>}
          </div>

          <div className="form__group">
            <input
              className="form__input"
              type="text"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p className="form__error">{errors.email}</p>}
          </div>

          <button className="form__button" type="submit">
            Добавить
          </button>
        </form>

        <div className="search">
          <input
            className="search__input"
            type="text"
            placeholder="Поиск по пользователям"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="users">
          {filteredUsers.map((user) => (
            <div className="user-card" key={user.id}>
              <p className="user-card__item"><b>Имя:</b> {user.firstName}</p>
              <p className="user-card__item"><b>Фамилия:</b> {user.lastName}</p>
              <p className="user-card__item"><b>Возраст:</b> {user.age}</p>
              <p className="user-card__item"><b>Email:</b> {user.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;