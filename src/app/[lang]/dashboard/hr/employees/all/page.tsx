import React from 'react'
import Employees from './components/Employees'
import { Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import Link from 'next/link';
import { LocaleParams } from '@/types/globals';


const AllEmployees = async ({ params }: { params: LocaleParams }) => {

    const { lang } = await params;

    return (
        <>
            <div className='text-2xl mb-5'>
                <p>الموظفين</p>
            </div>



            <Employees />

        </>
    )
}

export default AllEmployees