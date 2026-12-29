import { useState } from 'react';
import { ASSETS_URL } from '../../Common/constants';
import './UseCasesExplorer.css';

type UseCaseProject = 'commercial' | 'residential' | 'street';
type UseCaseStage = 'new' | 'retrofit';
type UseCaseDrawings = 'cad' | 'no-cad';
type UseCaseSetting = 'indoor' | 'outdoor';

type UseCaseComboContent = {
  status: string;
  heading: string;
  description: string;
  pills: string[];
  image: string;
};

const USE_CASE_IMAGES: Record<`${UseCaseProject}_${UseCaseStage}_${UseCaseDrawings}`, string> = {
  'commercial_new_cad': ASSETS_URL.USECASE_COMMERCIAL_NEW_CAD,
  'commercial_new_no-cad': ASSETS_URL.USECASE_COMMERCIAL_NEW_NO_CAD,
  'commercial_retrofit_cad': ASSETS_URL.USECASE_COMMERCIAL_RETROFIT_CAD,
  'commercial_retrofit_no-cad': ASSETS_URL.USECASE_COMMERCIAL_RETROFIT_NO_CAD,
  'residential_new_cad': ASSETS_URL.USECASE_RESIDENTIAL_NEW_CAD,
  'residential_new_no-cad': ASSETS_URL.USECASE_RESIDENTIAL_NEW_NO_CAD,
  'residential_retrofit_cad': ASSETS_URL.USECASE_RESIDENTIAL_RETROFIT_CAD,
  'residential_retrofit_no-cad': ASSETS_URL.USECASE_RESIDENTIAL_RETROFIT_NO_CAD,
  'street_new_cad': ASSETS_URL.USECASE_STREET_NEW_CAD,
  'street_new_no-cad': ASSETS_URL.USECASE_STREET_NEW_NO_CAD,
  'street_retrofit_cad': ASSETS_URL.USECASE_STREET_RETROFIT_CAD,
  'street_retrofit_no-cad': ASSETS_URL.USECASE_STREET_RETROFIT_NO_CAD,
};

