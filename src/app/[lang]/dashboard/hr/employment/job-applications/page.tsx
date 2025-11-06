

import React from 'react'
import { getDictionary } from '@/lib/utils/dictionaries';
import { LocaleParams } from '@/types/globals';
import Table from '@/components/Table';
import { Column } from '@/types/table';

const JobApplications = async ({ params}: { params: LocaleParams}) => {
    const {lang} = await params
  const dict = await getDictionary(lang);
  const columns: Column[] = [
   {key: ''}
  ];

  return (
      <Table
        dict={dict}
        lang={lang}
        columns={columns}
        path="jobapplications"
        title="طلبات التوظيف"
      />
  );
}

export default JobApplications;