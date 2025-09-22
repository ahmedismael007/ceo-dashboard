import Image from 'next/image'
import React from 'react'

const SideImage = ({ dict, lang }: { dict: any, lang: string }) => {
    return (
        <div className={`fixed top-0 w-[50%] h-full hidden lg:block ${lang == 'ar' ? 'left-0' : 'right-0'}`}>
            <Image
                src="/images/auth/auth.webp"
                alt="Meeting"
                fill
                priority
                className="object-cover"
            />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/90 via-black/40 to-transparent
                             backdrop-blur-sm z-40"></div>
            <div className="absolute top-0 left-0 w-full h-full rounded-3xl p-30 text-white flex flex-col justify-center items-center text-center z-50">
                <Image src='/images/logo.webp' alt='logo' width={70} height={70} />
                <h3 className="text-4xl font-bold my-5">{dict.metadata.title}</h3>
                <p className="text-2xl text-gray-300">{dict.metadata.description}</p>
            </div>
        </div>
    )
}

export default SideImage