const USE_CASE_COMBOS: Record<string, Omit<UseCaseComboContent, 'image'>> = {
  'commercial_new_cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the building before it is built.',
    description:
      "Specifiers place your luminaires in the architect's model, and the owner signs off the finished lighting before ceilings close.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_new_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the facade before the first fixture ships.',
    description:
      'Preview night-time lighting for towers and plazas, and check illuminance and glare before a pole is ordered.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_new_no-cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the building before it is built.',
    description:
      "Specifiers place your luminaires in the architect's model, and the owner signs off the finished lighting before ceilings close.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_new_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the facade before the first fixture ships.',
    description:
      'Preview night-time lighting for towers and plazas, and check illuminance and glare before a pole is ordered.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'commercial_retrofit_cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Show the upgrade without a site survey.',
    description:
      'Facility owners see the new lighting in the room they already occupy, with the standards checked.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'commercial_retrofit_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Prove the retrofit before the lift arrives.',
    description:
      'Replace harsh legacy fixtures on screen first. Owners compare before and after at night.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'commercial_retrofit_no-cad_indoor': {
    status: 'READY FOR PILOT',
    heading: 'Show the upgrade without a site survey.',
    description:
      'Facility owners see the new lighting in the room they already occupy, with the standards checked.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'commercial_retrofit_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Prove the retrofit before the lift arrives.',
    description:
      'Replace harsh legacy fixtures on screen first. Owners compare before and after at night.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_new_cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Let buyers choose their lighting before the walls close.',
    description:
      "Buyer, designer, analyst and builder agree on one plan from the builder's model.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_new_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Design the garden after dark, before it is planted.',
    description:
      'Paths, facades and trees previewed at night, with glare checked for neighbors.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_new_no-cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Let buyers choose their lighting before the walls close.',
    description:
      "Buyer, designer, analyst and builder agree on one plan from the builder's model.",
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_new_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Design the garden after dark, before it is planted.',
    description:
      'Paths, facades and trees previewed at night, with glare checked for neighbors.',
    pills: ['Win the spec', 'Catch changes earlier', 'Faster sign-off'],
  },
  'residential_retrofit_cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Show homeowners the new light in their own room.',
    description:
      'Layered scenes replace flat ceiling light, previewed room by room before anything is installed.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_retrofit_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Refresh the exterior without guesswork.',
    description:
      'Compare existing and proposed lighting on the home itself, and approve with the family.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_retrofit_no-cad_indoor': {
    status: 'DEMO-READY',
    heading: 'Show homeowners the new light in their own room.',
    description:
      'Layered scenes replace flat ceiling light, previewed room by room before anything is installed.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'residential_retrofit_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Refresh the exterior without guesswork.',
    description:
      'Compare existing and proposed lighting on the home itself, and approve with the family.',
    pills: ['Quicker start', 'Clear before/after', 'Fewer surprises'],
  },
  'street_new_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Light the new street before the council votes.',
    description:
      'Load the road or site CAD or IFC, place poles and luminaires, and show city, utility and DOT the lit result before the RFP closes.',
    pills: ['Win the spec', 'Catch concerns earlier', 'Faster sign-off'],
  },
  'street_new_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'No CAD? Rebuild the site from photos.',
    description:
      'Start from photos of the street or site. Place your luminaires and check glare, spill and uniformity before the project is drawn.',
    pills: ['Win the spec', 'Catch concerns earlier', 'Faster sign-off'],
  },
  'street_retrofit_cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Show the street upgrade before the poles change.',
    description:
      'Load the existing road CAD, swap in your luminaires and compare coverage and uniformity with what is there today, before install.',
    pills: ['Win the retrofit', 'Catch concerns earlier', 'Faster sign-off'],
  },
  'street_retrofit_no-cad_outdoor': {
    status: 'READY FOR PILOT',
    heading: 'Capture the street as it is. Light it as it could be.',
    description:
      'No drawings? Rebuild the existing street or site from photos and show the council your luminaire lit on it before they approve.',
    pills: ['Win the retrofit', 'Catch concerns earlier', 'Faster sign-off'],
  },
};

type UseCasesExplorerProps = {
  /** Called with a short label when a choice is made (analytics). */
  onTrack?: (label: string) => void;
};

