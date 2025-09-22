import React from 'react'

const Surface = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='relative w-full h-full p-5'>
            <div className='absolute -z-50 top-0 left-0 w-full h-full bg-white opacity-40 rounded-3xl'></div>
            <div>
                {children}
            </div>
        </div>
    )
}

export default Surface