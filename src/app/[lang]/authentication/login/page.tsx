import React from 'react'
import LoginForm from './forms/LoginForm'
import { LocaleParams } from '@/types/globals'
import { getDictionary } from '@/lib/utils/dictionaries'
import Image from 'next/image'
import Link from 'next/link'
import LanguageSwitcher from '@/components/LocaleSwitcher'
import SideImage from '../components/SideImage'

const page = async ({ params }: { params: LocaleParams }) => {
    const { lang } = await params

    const dict = await getDictionary(lang)

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 min-h-screen">
            <div className='p-5'>
                <LanguageSwitcher />
                <div className='h-full md:px-10 xl:px-20 flex flex-col justify-center items-center'>
                    <div className='flex flex-col justify-center items-center gap-5 text-center mb-10'>
                        <Image src="/images/logo.webp" alt='Logo' width={80} height={80} />

                        <h3 className='text-6xl'>{dict.authentication.login.title}</h3>

                        <p className='text-2xl text-gray-700'>{dict.authentication.login.description}</p>
                    </div>
                    <LoginForm dict={dict} lang={lang} />
                    <div className='text-center flex justify-center pt-5'>
                        <div className='flex gap-1'>
                            <p>{dict.authentication.login.dont_have_account}</p>
                            <Link href={`/${lang}/authentication/register`} >
                                <p className='text-primary'>{dict.authentication.login.register}</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <SideImage dict={dict} lang={lang} />
        </div>
    )
}

export default page