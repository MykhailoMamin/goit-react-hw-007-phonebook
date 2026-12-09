import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addContact } from '../../redux/operations';
import css from './ContactForm.module.css';

export const ContactForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const dispatch = useDispatch();

  const handleChange = evt => {
    const keyName = evt.target.name;

    if (keyName === 'name') {
      setName(evt.target.value);
    } else if (keyName === 'phone') {
      setPhone(evt.target.value);
    }
  };

  const handleSubmit = async evt => {
    evt.preventDefault();
    const contact = {
      name,
      phone,
    };
    try {
      await dispatch(addContact(contact)).unwrap();
      setName('');
      setPhone('');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label className={css.label}>
        Name
        <input
          className={css.input}
          type="text"
          name="name"
          value={name}
          onChange={handleChange}
          required
        />
      </label>
      <label className={css.label}>
        Number
        <input
          className={css.input}
          type="tel"
          name="phone"
          value={phone}
          onChange={handleChange}
          required
        />
      </label>
      <button className={css.button} type="submit">
        Add contact
      </button>
    </form>
  );
};
