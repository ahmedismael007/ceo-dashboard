import Surface from '@/components/Surface'
import { getDictionary } from '@/lib/utils/dictionaries'
import { LocaleParams } from '@/types/globals'
import { Typography } from '@mui/material'
import React from 'react'
import Goals from './components/Goals'

const page = async ({ params }: { params: LocaleParams }) => {
    const { lang } = await params
    const dict = await getDictionary(lang); {
        return (
            <>
                <Typography variant='h4'>
                    {dict.org_structure.company_goals}
                </Typography>
                <div className='pt-5'>
                    <Goals dict={dict} lang={lang} />
                </div>
            </>
        )
    }
}

export default page