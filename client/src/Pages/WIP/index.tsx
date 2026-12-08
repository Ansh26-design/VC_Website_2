import { useSelector } from 'react-redux';
import Container from '../../Components/UI/Container';
import type { RootState } from '../../Redux/Store';
import './Wip.css';

type Props = {
  title: string;
};

const Wip = ({ title }: Props) => {
  const dark = useSelector((state: RootState) => state.themeSlice.dark);

  return (
    <main className={`wip ${dark ? 'wip--dark' : 'wip--light'}`}>
      <Container>
        <div className="wip__inner">
          <span className="wip__badge">WIP</span>
          <h1 className="wip__title">{title}</h1>
          <p className="wip__text">This page is a work in progress. Check back soon.</p>
        </div>
      </Container>
    </main>
  );
};

export default Wip;
