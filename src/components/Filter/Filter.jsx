import { useSelector, useDispatch } from 'react-redux';
import { changeFilter } from '../../redux/contactsSlice';
import { selectFilter } from '../../redux/selectors';
import css from './Filter.module.css';

export const Filter = () => {
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();
  return (
    <input
      className={css.filter}
      type="text"
      name="filter"
      value={filter}
      onChange={evt => dispatch(changeFilter(evt.target.value))}
    />
  );
};
