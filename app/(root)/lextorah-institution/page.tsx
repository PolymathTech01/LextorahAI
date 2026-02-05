import BuiltForEducation from '@/components/lextorahInstitutionComponents/BuiltForEducation';
import GetStartedAndFAQ from '@/components/lextorahInstitutionComponents/GetStartedAndFAQ';
import Hero from '@/components/lextorahInstitutionComponents/Hero';
import WhatLextorahDoes from '@/components/lextorahInstitutionComponents/WhatLextorahDoes';

const page = () => {
  return (
    <div>
      <Hero />
      <BuiltForEducation />
      <WhatLextorahDoes />
      <GetStartedAndFAQ />
    </div>
  );
};

export default page;
