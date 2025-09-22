import Surface from '@/components/Surface'
import { getDictionary } from '@/lib/utils/dictionaries'
import { LocaleParams } from '@/types/globals'
import { Typography } from '@mui/material'
import React from 'react'
import Vision from './components/Vision'

const page = async ({ params }: { params: LocaleParams }) => {
    const { lang } = await params

    const dict = await getDictionary(lang)


    return (
        <div>
            <Surface>
                <Vision dict={dict} lang={lang} />
            </Surface>
        </div>
    )
}

export default page