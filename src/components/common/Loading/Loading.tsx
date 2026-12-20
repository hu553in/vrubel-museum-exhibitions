import { RemoveScroll } from 'react-remove-scroll';

import Portal from '@/components/common/Portal/Portal';

import styles from './style.module.css';

function Loading() {
  return (
    <Portal>
      <RemoveScroll>
        <div className={styles['loading']}>
          {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Loading overlay is a status live region, not a form calculation output. */}
          <div className={styles['status']} role='status' aria-live='polite' aria-busy='true'>
            <span className='srOnly'>Загрузка</span>
          </div>
        </div>
      </RemoveScroll>
    </Portal>
  );
}

export default Loading;
