import { getDictionary } from '@/lib/utils/dictionaries'
import { LocaleParams } from '@/types/globals'
import Image from 'next/image'
import React from 'react'
import RegisterForm from './forms/RegisterForm'
import Link from 'next/link'
import LanguageSwitcher from '@/components/LocaleSwitcher'
import SideImage from '../components/SideImage'

const page = async ({ params }: { params: LocaleParams }) => {
    const { lang } = await params

    const dict = await getDictionary(lang)

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 min-h-screen p-5">
            <div>
                <LanguageSwitcher />
                <div className='h-full md:px-10 xl:px-20 flex flex-col justify-center items-center'>
                    <div className='flex flex-col justify-center items-center gap-5 text-center mb-10'>
                        <Image src="/images/logo.webp" alt='Logo' width={80} height={80} />

                        <h3 className='text-6xl'>{dict.authentication.register.title}</h3>

                        <p className='text-2xl text-gray-700'>{dict.authentication.register.description}</p>
                    </div>
                    <RegisterForm dict={dict} lang={lang} />
                    <div className='text-center flex justify-center pt-5'>
                        <div className='flex gap-1'>
                            <p>{dict.authentication.register.have_an_account}</p>
                            <Link href={`/${lang}/authentication/login`}>
                                <p className='text-primary'>{dict.authentication.register.login}</p>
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