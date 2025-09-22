"use client"

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Avatar, Box, Button, TextField, Typography } from "@mui/material";
import SaveIcon from '@mui/icons-material/Save';

const schema = z.object({
    emp_number: z.string().min(1, "Required"),
    full_name: z.string().min(1, "Required"),
    nationalID: z.string().min(1, "Required"),
    birthday: z.string(),
    gender: z.string(),
    marital_status: z.string(),
    religion: z.string(),
    skills: z.string().optional(),
    strength_points: z.string().optional(),
    weakness_points: z.string().optional(),
    department_id: z.string(),
    job_id: z.string(),
    branch_id: z.string(),
    country_id: z.string(),
    city: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    username: z.string(),
    email: z.email(),
    phone: z.string(),
    password: z.string().min(6, "Min 6 chars"),
    status: z.string(),
});

type FormData = z.infer<typeof schema>;

const AddEmployeeForm: React.FC = () => {
    const { control, handleSubmit } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            emp_number: "",
            full_name: "",
            nationalID: "",
            birthday: "",
            gender: "",
            marital_status: "",
            religion: "",
            skills: "",
            strength_points: "",
            weakness_points: "",
            department_id: "",
            job_id: "",
            branch_id: "",
            country_id: "",
            city: "",
            first_name: "",
            last_name: "",
            username: "",
            email: "",
            phone: "",
            password: "",
            status: "",
        },
    });

    const onSubmit = (data: FormData) => {
        console.log("Employee Data:", data);
    };

    const renderTextField = (
        name: keyof FormData,
        label: string,
        type: string = "text"
    ) => (
        <div className="col-span-1">
            <Controller
                name={name}
                control={control}
                render={({ field, fieldState }) => (
                    <TextField
                        {...field}
                        label={label}
                        type={type}
                        fullWidth
                        error={!!fieldState.error}
                        helperText={fieldState.error?.message}
                    />
                )}
            />
        </div>
    );

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} className="p-6 grid grid-cols-2 gap-5 relative">
            <div className="col-span-2 flex justify-center absolute top-15 left-1/2 transform -translate-x-1/2 ">

                <Avatar sx={{ width: 150, height: 150 }} className="ring-5 ring-[#f8e6bc] shadow-lg" src="/images/emp.jpg" />

            </div>
            {/* بيانات الحساب */}
            <div className=" p-7 rounded-3xl shadow relative mt-30">
                <div className="absolute top-0 left-0 w-full h-full -z-50 bg-white opacity-25 rounded-2xl"></div>

                <Typography variant="h6" gutterBottom className="text-center">
                    بيانات الحساب
                </Typography>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
                    {renderTextField("first_name", "الاسم الأول")}
                    {renderTextField("last_name", "الاسم الأخير")}
                    {renderTextField("username", "اسم المستخدم")}
                    {renderTextField("email", "البريد الإلكتروني", "email")}
                    {renderTextField("phone", "الهاتف")}
                    {renderTextField("password", "كلمة المرور", "password")}
                    {renderTextField("status", "الحالة")}
                </div></div>

            {/* البيانات الشخصية */}
            <div className="  p-7 rounded-3xl shadow relative mt-30">
                <div className="absolute top-0 left-0 w-full h-full -z-50 bg-white opacity-25 rounded-2xl"></div>

                <Typography variant="h6" gutterBottom className="text-center">
                    البيانات الشخصية
                </Typography>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
                    {renderTextField("emp_number", "الرقم الوظيفي")}
                    {renderTextField("full_name", "الاسم الكامل")}
                    {renderTextField("nationalID", "الرقم القومي")}
                    {renderTextField("gender", "النوع")}
                    {renderTextField("marital_status", "الحالة الاجتماعية")}
                    {renderTextField("religion", "الديانة")}
                </div></div>

            {/* المهارات */}
            <div className="  p-7 rounded-3xl shadow relative">
                <div className="absolute top-0 left-0 w-full h-full -z-50 bg-white opacity-25 rounded-2xl"></div>

                <Typography variant="h6" gutterBottom className="text-center">
                    المهارات
                </Typography>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4  pt-5">
                    {renderTextField("skills", "المهارات")}
                    {renderTextField("strength_points", "نقاط القوة")}
                    {renderTextField("weakness_points", "نقاط الضعف")}
                </div></div>

            {/* بيانات الوظيفة */}
            <div className="  p-7 rounded-3xl shadow relative">
                <div className="absolute top-0 left-0 w-full h-full -z-50 bg-white opacity-25 rounded-2xl"></div>


                <Typography variant="h6" gutterBottom className="text-center" >
                    بيانات الوظيفة
                </Typography>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
                    {renderTextField("department_id", "الإدارة")}
                    {renderTextField("job_id", "الوظيفة")}
                    {renderTextField("branch_id", "الفرع")}
                    {renderTextField("country_id", "الدولة")}
                    {renderTextField("city", "المدينة")}
                </div></div>

            <Box mt={4} className="col-span-2 flex justify-end">
                <Button type="submit" variant="contained" color="primary" endIcon={<SaveIcon />}>
                    حفظ البيانات
                </Button>
            </Box>
        </Box >
    );
};

export default AddEmployeeForm;
