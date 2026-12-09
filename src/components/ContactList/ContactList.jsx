import css from './ContactList.module.css';
import { useSelector, useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/operations';
import {
  selectContacts,
  selectFilter,
  selectIsLoading,
  selectError,
} from '../../redux/selectors';

export const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilter);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const dispatch = useDispatch();

  const visibleContacts = contacts.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <>
      {isLoading && <p>Loading contacts...</p>}

      {error && <p>Error: {error}</p>}

      {!isLoading && !error && (
        <ul className={css.list}>
          {visibleContacts.map(item => (
            <li className={css.item} key={item.id}>
              {item.name}: {item.phone}
              <button
                className={css.button}
                type="button"
                onClick={() => dispatch(deleteContact(item.id))}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};
