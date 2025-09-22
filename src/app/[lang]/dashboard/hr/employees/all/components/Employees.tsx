"use client"
import { Avatar, Badge, Button, Input, OutlinedInput, Typography, useTheme } from '@mui/material'
import Image from 'next/image'
import React from 'react'
import LogoutIcon from '@mui/icons-material/Logout';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import StarIcon from '@mui/icons-material/Star';
import CameraIcon from '@mui/icons-material/Camera';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import AssessmentIcon from '@mui/icons-material/Assessment';
import BadgeIcon from '@mui/icons-material/Badge';
import { rtlTheme } from '@/providers/DirectionProvider';
import { blue, green, grey, orange, purple, red, yellow } from '@mui/material/colors';
import { bgcolor } from '@mui/system';
import SearchIcon from "@mui/icons-material/Search";
import Link from 'next/link';
import AddIcon from '@mui/icons-material/Add';



const Employees = () => {
    const theme = useTheme();
    const employees = [
        {
            id: 1,
            national_id: '29204151201591',
            fullname: 'أحمد محمد إسماعيل',
            job: "مهندس برمجيات ",
            branch: "الرياض، المملكة العربية السعودية",
            employee_number: '007',
            department: '  البرمجيات',
            country: 'ايطاليا',
            city: 'روما',
            birthday: 'يوم اسود مطلعلهوش شمس',
            gender: 'دكر',
            marital_status: 'نيلة أعزب',
            religion: 'بوذي',
            skills: 'بطئ فشخ',
            strength_points: ['برود الأعصاب وقوة التحمل'],
            weekness_points: ['النسوان'],
        },
        {
            id: 2,
            national_id: '29204151201591',
            fullname: 'أحمد محمد إسماعيل',
            job: "مهندس برمجيات ",
            branch: "الرياض، المملكة العربية السعودية",
            employee_number: '007',
            department: '  البرمجيات',
            country: 'ايطاليا',
            city: 'روما',
            birthday: 'يوم اسود مطلعلهوش شمس',
            gender: 'دكر',
            marital_status: 'نيلة أعزب',
            religion: 'بوذي',
            skills: 'بطئ فشخ',
            strength_points: ['برود الأعصاب وقوة التحمل'],
            weekness_points: ['النسوان'],
        },
        {
            id: 3,
            national_id: '29204151201591',
            fullname: 'أحمد محمد إسماعيل',
            job: "مهندس برمجيات ",
            branch: "الرياض، المملكة العربية السعودية",
            employee_number: '007',
            department: 'البرمجيات',
            country: 'ايطاليا',
            city: 'روما',
            birthday: 'يوم اسود مطلعلهوش شمس',
            gender: 'دكر',
            marital_status: 'نيلة أعزب',
            religion: 'بوذي',
            skills: 'بطئ فشخ',
            strength_points: ['برود الأعصاب وقوة التحمل'],
            weekness_points: ['النسوان'],
        },
        {
            id: 4,
            national_id: '29204151201591',
            fullname: 'أحمد محمد إسماعيل',
            job: "مهندس برمجيات ",
            branch: "الرياض، المملكة العربية السعودية",
            employee_number: '007',
            department: 'البرمجيات',
            country: 'ايطاليا',
            city: 'روما',
            birthday: 'يوم اسود مطلعلهوش شمس',
            gender: 'دكر',
            marital_status: 'نيلة أعزب',
            religion: 'بوذي',
            skills: 'بطئ فشخ',
            strength_points: ['برود الأعصاب وقوة التحمل'],
            weekness_points: ['النسوان'],
        },
        {
            id: 5,
            national_id: '29204151201591',
            fullname: 'أحمد محمد إسماعيل',
            job: "مهندس برمجيات ",
            branch: "الرياض، المملكة العربية السعودية",
            employee_number: '007',
            department: 'البرمجيات',
            country: 'ايطاليا',
            city: 'روما',
            birthday: 'يوم اسود مطلعلهوش شمس',
            gender: 'دكر',
            marital_status: 'نيلة أعزب',
            religion: 'بوذي',
            skills: 'بطئ فشخ',
            strength_points: ['برود الأعصاب وقوة التحمل'],
            weekness_points: ['النسوان'],
        },
    ]

    const badgeItems = [
        { count: 3, icon: <LogoutIcon sx={{ color: red[400] }} />, color: 'bg-red-200', title: 'تصريح الخروج' },
        { count: 8, icon: <HighlightOffIcon sx={{ color: grey[400] }} />, color: 'bg-gray-200', title: 'الغياب' },
        { count: 6, icon: <StarIcon sx={{ color: orange[400] }} />, color: 'bg-orange-200', title: 'الإنجازات' },
        { count: 1, icon: <CameraIcon sx={{ color: green[400] }} />, color: 'bg-green-200', title: 'المهام' },
        { count: 5, icon: <ReportProblemIcon sx={{ color: blue[400] }} />, color: 'bg-blue-200', title: "التحذيرات" },
        { count: 9, icon: <AssessmentIcon sx={{ color: purple[400] }} />, color: 'bg-purple-200', title: 'البيانات' },
    ];

    const jobs = [
        { id: 1, title: 'مسئول قسم التقنية' },
        { id: 2, title: 'مطور وجهات أمامية' },
        { id: 3, title: 'مطور وجهات خلفية' },
        { id: 4, title: 'مصمم مواقع' },
        { id: 5, title: 'مصمم تطبيقات' },
    ]
    return (
        <>
            <div className='flex justify-between'>
                <div className='flex gap-5'>
                    <Button sx={{ bgcolor: 'white', color: 'black' }}>عرض الكل</Button>

                    {jobs.map((j) => (
                        <Button variant='outlined' sx={{ border: '2px solid #10141A0F', color: 'gray' }} key={j.id}>{j.title}</Button>
                    ))}
                </div>
                <div className='flex gap-3'>
                    <div className="relative rounded-3xl overflow-hidden  ">
                        <input
                            type="text"
                            placeholder={
                                'بحث عن موظف'}
                            className="bg-white rounded-3xl focus:outline-0 py-2 px-5 w-96"
                        />
                        <div
                            className={`absolute top-0 py-2 px-4 left-0`}
                        >
                            <SearchIcon />
                        </div>
                    </div>
                    <Link href={`/ar/dashboard/hr/employees/add-new-employee`}>
                        <Button
                            variant="contained"
                            sx={{
                                borderRadius: '50%',
                                minWidth: 0,   // يمنع عرض ثابت
                                width: 40,
                                height: 40
                            }}
                        >
                            <AddIcon />
                        </Button></Link>
                </div>

            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>

                {employees.map((e) => (
                    <div key={e.id} className='relative rounded-2xl pt-5 px-5 overflow-hidden h-[220px]'>
                        <div className='absolute top-0 left-0 w-full h-full -z-50 bg-white opacity-40 rounded-2xl'></div>
                        <div className='flex shrink-0 gap-5'>
                            <div >
                                <Image src={'/images/emp2.png'} alt='ibn el sherka' width={145} height={242} className='h-[242px] w-[145px] object-cover' />
                            </div>
                            <div className='flex-1 flex flex-col gap-5'>
                                <div className='w-full flex justify-end gap-4'>
                                    <Button sx={{ bgcolor: '#0B8C001A', color: 'primary', textTransform: 'none' }}>
                                        Active
                                    </Button>
                                    <Button sx={{ bgcolor: grey[200], color: grey[500], textTransform: 'none' }}>
                                        Full-Time
                                    </Button>
                                </div>
                                <Typography variant='h4' className='font-bold max-w-[250px]'>
                                    {e.fullname}
                                </Typography>
                                <div className='pb-10'>
                                    <Typography sx={{ color: 'text-secondary', }}>{e.job}</Typography>
                                </div>
                            </div>
                        </div>

                    </div>
                ))}
            </div></>
    )
}

export default Employees