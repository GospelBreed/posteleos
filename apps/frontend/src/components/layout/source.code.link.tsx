'use client';

import { useVariables } from '@gitroom/react/helpers/variable.context';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

// AGPL-3.0 section 13: people who use PostEleos over a network must be offered
// its source code. SOURCE_CODE_URL points at the public copy of this repository.
export const SourceCodeLink = () => {
  const { sourceCodeUrl } = useVariables();
  const t = useT();
  return (
    <div className="text-[12px] text-[#9C9C9C]">
      {t(
        'posteleos_based_on_postiz',
        'PostEleos is based on Postiz, open source under AGPL-3.0.'
      )}
      {!!sourceCodeUrl && (
        <>
          {' '}
          <a
            href={sourceCodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            {t('source_code', 'Source code')}
          </a>
        </>
      )}
    </div>
  );
};