/** "Light every space, your way": pick project, stage, drawings and setting to see the workflow. */
const UseCasesExplorer = ({ onTrack }: UseCasesExplorerProps) => {
  const [project, setProject] = useState<UseCaseProject>('commercial');
  const [stage, setStage] = useState<UseCaseStage>('new');
  const [drawings, setDrawings] = useState<UseCaseDrawings>('cad');
  const [setting, setSetting] = useState<UseCaseSetting>('indoor');

  const effectiveSetting: UseCaseSetting = project === 'street' ? 'outdoor' : setting;

  const handleProjectChange = (nextProject: UseCaseProject) => {
    setProject(nextProject);
    if (nextProject === 'street') {
      setSetting('outdoor');
    }
    onTrack?.(`UseCase Project: ${nextProject}`);
  };

  const comboKey = `${project}_${stage}_${drawings}_${effectiveSetting}`;
  const imageKey = `${project}_${stage}_${drawings}` as const;

  const comboText =
    USE_CASE_COMBOS[comboKey] || USE_CASE_COMBOS['commercial_new_cad_indoor'];
  const currentImage = USE_CASE_IMAGES[imageKey];

  return (
      <section className="uc-explorer">
        <div className="uc-explorer__top-header">
          <h2 className="uc-explorer__top-title">
            Light every space, your way
          </h2>
          <p className="uc-explorer__top-subtitle">
            Pick a slice of the wheel to see how Spaces365
            <br />
            works for that project.
          </p>
        </div>

        <div className="uc-explorer__card" data-segment={project}>
          <div className="uc-explorer__intro">
            <span className="uc-explorer__eyebrow">USE CASES</span>
            <h3 className="uc-explorer__title">
              Every project in your pipeline. One workflow.
            </h3>
            <p className="uc-explorer__subtitle">
              Commercial or residential, new build or retrofit, with drawings or without,
              indoors or out. Spaces365 adapts how a space is captured. Everything after
              that stays the same.
            </p>
          </div>

          <div className="uc-explorer__filters">
            {/* PROJECT */}
            <div className="uc-explorer__filter-group">
              <span className="uc-explorer__filter-label">PROJECT</span>
              <div className="uc-explorer__segmented" role="group" aria-label="Project type">
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${project === 'commercial' ? 'is-active' : ''}`}
                  onClick={() => handleProjectChange('commercial')}
                >
                  Commercial
                </button>
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${project === 'residential' ? 'is-active' : ''}`}
                  onClick={() => handleProjectChange('residential')}
                >
                  Residential
                </button>
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${project === 'street' ? 'is-active' : ''}`}
                  onClick={() => handleProjectChange('street')}
                >
                  Street &amp; Outdoor
                </button>
              </div>
            </div>

            {/* STAGE */}
            <div className="uc-explorer__filter-group">
              <span className="uc-explorer__filter-label">STAGE</span>
              <div className="uc-explorer__segmented" role="group" aria-label="Project stage">
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${stage === 'new' ? 'is-active' : ''}`}
                  onClick={() => {
                    setStage('new');
                    onTrack?.('UseCase Stage: new');
                  }}
                >
                  New construction
                </button>
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${stage === 'retrofit' ? 'is-active' : ''}`}
                  onClick={() => {
                    setStage('retrofit');
                    onTrack?.('UseCase Stage: retrofit');
                  }}
                >
                  Retrofit
                </button>
              </div>
            </div>

            {/* DRAWINGS */}
            <div className="uc-explorer__filter-group">
              <span className="uc-explorer__filter-label">DRAWINGS</span>
              <div className="uc-explorer__segmented" role="group" aria-label="Drawings availability">
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${drawings === 'cad' ? 'is-active' : ''}`}
                  onClick={() => {
                    setDrawings('cad');
                    onTrack?.('UseCase Drawings: cad');
                  }}
                >
                  CAD
                </button>
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${drawings === 'no-cad' ? 'is-active' : ''}`}
                  onClick={() => {
                    setDrawings('no-cad');
                    onTrack?.('UseCase Drawings: no-cad');
                  }}
                >
                  No CAD
                </button>
              </div>
            </div>

            {/* SETTING */}
            <div className="uc-explorer__filter-group">
              <span className="uc-explorer__filter-label">SETTING</span>
              <div className="uc-explorer__segmented" role="group" aria-label="Project setting">
                <button
                  type="button"
                  disabled={project === 'street'}
                  className={`uc-explorer__seg-btn ${effectiveSetting === 'indoor' ? 'is-active' : ''} ${project === 'street' ? 'is-disabled' : ''}`}
                  onClick={() => {
                    if (project !== 'street') {
                      setSetting('indoor');
                      onTrack?.('UseCase Setting: indoor');
                    }
                  }}
                >
                  Indoor
                </button>
                <button
                  type="button"
                  className={`uc-explorer__seg-btn ${effectiveSetting === 'outdoor' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSetting('outdoor');
                    onTrack?.('UseCase Setting: outdoor');
                  }}
                >
                  Outdoor
                </button>
              </div>
            </div>
          </div>

          <div className="uc-explorer__body">
            <div className="uc-explorer__media">
              <img
                key={currentImage}
                src={currentImage}
                alt={comboText.heading}
                className="uc-explorer__img"
              />
            </div>

            <div className="uc-explorer__content">
              <div className="uc-explorer__status">
                <span
                  className={`uc-explorer__status-dot ${
                    comboText.status === 'DEMO-READY'
                      ? 'uc-explorer__status-dot--filled'
                      : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{comboText.status}</span>
              </div>
              <h4 className="uc-explorer__heading">{comboText.heading}</h4>
              <p className="uc-explorer__desc">{comboText.description}</p>
              <div className="uc-explorer__pills">
                {comboText.pills.map((pill) => (
                  <span key={pill} className="uc-explorer__pill">
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default UseCasesExplorer;
