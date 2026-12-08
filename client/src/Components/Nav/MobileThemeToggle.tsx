import { useDispatch, useSelector } from 'react-redux';
import { themeToggle } from '../../Redux/GlobalState/ThemeToggle';
import { darkThemeImg, lightThemeImg } from './assets';
import type { RootState } from '../../Redux/Store';

const MobileThemeToggle = () => {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(themeToggle());
  };

  return (
    <img
      src={dark ? darkThemeImg : lightThemeImg}
      onClick={handleClick}
      alt=""
      style={{ cursor: 'pointer', width: '90%', zIndex: '1' }}
    />
  );
};

export default MobileThemeToggle;
