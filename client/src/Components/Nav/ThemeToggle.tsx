import { useDispatch, useSelector } from 'react-redux';
import { themeToggle } from '../../Redux/GlobalState/ThemeToggle';
import type { RootState } from '../../Redux/Store';

const ThemeToggle = () => {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(themeToggle());
  };

  return (
    <div
      style={dark ? { backgroundColor: '#3D3E42' } : { backgroundColor: '#EFEFEF' }}
      className="theme-btn-container"
    >
      <div
        style={
          dark
            ? { backgroundColor: '#000000', transform: 'translateX(110%)' }
            : { backgroundColor: '#FFFFFF', transform: 'translateX(40%)' }
        }
        onClick={handleClick}
        className="theme-btn-thumb"
      ></div>
    </div>
  );
};

export default ThemeToggle;
