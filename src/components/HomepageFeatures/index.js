import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Organized Subjects',
    description: (
      <>
        Quickly access notes by subject and stay on top of your coursework. Everything is structured for effortless navigation.
      </>
    ),
  },
  {
    title: 'Real-Time Updates',
    description: (
      <>
        Whether you're editing or reviewing, changes reflect instantly. Stay up-to-date with the latest content from every lecture.
      </>
    ),
  },
  {
    title: 'Study-Friendly Design',
    description: (
      <>
        A clean, distraction-free interface that makes reading and reviewing your notes enjoyable—built for deep focus.
      </>
    ),
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}