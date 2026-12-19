import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
import { SourceCodeLink } from '@gitroom/frontend/components/layout/source.code.link';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));

export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();
  const points = [
    t('posteleos_point_plan', 'Plan every post on one calendar'),
    t(
      'posteleos_point_channels',
      'Publish to 30+ social and chat channels at the right time'
    ),
    t('posteleos_point_team', 'Work as a team, with review before posting'),
    t('posteleos_point_measure', 'See what worked and do more of it'),
  ];

  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <LogoTextComponent />
            <div className="flex">{children}</div>
            <SourceCodeLink />
          </div>
        </div>
        <div className="flex-1 pt-[88px] px-[40px] hidden lg:flex flex-col items-center">
          <div className="max-w-[520px] w-full">
            <div className="text-[36px] font-[600] leading-[1.2]">
              {t('posteleos_tagline_1', 'Every post.')}
              <br />
              {t('posteleos_tagline_2', 'Every channel.')}
              <br />
              <span className="text-[#818CF8]">
                {t('posteleos_tagline_3', 'One calendar.')}
              </span>
            </div>
            <ul className="mt-[40px] flex flex-col gap-[18px]">
              {points.map((p) => (
                <li key={p} className="flex gap-[12px] items-start text-[18px]">
                  <span className="mt-[9px] h-[8px] w-[8px] rounded-full bg-[#6366F1] shrink-0" />
                  <span className="text-[#D4D4D8]">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </MantineWrapper>
  );
}
