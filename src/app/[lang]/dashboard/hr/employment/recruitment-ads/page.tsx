

// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import TextField from "@mui/material/TextField";
// import {
//   PlusIcon,
//   XMarkIcon,
//   PhotoIcon,
//   PencilSquareIcon,
//   TrashIcon,
//   CheckCircleIcon,
//   ExclamationCircleIcon,
// } from "@heroicons/react/24/outline";
// import Image from "next/image";


// const API_URL = "/api/v1/jobposts"; 
// const JOBS_API_URL = "/api/v1/jobs";
// const DEPARTMENTS_API_URL = "/api/v1/departments";

// // ----------------------------------------------------
// // 📌 Notification
// // ----------------------------------------------------
// const Notification = ({ message, type, onClose }) => {
//   if (!message) return null;

//   const isSuccess = type === "success";
//   const bgColor = isSuccess ? "bg-green-700" : "bg-red-500";
//   const Icon = isSuccess ? CheckCircleIcon : ExclamationCircleIcon;

 
//   useEffect(() => {
//     const timer = setTimeout(onClose, 4000);
//     return () => clearTimeout(timer);
//   }, [message, onClose]);

//   return (
//     <div className="fixed top-4 right-4 z-[100] w-full max-w-xs shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
//       <div className={`p-4 flex items-start space-x-3 space-x-reverse ${bgColor} text-white`}>
//         <div className="flex-shrink-0 pt-1">
//           <Icon className="h-6 w-6" aria-hidden="true" />
//         </div>
//         <div className="flex-1 w-0">
//           <p className="text-sm font-medium">{message}</p>
//         </div>
//         <div className="flex-shrink-0 flex">
//           <button
//             onClick={onClose}
//             className="inline-flex text-white hover:text-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
//           >
//             <span className="sr-only">إغلاق</span>
//             <XMarkIcon className="h-5 w-5" aria-hidden="true" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


// // ----------------------------------------------------
// // 📌 Confirm Modal
// // ----------------------------------------------------
// const ConfirmModal = ({ isVisible, message, onConfirm, onCancel }) => {
//   if (!isVisible) return null;

//   return (
//     <div
//       className="fixed inset-0 bg-opacity-50 bg-black/50 backdrop-blur-sm flex justify-center items-center z-[90] p-4"
//       onClick={onCancel}
//     >
//       <div
//         className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl transform transition-all"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="text-center">
//           <ExclamationCircleIcon className="mx-auto h-12 w-12 text-red-500" />
//           <h3 className="mt-2 text-lg leading-6 font-bold text-gray-900">تأكيد الحذف</h3>
//           <div className="mt-2">
//             <p className="text-md font-bold text-gray-500">{message}</p>
//           </div>
//         </div>

//         <div className="mt-5 sm:mt-6 sm:flex sm:flex-row-reverse space-x-3 space-x-reverse">
          
//           <button
//             type="button"
//             className="cursor-pointer w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
//             onClick={onConfirm}
//           >
//             نعم
//           </button>
          
          
//           <button
//             type="button"
//             className="cursor-pointer mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm"
//             onClick={onCancel}
//           >
//            إلغاء
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


// // ----------------------------------------------------
// // 📌 Add Job Modal (add / edit)
// // ----------------------------------------------------
// const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob, showNotification, departments, jobsList }) => {
  
//   const [formData, setFormData] = useState({
//     name_ar: "", 
//     description: "", 
//     status: "active",
//     imgFile: null,
//     imgPreview: null,
//     department_id: "",
//     job_id: "", 
//     start_date: "",
//     end_date: "", 
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitError, setSubmitError] = useState(null);
//   const fileInputRef = useRef(null);

 
//   useEffect(() => {
//     if (editingJob) {
      
//       const nameValue = editingJob.job?.name ?? (typeof editingJob.name === "object" ? (editingJob.name.ar ?? editingJob.name.en ?? "") : (editingJob.name ?? ""));
//       const descriptionValue = editingJob.description ?? "";
      
//       setFormData({
//         name_ar: nameValue,
//         description: descriptionValue,
//         status: editingJob.status === "نشط" ? "active" : "inactive",
//         imgFile: null,
//         imgPreview: editingJob.job?.cover || editingJob.job?.img || editingJob.cover || editingJob.img || null,
//         department_id: editingJob.department?.id?.toString() || "",
        
//         job_id: editingJob.job?.id?.toString() || "", 
//         start_date: editingJob.start_date?.split('T')[0] || "", 
//         end_date: editingJob.end_date?.split('T')[0] || "",
//       });
//     } else {
//       resetForm();
//     }
//   }, [editingJob]);


//   useEffect(() => {
//     if (isVisible && !editingJob) {
//       resetForm();
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     }
//   }, [isVisible, editingJob]);

//   const resetForm = () => {
    
//     setFormData({
//       name_ar: "",
//       description: "",
//       status: "active",
//       imgFile: null,
//       imgPreview: null,
//       department_id: "", 
//       job_id: "",
//       start_date: "",
//       end_date: "",
//     });
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleStatusChange = () => {
//     setFormData((prev) => ({
//       ...prev,
//       status: prev.status === "active" ? "inactive" : "active",
//     }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () =>
//         setFormData((prev) => ({
//           ...prev,
//           imgFile: file,
//           imgPreview: reader.result,
//         }));
//       reader.readAsDataURL(file);
//     } else {
       
//       setFormData((prev) => ({ 
//           ...prev, 
//           imgFile: null, 
//           imgPreview: editingJob?.job?.cover || editingJob?.job?.img || editingJob?.cover || editingJob?.img || null, 
//       }));
//     }
//   };

//   const handleEditSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setSubmitError(null);

//     try {
//       const data = new FormData();
      
//       data.append("name", formData.name_ar); 
//       data.append("description", formData.description); 
      
//       data.append("status", formData.status);
//       data.append("department_id", formData.department_id); 
      
//       data.append("job_id", formData.job_id);
//       data.append("start_date", formData.start_date); 
//       data.append("end_date", formData.end_date); 
      
//       if (formData.imgFile) {
//         data.append("cover", formData.imgFile);
//       }

//       let response;
//       let url = API_URL;

//       if (editingJob) {
//         url = `${API_URL}/${editingJob.id}`; 
//         data.append("_method", "PUT"); 
      
//         response = await fetch(url, {
//           method: "POST", 
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       } else {
       
//         response = await fetch(url, {
//           method: "POST",
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       }

//       const resData = await response.json();
//       if (!response.ok) {
//         console.error("API error response:", resData);
//          const validationErrors = resData.errors ? Object.values(resData.errors).flat().join(' | ') : resData.message;
//         throw new Error(validationErrors || "فشل العملية");
//       }

     
//       await onJobAdded();

      
//       const successMsg = editingJob ? "تم تحديث الإعلان بنجاح!" : "تم إضافة الإعلان بنجاح!";
//       showNotification(successMsg, "success");
      
//       onClose();
//     } catch (err) {
//       console.error("Error:", err);
//       const errorMsg = err.message || "حدث خطأ أثناء الحفظ";
//       setSubmitError(errorMsg);
//       showNotification(errorMsg, "error");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   if (!isVisible) return null;

//   return (
//     <div
//       className="fixed inset-0 bg-opacity-50 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-lg p-6 w-[800px] shadow-2xl"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-center border-b pb-3 mb-4">
//           <h2 className="text-2xl font-bold text-gray-800">
//             {editingJob ? "تعديل إعلان التوظيف" : "إضافة إعلان توظيف جديد"}
//           </h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
//             <XMarkIcon className="w-6 h-6" />
//           </button>
//         </div>

//         <form onSubmit={handleEditSubmit}>
//           {/* image upload */}
//           <div
//             className="mb-4 border-2 border-dashed border-gray-300 p-4 rounded-lg text-center cursor-pointer hover:border-blue-500 transition-colors"
//             onClick={() => fileInputRef.current.click()}
//           >
//             <input
//               type="file"
//               accept="image/*"
//               ref={fileInputRef}
//               onChange={handleImageChange}
//               className="hidden"
//             />
//             {formData.imgPreview ? (
//               <div className="relative w-full h-32 overflow-hidden rounded-md mx-auto mb-2">
//                 <Image
//                   src={formData.imgPreview}
//                   alt="معاينة الصورة"
//                   fill
//                   className="object-contain"
//                   unoptimized
//                 />
//               </div>
//             ) : (
//               <div className="flex flex-col items-center justify-center">
//                 <PhotoIcon className="w-8 h-8 text-gray-500 mb-2" />
//                 <p className="text-sm text-gray-600">انقر لرفع صورة الإعلان</p>
//               </div>
//             )}
//           </div>

//           <div className="flex w-full gap-4">

//               <div className="mb-4 flex-1">
//                   <label htmlFor="department_id" className="block text-sm font-bold text-gray-700 mb-1">
//                       القسم التابع له الإعلان
//                   </label>
//                   <select
//                     id="department_id"
//                     name="department_id"
//                     value={formData.department_id}
//                     onChange={handleChange}
//                     required
                   
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   >
//                     <option value="" disabled>اختر قسماً</option>
//                     {departments?.map((dept) => (
//                       <option key={dept.id} value={dept.id}>
//                         {dept.name}
//                       </option>
//                     ))}
//                   </select>
//               </div>        

//               {/* الوظيفة التابع لها الإعلان (يأخذ نصف العرض) */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="job_id" className="block text-sm font-bold text-gray-700 mb-1">
//                       الوظيفة التابع لها الإعلان
//                   </label>
//                   <select
//                       id="job_id"
//                       name="job_id"
//                       value={formData.job_id}
//                       onChange={handleChange}
//                       required
//                       // 🛑 إضافة w-full للعنصر select
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   >
//                       <option value="" disabled>اختر وظيفة</option>

//                       {jobsList?.map((job) => (
//                           <option key={job.id} value={job.id}>
//                               {job.name}
//                           </option>
//                       ))}
//                   </select>
//               </div>
//           </div>
          
//           <div className="flex w-full gap-4">
//               {/* Start Date */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="start_date" className="block text-sm font-bold text-gray-700 mb-1">
//                       تاريخ بداية الإعلان
//                   </label>
//                   <input
//                       type="date"
//                       id="start_date"
//                       name="start_date"
//                       value={formData.start_date}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   />
//               </div>

//               {/* End Date */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="end_date" className="block text-sm font-bold text-gray-700 mb-1">
//                       تاريخ نهاية الإعلان
//                   </label>
//                   <input
//                       type="date"
//                       id="end_date"
//                       name="end_date"
//                       value={formData.end_date}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   />
//               </div>
//           </div>

//           <div className="mb-4 flex-1">
//               <TextField
//                   label="اسم الإعلان (عربي)"
//                   type="text"
//                   id="name_ar"
//                   name="name_ar"
//                   value={formData.name_ar}
//                   onChange={handleChange}
//                   required
//                   variant="outlined"
//                   fullWidth
//               />
//           </div>
    
//           {/* Description */}
//           <div className="mb-4 flex-1">
//               <TextField
//                   label="وصف الإعلان"
//                   multiline
//                   id="description"
//                   name="description" 
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows={3}
//                   fullWidth
//                   variant="outlined"
//               />
//           </div>

//           {/* status */}
//           <div className="mb-6 flex items-center justify-between">
//             <label className="text-sm font-medium text-gray-700">الحالة (نشط/غير نشط)</label>
//             <label htmlFor="status-switch" className="flex items-center cursor-pointer">
//               <div className="relative m-1">
//                 <input
//                   type="checkbox"
//                   id="status-switch"
//                   className="sr-only"
//                   checked={formData.status === "active"}
//                   onChange={handleStatusChange}
//                 />
//                 <div
//                   className={`block ${formData.status === "active" ? "bg-green-600" : "bg-gray-300"} w-10 h-5 rounded-full transition`}
//                 ></div>
//                 <div
//                   className={`dot absolute left-2 top-1 bg-white w-3 h-3 rounded-full transition transform ${formData.status === "active" ? "translate-x-full" : "translate-x-0"}`}
//                 ></div>
//               </div>
//               <div className="font-medium">{formData.status === "active" ? "نشط" : "غير نشط"}</div>
//             </label>
//           </div>

//           {submitError && <p className="text-red-500 text-sm mb-4 text-center">{submitError}</p>}

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"} cursor-pointer`}
//           >
//             {isSubmitting ? "جاري الحفظ..." : "حفظ"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };


// // ----------------------------------------------------
// // 📌 RecruitmentAds (Ads)
// // ----------------------------------------------------
// function RecruitmentAds() { 
//   const [ads, setAds] = useState([]); 
//   const [departments, setDepartments] = useState([]); 
//   const [jobsList, setJobsList] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingAd, setEditingAd] = useState(null); 
//   const [notification, setNotification] = useState({ message: null, type: 'success' });
  
  
//   const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
//   const [adToDelete, setAdToDelete] = useState(null); 


//   const [cacheBuster, setCacheBuster] = useState(Date.now());


//   const showNotification = (message, type = 'success', duration = 4000) => {
//     setNotification({ message, type });
//     setTimeout(() => {
//       setNotification({ message: null, type: 'success' });
//     }, duration);
//   };
  
 
//   const fetchDepartments = async () => {
//     try {
//         const response = await fetch(DEPARTMENTS_API_URL); 
//         if (!response.ok) throw new Error("فشل في جلب الأقسام.");
//         const result = await response.json();
        
//         const deptList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
//         setDepartments(deptList);
//     } catch (e) {
//         console.error("فشل في تحميل قائمة الأقسام:", e);
//     }
//   };

//   const fetchJobsList = async () => {
//     try {
//         const response = await fetch(JOBS_API_URL); 
//         if (!response.ok) throw new Error("فشل في جلب قائمة الوظائف.");
//         const result = await response.json();
        
//         const list = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
//         setJobsList(list);
//     } catch (e) {
//         console.error("فشل في تحميل قائمة الوظائف:", e);
//     }
//   };


//   const fetchAds = async () => { 
//     try {
      
//       const response = await fetch(`${API_URL}?t=${Date.now()}`, { headers: { "Accept-Language": "ar" } });
//       if (!response.ok) throw new Error(`خطأ في جلب البيانات: ${response.status}`);
//       const result = await response.json();

//       const rawList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];

//       const processedAds = rawList.map((ad) => { 
        
//         const name = ad.job?.name ?? (ad.description ?? ""); 
//         const cover = ad.job?.cover ?? ad.job?.img ?? "/images/jobs/default.png"; 
        
//         const description = ad.description ?? ""; 
        
//         const status = ad.status === "active" ? "نشط" : "غير نشط";
//         const departmentName = ad.department?.name || "غير محدد"; 
        
//         return {
//           ...ad,
//           name, 
//           description, 
//           cover, 
//           status,
//           departmentName,
//         };
//       });

//       setAds(processedAds); 
//       setError(null);
//     } catch (e) {
//       console.error("فشل في جلب إعلانات التوظيف:", e);
//       setError("فشل في تحميل قائمة إعلانات التوظيف.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleAdAdded = async () => { 
//     setIsModalOpen(false);
//     setEditingAd(null);
//     await fetchAds(); 
//     setCacheBuster(Date.now()); 
//   };

//   const handleEdit = (ad) => { 
//     setEditingAd(ad); 
//     setIsModalOpen(true);
//   };

//   const handleDeleteClick = (id) => {
//     setAdToDelete(id); 
//     setIsConfirmModalOpen(true);
//   };

//   const confirmDeletion = async () => {
//     setIsConfirmModalOpen(false);
//     if (!adToDelete) return;

//     try {
//       const response = await fetch(`${API_URL}/${adToDelete}`, { method: "DELETE", credentials: "include" });
//       if (!response.ok) throw new Error("فشل الحذف.");
      
//       showNotification("تم حذف الإعلان بنجاح.", "success");
//     } catch (e) {
//       showNotification(e.message || "حدث خطأ أثناء الحذف.", "error");
//     } finally {
//       setAdToDelete(null);
//       fetchAds(); 
//       setCacheBuster(Date.now()); 
//     }
//   };

//   const cancelDeletion = () => {
//     setIsConfirmModalOpen(false);
//     setAdToDelete(null);
//   };

//   useEffect(() => {
//     fetchDepartments(); 
//     fetchJobsList();
//     fetchAds(); 
//   }, []);

//   if (isLoading) return <div className="flex justify-center items-center h-screen text-3xl font-bold">جاري تحميل إعلانات التوظيف...</div>;
//   if (error) return <div className="flex justify-center items-center h-screen">{error}</div>;

//   return (
//     <div>
//       <h1 className="text-4xl mb-5">إعلانات التوظيف</h1> 
//       <div className="flex justify-end items-center">
//         <button
//           onClick={() => {
//             setEditingAd(null); 
//             setIsModalOpen(true);
//           }}
//           className="bg-green-500 text-white p-2 font-bold hover:bg-green-400 duration-300 rounded mb-2 flex items-center space-x-2 space-x-reverse text-xl cursor-pointer"
//         >
//           <span>إضافة إعلان</span>
//           <PlusIcon className="w-6 h-6" />
//         </button>
//       </div>

//       <div className="bg-white/50 p-8 w-full rounded-xl shadow-sm border border-gray-100">
//         {ads.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//             <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
//               <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
//               </svg>
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد إعلانات توظيف متاحة</h3>
//             <p className="text-gray-600 max-w-md text-center mb-6">
//                يمكنك إضافة إعلان جديد باستخدام زر "إضافة إعلان"
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
//             {ads.map((ad) => (
//             <div
//               key={ad.id}
//               className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full max-w-sm h-full flex flex-col relative"
//             >
//               <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse">
//                 <button onClick={() => handleEdit(ad)} className="p-1 bg-blue-500 rounded hover:bg-blue-600 cursor-pointer">
//                   <PencilSquareIcon className="w-5 h-5 text-white" />
//                 </button>
              
//                 <button onClick={() => handleDeleteClick(ad.id)} className="p-1 bg-red-500 rounded hover:bg-red-600 ms-2 cursor-pointer">
//                   <TrashIcon className="w-5 h-5 text-white" />
//                 </button>
//               </div>

//               <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
//                 <Image 
//                   src={`${ad.cover}?v=${cacheBuster}`} 
//                   alt={ad.name} 
//                   width={280} 
//                   height={180} 
//                   unoptimized 
//                   key={`${ad.cover}-${cacheBuster}`} 
//                   className="object-contain max-h-[160px]" 
//                 />
//               </div>

//               <div className="p-4 flex-1 flex flex-col justify-between">
//                 <div>
//                   <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{ad.name}</h1>
                 
//                   <p className="text-center text-sm font-medium text-gray-600 mb-2">{ad.departmentName}</p>
//                   <p className="text-gray-600 text-sm mb-3 line-clamp-3 text-center">{ad.description}</p>
//                 </div>

//                 <div className="text-center mt-auto">
//                   <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${ad.status === "نشط" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
//                     {ad.status}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//           </div>
//         )}
//       </div>

//       <AddJobModal 
//         isVisible={isModalOpen} 
//         onClose={() => setIsModalOpen(false)} 
//         onJobAdded={handleAdAdded} 
//         editingJob={editingAd} 
//         showNotification={showNotification} 
//         departments={departments} 
//         jobsList={jobsList} 
//       />

      
//       <ConfirmModal
//         isVisible={isConfirmModalOpen}
//         message="هل أنت متأكد من حذف هذا الإعلان؟ لا يمكن التراجع عن هذا الإجراء."
//         onConfirm={confirmDeletion}
//         onCancel={cancelDeletion}
//       />

    
//       <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: null, type: 'success' })} />
//     </div>
//   );
// }

// export default RecruitmentAds;







// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import TextField from "@mui/material/TextField";
// import {
//   PlusIcon,
//   XMarkIcon,
//   PhotoIcon,
//   PencilSquareIcon,
//   TrashIcon,
//   CheckCircleIcon,
//   ExclamationCircleIcon,
// } from "@heroicons/react/24/outline";
// import Image from "next/image";


// const API_URL = "/api/v1/jobposts"; 
// const JOBS_API_URL = "/api/v1/jobs";
// const DEPARTMENTS_API_URL = "/api/v1/departments";

// // ----------------------------------------------------
// // 📌 Notification
// // ----------------------------------------------------
// const Notification = ({ message, type, onClose }) => {
//   if (!message) return null;

//   const isSuccess = type === "success";
//   const bgColor = isSuccess ? "bg-green-700" : "bg-red-500";
//   const Icon = isSuccess ? CheckCircleIcon : ExclamationCircleIcon;

 
//   useEffect(() => {
//     const timer = setTimeout(onClose, 4000);
//     return () => clearTimeout(timer);
//   }, [message, onClose]);

//   return (
//     <div className="fixed top-4 right-4 z-[100] w-full max-w-xs shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
//       <div className={`p-4 flex items-start space-x-3 space-x-reverse ${bgColor} text-white`}>
//         <div className="flex-shrink-0 pt-1">
//           <Icon className="h-6 w-6" aria-hidden="true" />
//         </div>
//         <div className="flex-1 w-0">
//           <p className="text-sm font-medium">{message}</p>
//         </div>
//         <div className="flex-shrink-0 flex">
//           <button
//             onClick={onClose}
//             className="inline-flex text-white hover:text-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
//           >
//             <span className="sr-only">إغلاق</span>
//             <XMarkIcon className="h-5 w-5" aria-hidden="true" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


// // ----------------------------------------------------
// // 📌 Confirm Modal
// // ----------------------------------------------------
// const ConfirmModal = ({ isVisible, message, onConfirm, onCancel }) => {
//   if (!isVisible) return null;

//   return (
//     <div
//       className="fixed inset-0 bg-opacity-50 bg-black/50 backdrop-blur-sm flex justify-center items-center z-[90] p-4"
//       onClick={onCancel}
//     >
//       <div
//         className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl transform transition-all"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="text-center">
//           <ExclamationCircleIcon className="mx-auto h-12 w-12 text-red-500" />
//           <h3 className="mt-2 text-lg leading-6 font-bold text-gray-900">تأكيد الحذف</h3>
//           <div className="mt-2">
//             <p className="text-md font-bold text-gray-500">{message}</p>
//           </div>
//         </div>

//         <div className="mt-5 sm:mt-6 sm:flex sm:flex-row-reverse space-x-3 space-x-reverse">
          
//           <button
//             type="button"
//             className="cursor-pointer w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
//             onClick={onConfirm}
//           >
//             نعم
//           </button>
          
          
//           <button
//             type="button"
//             className="cursor-pointer mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm"
//             onClick={onCancel}
//           >
//            إلغاء
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


// // ----------------------------------------------------
// // 📌 Add Job Modal (add / edit)
// // ----------------------------------------------------
// const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob, showNotification, departments, jobsList }) => {
  
//   const [formData, setFormData] = useState({
//     name_ar: "", 
//     description: "", 
//     status: "active",
//     imgFile: null,
//     imgPreview: null,
//     department_id: "",
//     job_id: "", 
//     start_date: "",
//     end_date: "", 
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitError, setSubmitError] = useState(null);
//   const fileInputRef = useRef(null);

 
//   useEffect(() => {
//     if (editingJob) {
      
//       const nameValue = editingJob.job?.name ?? (typeof editingJob.name === "object" ? (editingJob.name.ar ?? editingJob.name.en ?? "") : (editingJob.name ?? ""));
//       const descriptionValue = editingJob.description ?? "";
      
//       setFormData({
//         name_ar: nameValue,
//         description: descriptionValue,
//         status: editingJob.status === "نشط" ? "active" : "inactive",
//         imgFile: null,
//         imgPreview: editingJob.job?.cover || editingJob.job?.img || editingJob.cover || editingJob.img || null,
//         department_id: editingJob.department?.id?.toString() || "",
        
//         job_id: editingJob.job?.id?.toString() || "", 
//         start_date: editingJob.start_date?.split('T')[0] || "", 
//         end_date: editingJob.end_date?.split('T')[0] || "",
//       });
//     } else {
//       resetForm();
//     }
//   }, [editingJob]);


//   useEffect(() => {
//     if (isVisible && !editingJob) {
//       resetForm();
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     }
//   }, [isVisible, editingJob]);

//   const resetForm = () => {
    
//     setFormData({
//       name_ar: "",
//       description: "",
//       status: "active",
//       imgFile: null,
//       imgPreview: null,
//       department_id: "", 
//       job_id: "",
//       start_date: "",
//       end_date: "",
//     });
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleStatusChange = () => {
//     setFormData((prev) => ({
//       ...prev,
//       status: prev.status === "active" ? "inactive" : "active",
//     }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) {
//       setFormData(prev => ({
//         ...prev,
//         imgFile: null,
//         imgPreview: editingJob?.cover || editingJob?.job?.cover || null
//       }));
//       return;
//     }

//     // Validate file type
//     const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
//     if (!validImageTypes.includes(file.type)) {
//       showNotification('الرجاء رفع صورة بصيغة صحيحة (JPEG, PNG, JPG, GIF)', 'error');
//       e.target.value = ''; // Clear the file input
//       return;
//     }

//     // Validate file size (5MB max)
//     const maxSize = 5 * 1024 * 1024; // 5MB
//     if (file.size > maxSize) {
//       showNotification('حجم الصورة يجب أن لا يتجاوز 5 ميجابايت', 'error');
//       e.target.value = ''; // Clear the file input
//       return;
//     }

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setFormData(prev => ({
//         ...prev,
//         imgFile: file,
//         imgPreview: reader.result,
//       }));
//     };
//     reader.onerror = () => {
//       showNotification('حدث خطأ أثناء قراءة الملف', 'error');
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleEditSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setSubmitError(null);

//     try {
//       const data = new FormData();
      
//       data.append("name", formData.name_ar); 
//       data.append("description", formData.description); 
      
//       data.append("status", formData.status);
//       data.append("department_id", formData.department_id); 
      
//       data.append("job_id", formData.job_id);
//       data.append("start_date", formData.start_date); 
//       data.append("end_date", formData.end_date); 
      
//       if (formData.imgFile) {
//         // Ensure we're appending the actual File object, not a string or other value
//         data.append("cover", formData.imgFile, formData.imgFile.name);
//       } else if (editingJob?.cover) {
//         // If editing and no new image was selected, keep the existing one
//         data.append("cover", editingJob.cover);
//       }

//       let response;
//       let url = API_URL;

//       if (editingJob) {
//         url = `${API_URL}/${editingJob.id}`; 
//         data.append("_method", "PUT"); 
      
//         response = await fetch(url, {
//           method: "POST", 
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       } else {
       
//         response = await fetch(url, {
//           method: "POST",
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       }

//       const resData = await response.json();
//       if (!response.ok) {
//         console.error("API error response:", resData);
//          const validationErrors = resData.errors ? Object.values(resData.errors).flat().join(' | ') : resData.message;
//         throw new Error(validationErrors || "فشل العملية");
//       }

     
//       await onJobAdded();

      
//       const successMsg = editingJob ? "تم تحديث الإعلان بنجاح!" : "تم إضافة الإعلان بنجاح!";
//       showNotification(successMsg, "success");
      
//       onClose();
//     } catch (err) {
//       console.error("Error:", err);
//       const errorMsg = err.message || "حدث خطأ أثناء الحفظ";
//       setSubmitError(errorMsg);
//       showNotification(errorMsg, "error");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   if (!isVisible) return null;

//   return (
//     <div
//       className="fixed inset-0 bg-opacity-50 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-lg p-6 w-[800px] shadow-2xl"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-center border-b pb-3 mb-4">
//           <h2 className="text-2xl font-bold text-gray-800">
//             {editingJob ? "تعديل إعلان التوظيف" : "إضافة إعلان توظيف جديد"}
//           </h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
//             <XMarkIcon className="w-6 h-6" />
//           </button>
//         </div>

//         <form onSubmit={handleEditSubmit}>
//           {/* image upload */}
//           <div
//             className="mb-4 border-2 border-dashed border-gray-300 p-4 rounded-lg text-center cursor-pointer hover:border-blue-500 transition-colors"
//             onClick={() => fileInputRef.current.click()}
//           >
//             <input
//               type="file"
//               accept="image/*"
//               ref={fileInputRef}
//               onChange={handleImageChange}
//               className="hidden"
//             />
//             {formData.imgPreview ? (
//               <div className="relative w-full h-32 overflow-hidden rounded-md mx-auto mb-2">
//                 <Image
//                   src={formData.imgPreview}
//                   alt="معاينة الصورة"
//                   fill
//                   className="object-contain"
//                   unoptimized
//                 />
//               </div>
//             ) : (
//               <div className="flex flex-col items-center justify-center">
//                 <PhotoIcon className="w-8 h-8 text-gray-500 mb-2" />
//                 <p className="text-sm text-gray-600">انقر لرفع صورة الإعلان</p>
//               </div>
//             )}
//           </div>

//           <div className="flex w-full gap-4">

//               <div className="mb-4 flex-1">
//                   <label htmlFor="department_id" className="block text-sm font-bold text-gray-700 mb-1">
//                       القسم التابع له الإعلان
//                   </label>
//                   <select
//                     id="department_id"
//                     name="department_id"
//                     value={formData.department_id}
//                     onChange={handleChange}
//                     required
                   
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   >
//                     <option value="" disabled>اختر قسماً</option>
//                     {departments?.map((dept) => (
//                       <option key={dept.id} value={dept.id}>
//                         {dept.name}
//                       </option>
//                     ))}
//                   </select>
//               </div>        

//               {/* الوظيفة التابع لها الإعلان (يأخذ نصف العرض) */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="job_id" className="block text-sm font-bold text-gray-700 mb-1">
//                       الوظيفة التابع لها الإعلان
//                   </label>
//                   <select
//                       id="job_id"
//                       name="job_id"
//                       value={formData.job_id}
//                       onChange={handleChange}
//                       required
//                       // 🛑 إضافة w-full للعنصر select
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   >
//                       <option value="" disabled>اختر وظيفة</option>

//                       {jobsList?.map((job) => (
//                           <option key={job.id} value={job.id}>
//                               {job.name}
//                           </option>
//                       ))}
//                   </select>
//               </div>
//           </div>
          
//           <div className="flex w-full gap-4">
//               {/* Start Date */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="start_date" className="block text-sm font-bold text-gray-700 mb-1">
//                       تاريخ بداية الإعلان
//                   </label>
//                   <input
//                       type="date"
//                       id="start_date"
//                       name="start_date"
//                       value={formData.start_date}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   />
//               </div>

//               {/* End Date */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="end_date" className="block text-sm font-bold text-gray-700 mb-1">
//                       تاريخ نهاية الإعلان
//                   </label>
//                   <input
//                       type="date"
//                       id="end_date"
//                       name="end_date"
//                       value={formData.end_date}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   />
//               </div>
//           </div>

//           <div className="flex w-full gap-4">
//               {/* salary range */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="salary_range" className="block text-sm font-bold text-gray-700 mb-1">
//                      الراتب
//                   </label>
//                   <input
//                       type="number"
//                       id="salary_range"
//                       name="salary_range"
//                       value={formData.start_date}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   />
//               </div>

//               {/* Emp count */}
//               <div className="mb-4 flex-1">
//                   <label htmlFor="end_date" className="block text-sm font-bold text-gray-700 mb-1">
//                       العدد المطلوب للوظيفة
//                   </label>
//                   <input
//                       type="number"
//                       id="end_date"
//                       name="end_date"
//                       value={formData.end_date}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   />
//               </div>
//           </div>
                    
//           <div className="mb-4 flex-1">
//                   <label htmlFor="job_id" className="block text-sm font-bold text-gray-700 mb-1">
//                       دوام العمل
//                   </label>
//                   <select
//                       id="job_id"
//                       name="job_id"
//                       value={formData.job_id}
//                       onChange={handleChange}
//                       required
//                       // 🛑 إضافة w-full للعنصر select
//                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//                   >
//                       <option value="" disabled>دوام العمل</option>

//                       <option value="full-time">دوام كامل</option>
//                       <option value="part-time">دوام جزئي</option>
                      
//                   </select>
//               </div>
          

//           <div className="mb-4 flex-1">
//               <TextField
//                   label="اسم الإعلان (عربي)"
//                   type="text"
//                   id="name_ar"
//                   name="name_ar"
//                   value={formData.name_ar}
//                   onChange={handleChange}
//                   required
//                   variant="outlined"
//                   fullWidth
//               />
//           </div>
    
//           {/* Description */}
//           <div className="mb-4 flex-1">
//               <TextField
//                   label="وصف الإعلان"
//                   multiline
//                   id="description"
//                   name="description" 
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows={3}
//                   fullWidth
//                   variant="outlined"
//               />
//           </div>

//           {/* status */}
//           <div className="mb-6 flex items-center justify-between">
//             <label className="text-sm font-medium text-gray-700">الحالة (نشط/غير نشط)</label>
//             <label htmlFor="status-switch" className="flex items-center cursor-pointer">
//               <div className="relative m-1">
//                 <input
//                   type="checkbox"
//                   id="status-switch"
//                   className="sr-only"
//                   checked={formData.status === "active"}
//                   onChange={handleStatusChange}
//                 />
//                 <div
//                   className={`block ${formData.status === "active" ? "bg-green-600" : "bg-gray-300"} w-10 h-5 rounded-full transition`}
//                 ></div>
//                 <div
//                   className={`dot absolute left-2 top-1 bg-white w-3 h-3 rounded-full transition transform ${formData.status === "active" ? "translate-x-full" : "translate-x-0"}`}
//                 ></div>
//               </div>
//               <div className="font-medium">{formData.status === "active" ? "نشط" : "غير نشط"}</div>
//             </label>
//           </div>

//           {submitError && <p className="text-red-500 text-sm mb-4 text-center">{submitError}</p>}

//           <button
//             type="submit"
//             disabled={isSubmitting}
//             className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"} cursor-pointer`}
//           >
//             {isSubmitting ? "جاري الحفظ..." : "حفظ"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };


// // ----------------------------------------------------
// // 📌 RecruitmentAds (Ads)
// // ----------------------------------------------------
// function RecruitmentAds() { 
//   const [ads, setAds] = useState([]); 
//   const [departments, setDepartments] = useState([]); 
//   const [jobsList, setJobsList] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingAd, setEditingAd] = useState(null); 
//   const [notification, setNotification] = useState({ message: null, type: 'success' });
  
  
//   const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
//   const [adToDelete, setAdToDelete] = useState(null); 


//   const [cacheBuster, setCacheBuster] = useState(Date.now());


//   const showNotification = (message, type = 'success', duration = 4000) => {
//     setNotification({ message, type });
//     setTimeout(() => {
//       setNotification({ message: null, type: 'success' });
//     }, duration);
//   };
  
 
//   const fetchDepartments = async () => {
//     try {
//         const response = await fetch(DEPARTMENTS_API_URL); 
//         if (!response.ok) throw new Error("فشل في جلب الأقسام.");
//         const result = await response.json();
        
//         const deptList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
//         setDepartments(deptList);
//     } catch (e) {
//         console.error("فشل في تحميل قائمة الأقسام:", e);
//     }
//   };

//   const fetchJobsList = async () => {
//     try {
//         const response = await fetch(JOBS_API_URL); 
//         if (!response.ok) throw new Error("فشل في جلب قائمة الوظائف.");
//         const result = await response.json();
        
//         const list = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
//         setJobsList(list);
//     } catch (e) {
//         console.error("فشل في تحميل قائمة الوظائف:", e);
//     }
//   };


//   const fetchAds = async () => { 
//     try {
      
//       const response = await fetch(`${API_URL}?t=${Date.now()}`, { headers: { "Accept-Language": "ar" } });
//       if (!response.ok) throw new Error(`خطأ في جلب البيانات: ${response.status}`);
//       const result = await response.json();

//       const rawList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];

//       const processedAds = rawList.map((ad) => { 
        
//         const name = ad.job?.name ?? (ad.description ?? ""); 
//         const cover = ad.job?.cover ?? ad.job?.img ?? "/images/jobs/default.png"; 
        
//         const description = ad.description ?? ""; 
        
//         const status = ad.status === "active" ? "نشط" : "غير نشط";
//         const departmentName = ad.department?.name || "غير محدد"; 
        
//         return {
//           ...ad,
//           name, 
//           description, 
//           cover, 
//           status,
//           departmentName,
//         };
//       });

//       setAds(processedAds); 
//       setError(null);
//     } catch (e) {
//       console.error("فشل في جلب إعلانات التوظيف:", e);
//       setError("فشل في تحميل قائمة إعلانات التوظيف.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleAdAdded = async () => { 
//     setIsModalOpen(false);
//     setEditingAd(null);
//     await fetchAds(); 
//     setCacheBuster(Date.now()); 
//   };

//   const handleEdit = (ad) => { 
//     setEditingAd(ad); 
//     setIsModalOpen(true);
//   };

//   const handleDeleteClick = (id) => {
//     setAdToDelete(id); 
//     setIsConfirmModalOpen(true);
//   };

//   const confirmDeletion = async () => {
//     setIsConfirmModalOpen(false);
//     if (!adToDelete) return;

//     try {
//       const response = await fetch(`${API_URL}/${adToDelete}`, { method: "DELETE", credentials: "include" });
//       if (!response.ok) throw new Error("فشل الحذف.");
      
//       showNotification("تم حذف الإعلان بنجاح.", "success");
//     } catch (e) {
//       showNotification(e.message || "حدث خطأ أثناء الحذف.", "error");
//     } finally {
//       setAdToDelete(null);
//       fetchAds(); 
//       setCacheBuster(Date.now()); 
//     }
//   };

//   const cancelDeletion = () => {
//     setIsConfirmModalOpen(false);
//     setAdToDelete(null);
//   };

//   useEffect(() => {
//     fetchDepartments(); 
//     fetchJobsList();
//     fetchAds(); 
//   }, []);

//   if (isLoading) return <div className="flex justify-center items-center h-screen text-3xl font-bold">جاري تحميل إعلانات التوظيف...</div>;
//   if (error) return <div className="flex justify-center items-center h-screen">{error}</div>;

//   return (
//     <div>
//       <h1 className="text-4xl mb-5">إعلانات التوظيف</h1> 
//       <div className="flex justify-end items-center">
//         <button
//           onClick={() => {
//             setEditingAd(null); 
//             setIsModalOpen(true);
//           }}
//           className="bg-green-500 text-white p-2 font-bold hover:bg-green-400 duration-300 rounded mb-2 flex items-center space-x-2 space-x-reverse text-xl cursor-pointer"
//         >
//           <span>إضافة إعلان</span>
//           <PlusIcon className="w-6 h-6" />
//         </button>
//       </div>

//       <div className="bg-white/50 p-8 w-full rounded-xl shadow-sm border border-gray-100">
//         {ads.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//             <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
//               <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
//               </svg>
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد إعلانات توظيف متاحة في الوقت الحالي</h3>
//             <p className="text-gray-600 max-w-md text-center mb-6">
//              . يمكنك إضافة إعلانات جديدة باستخدام زر "إضافة إعلان"
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
//             {ads.map((ad) => (
//             <div
//               key={ad.id}
//               className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full max-w-sm h-full flex flex-col relative"
//             >
//               <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse">
//                 <button onClick={() => handleEdit(ad)} className="p-1 bg-blue-500 rounded hover:bg-blue-600 cursor-pointer">
//                   <PencilSquareIcon className="w-5 h-5 text-white" />
//                 </button>
              
//                 <button onClick={() => handleDeleteClick(ad.id)} className="p-1 bg-red-500 rounded hover:bg-red-600 ms-2 cursor-pointer">
//                   <TrashIcon className="w-5 h-5 text-white" />
//                 </button>
//               </div>

//               <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
//                 <Image 
//                   src={`${ad.cover}?v=${cacheBuster}`} 
//                   alt={ad.name} 
//                   width={280} 
//                   height={180} 
//                   unoptimized 
//                   key={`${ad.cover}-${cacheBuster}`} 
//                   className="object-contain max-h-[160px]" 
//                 />
//               </div>

//               <div className="p-4 flex-1 flex flex-col justify-between">
//                 <div>
//                   <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{ad.name}</h1>
                 
//                   <p className="text-center text-sm font-medium text-gray-600 mb-2">{ad.departmentName}</p>
//                   <p className="text-gray-600 text-sm mb-3 line-clamp-3 text-center">{ad.description}</p>
//                 </div>

//                 <div className="text-center mt-auto">
//                   <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${ad.status === "نشط" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
//                     {ad.status}
//                   </span>
//                 </div>
//               </div>
//             </div>
//             ))}
//           </div>
//         )}
//       </div>

//       <AddJobModal 
//         isVisible={isModalOpen} 
//         onClose={() => setIsModalOpen(false)} 
//         onJobAdded={handleAdAdded} 
//         editingJob={editingAd} 
//         showNotification={showNotification} 
//         departments={departments} 
//         jobsList={jobsList} 
//       />

      
//       <ConfirmModal
//         isVisible={isConfirmModalOpen}
//         message="هل أنت متأكد من حذف هذا الإعلان؟ لا يمكن التراجع عن هذا الإجراء."
//         onConfirm={confirmDeletion}
//         onCancel={cancelDeletion}
//       />

    
//       <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: null, type: 'success' })} />
//     </div>
//   );
// }

// export default RecruitmentAds;







"use client";

import React, { useState, useEffect, useRef } from "react";
import TextField from "@mui/material/TextField";
import {
  PlusIcon,
  XMarkIcon,
  PhotoIcon,
  PencilSquareIcon,
  TrashIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";


const API_URL = "/api/v1/jobposts"; 
const JOBS_API_URL = "/api/v1/jobs";
const DEPARTMENTS_API_URL = "/api/v1/departments";

// ----------------------------------------------------
// 📌 Notification
// ----------------------------------------------------
const Notification = ({ message, type, onClose }) => {
  if (!message) return null;

  const isSuccess = type === "success";
  const bgColor = isSuccess ? "bg-green-700" : "bg-red-500";
  const Icon = isSuccess ? CheckCircleIcon : ExclamationCircleIcon;

 
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div className="fixed top-4 right-4 z-[100] w-full max-w-xs shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
      <div className={`p-4 flex items-start space-x-3 space-x-reverse ${bgColor} text-white`}>
        <div className="flex-shrink-0 pt-1">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="flex-1 w-0">
          <p className="text-sm font-medium">{message}</p>
        </div>
        <div className="flex-shrink-0 flex">
          <button
            onClick={onClose}
            className="inline-flex text-white hover:text-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
          >
            <span className="sr-only">إغلاق</span>
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};


// ----------------------------------------------------
// 📌 Confirm Modal
// ----------------------------------------------------
const ConfirmModal = ({ isVisible, message, onConfirm, onCancel }) => {
  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 bg-opacity-50 bg-black/50 backdrop-blur-sm flex justify-center items-center z-[90] p-4"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <ExclamationCircleIcon className="mx-auto h-12 w-12 text-red-500" />
          <h3 className="mt-2 text-lg leading-6 font-bold text-gray-900">تأكيد الحذف</h3>
          <div className="mt-2">
            <p className="text-md font-bold text-gray-500">{message}</p>
          </div>
        </div>

        <div className="mt-5 sm:mt-6 sm:flex sm:flex-row-reverse space-x-3 space-x-reverse">
          
          <button
            type="button"
            className="cursor-pointer w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm"
            onClick={onConfirm}
          >
            نعم
          </button>
          
          
          <button
            type="button"
            className="cursor-pointer mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm"
            onClick={onCancel}
          >
           إلغاء
          </button>
        </div>
      </div>
    </div>
  );
};


// ----------------------------------------------------
// 📌 Add Job Modal (add / edit)
// ----------------------------------------------------
const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob, showNotification, departments, jobsList }) => {
  
  const [formData, setFormData] = useState({
    name_ar: "", 
    description: "", 
    status: "active",
    imgFile: null,
    imgPreview: null,
    department_id: "",
    job_id: "", 
    start_date: "",
    end_date: "",
    // 💡 الحقول المحدثة
    salary_range: "",
    emp_count: "",
    contract_type: "full_time", // افتراضي
    work_type: "on_site", // افتراضي
    // 🛑 تم إزالة حقل location
    qualifications: "", // تم الاحتفاظ به
    // -------------------
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const fileInputRef = useRef(null);

 
  useEffect(() => {
    if (editingJob) {
      
      const nameValue = editingJob.job?.name ?? (typeof editingJob.name === "object" ? (editingJob.name.ar ?? editingJob.name.en ?? "") : (editingJob.name ?? ""));
      const descriptionValue = editingJob.description ?? "";
      
      setFormData({
        name_ar: nameValue,
        description: descriptionValue,
        status: editingJob.status === "نشط" ? "active" : "inactive",
        imgFile: null,
        imgPreview: editingJob.job?.cover || editingJob.job?.img || editingJob.cover || editingJob.img || null,
        department_id: editingJob.department?.id?.toString() || "",
        
        job_id: editingJob.job?.id?.toString() || "", 
        start_date: editingJob.start_date?.split('T')[0] || "", 
        end_date: editingJob.end_date?.split('T')[0] || "",
        // 💡 قراءة الحقول الجديدة وتوفير قيم افتراضية
        salary_range: editingJob.salary_range?.toString().split('.')[0] || "",
        emp_count: editingJob.emp_count?.toString() || "",
        contract_type: editingJob.contract_type || "full_time",
        work_type: editingJob.work_type || "on_site",
        // 🛑 تم تجاهل location هنا
        qualifications: editingJob.qualifications || "", 
      });
    } else {
      resetForm();
    }
  }, [editingJob]);


  useEffect(() => {
    if (isVisible && !editingJob) {
      resetForm();
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [isVisible, editingJob]);

  const resetForm = () => {
    
    setFormData({
      name_ar: "",
      description: "",
      status: "active",
      imgFile: null,
      imgPreview: null,
      department_id: "", 
      job_id: "",
      start_date: "",
      end_date: "",
      // 💡 الحقول الجديدة عند إعادة التعيين
      salary_range: "",
      emp_count: "",
      contract_type: "full_time",
      work_type: "on_site",
      // 🛑 تم تجاهل location هنا
      qualifications: "", 
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleStatusChange = () => {
    setFormData((prev) => ({
      ...prev,
      status: prev.status === "active" ? "inactive" : "active",
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFormData(prev => ({
        ...prev,
        imgFile: null,
        imgPreview: editingJob?.cover || editingJob?.job?.cover || null
      }));
      return;
    }

    // Validate file type
    const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
    if (!validImageTypes.includes(file.type)) {
      showNotification('الرجاء رفع صورة بصيغة صحيحة (JPEG, PNG, JPG, GIF)', 'error');
      e.target.value = ''; // Clear the file input
      return;
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      showNotification('حجم الصورة يجب أن لا يتجاوز 5 ميجابايت', 'error');
      e.target.value = ''; // Clear the file input
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({
        ...prev,
        imgFile: file,
        imgPreview: reader.result,
      }));
    };
    reader.onerror = () => {
      showNotification('حدث خطأ أثناء قراءة الملف', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const data = new FormData();
      
      // 🛑 الحقول الأساسية
      data.append("name", formData.name_ar); 
      data.append("description", formData.description); 
      data.append("status", formData.status);
      data.append("department_id", formData.department_id); 
      data.append("job_id", formData.job_id); // معرف الوظيفة التابع لها الإعلان
      data.append("start_date", formData.start_date); 
      data.append("end_date", formData.end_date); 
      
      // 💡 الحقول الجديدة المرسلة للخلفية
      data.append("salary_range", formData.salary_range);
      data.append("emp_count", formData.emp_count);
      data.append("contract_type", formData.contract_type);
      data.append("work_type", formData.work_type);
      // 🛑 تم إزالة حقل location
      data.append("qualifications", formData.qualifications);
      // -----------------

      if (formData.imgFile) {
        data.append("cover", formData.imgFile, formData.imgFile.name);
      } else if (editingJob?.cover) {
        data.append("cover", editingJob.cover);
      }

      let response;
      let url = API_URL;

      if (editingJob) {
        url = `${API_URL}/${editingJob.id}`; 
        data.append("_method", "PUT"); 
      
        response = await fetch(url, {
          method: "POST", 
          headers: { Accept: "application/json" },
          credentials: "include",
          body: data,
        });
      } else {
       
        response = await fetch(url, {
          method: "POST",
          headers: { Accept: "application/json" },
          credentials: "include",
          body: data,
        });
      }

      const resData = await response.json();
      if (!response.ok) {
        console.error("API error response:", resData);
         const validationErrors = resData.errors ? Object.values(resData.errors).flat().join(' | ') : resData.message;
        throw new Error(validationErrors || "فشل العملية");
      }

     
      await onJobAdded();

      
      const successMsg = editingJob ? "تم تحديث الإعلان بنجاح!" : "تم إضافة الإعلان بنجاح!";
      showNotification(successMsg, "success");
      
      onClose();
    } catch (err) {
      console.error("Error:", err);
      const errorMsg = err.message || "حدث خطأ أثناء الحفظ";
      setSubmitError(errorMsg);
      showNotification(errorMsg, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 bg-opacity-50 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 w-[800px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            {editingJob ? "تعديل إعلان التوظيف" : "إضافة إعلان توظيف جديد"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleEditSubmit}>
          {/* image upload */}
          <div
            className="mb-4 border-2 border-dashed border-gray-300 p-4 rounded-lg text-center cursor-pointer hover:border-blue-500 transition-colors"
            onClick={() => fileInputRef.current.click()}
          >
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
            />
            {formData.imgPreview ? (
              <div className="relative w-full h-32 overflow-hidden rounded-md mx-auto mb-2">
                <Image
                  src={formData.imgPreview}
                  alt="معاينة الصورة"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <PhotoIcon className="w-8 h-8 text-gray-500 mb-2" />
                <p className="text-sm text-gray-600">انقر لرفع صورة الإعلان</p>
              </div>
            )}
          </div>

          <div className="flex w-full gap-4">

              {/* 1. القسم التابع له الإعلان */}
              <div className="mb-4 flex-1">
                  <label htmlFor="department_id" className="block text-sm font-bold text-gray-700 mb-1">
                      القسم التابع له الإعلان
                  </label>
                  <select
                    id="department_id"
                    name="department_id"
                    value={formData.department_id}
                    onChange={handleChange}
                    required
                   
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="" disabled>اختر قسماً</option>
                    {departments?.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
              </div>        

              {/* 2. الوظيفة التابع لها الإعلان */}
              <div className="mb-4 flex-1">
                  <label htmlFor="job_id" className="block text-sm font-bold text-gray-700 mb-1">
                      الوظيفة التابع لها الإعلان
                  </label>
                  <select
                      id="job_id"
                      name="job_id"
                      value={formData.job_id}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                      <option value="" disabled>اختر وظيفة</option>

                      {jobsList?.map((job) => (
                          <option key={job.id} value={job.id}>
                              {job.name}
                          </option>
                      ))}
                  </select>
              </div>
          </div>
          
          <div className="flex w-full gap-4">
              {/* 3. تاريخ بداية الإعلان */}
              <div className="mb-4 flex-1">
                  <label htmlFor="start_date" className="block text-sm font-bold text-gray-700 mb-1">
                      تاريخ بداية الإعلان
                  </label>
                  <input
                      type="date"
                      id="start_date"
                      name="start_date"
                      value={formData.start_date}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
              </div>

              {/* 4. تاريخ نهاية الإعلان */}
              <div className="mb-4 flex-1">
                  <label htmlFor="end_date" className="block text-sm font-bold text-gray-700 mb-1">
                      تاريخ نهاية الإعلان
                  </label>
                  <input
                      type="date"
                      id="end_date"
                      name="end_date"
                      value={formData.end_date}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
              </div>
          </div>

          <div className="flex w-full gap-4">
              {/* 5. حقل الراتب (salary_range) */}
              <div className="mb-4 flex-1">
                  <label htmlFor="salary_range" className="block text-sm font-bold text-gray-700 mb-1">
                     الراتب (رقم)
                  </label>
                  <input
                      type="number"
                      id="salary_range"
                      name="salary_range"
                      value={formData.salary_range}
                      onChange={handleChange}
                      // required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
              </div>

              {/* 6. حقل العدد المطلوب (emp_count) */}
              <div className="mb-4 flex-1">
                  <label htmlFor="emp_count" className="block text-sm font-bold text-gray-700 mb-1">
                      العدد المطلوب للوظيفة
                  </label>
                  <input
                      type="number"
                      id="emp_count"
                      name="emp_count"
                      value={formData.emp_count}
                      onChange={handleChange}
                      // required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
              </div>
          </div>
                    
          <div className="flex w-full gap-4">
              {/* 7. نوع العقد (contract_type) */}
              <div className="mb-4 flex-1">
                  <label htmlFor="contract_type" className="block text-sm font-bold text-gray-700 mb-1">
                      نوع العقد
                  </label>
                  <select
                      id="contract_type"
                      name="contract_type"
                      value={formData.contract_type}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                      <option value="full_time">دوام كامل</option>
                      <option value="part_time">دوام جزئي</option>
                      <option value="freelance">عمل حر</option>
                      <option value="internship">تدريب</option>
                      
                  </select>
              </div>

              {/* 8. دوام العمل (work_type) */}
              <div className="mb-4 flex-1">
                  <label htmlFor="work_type" className="block text-sm font-bold text-gray-700 mb-1">
                      دوام العمل
                  </label>
                  <select
                      id="work_type"
                      name="work_type"
                      value={formData.work_type}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                      <option value="on_site">في الموقع (On-Site)</option>
                      <option value="remote">عن بعد (Remote)</option>
                      <option value="hybrid">مختلط (Hybrid)</option>
                      <option value="field">ميداني (Field)</option>
                      
                  </select>
              </div>
          </div>
          

          <div className="mb-4 flex-1">
              <TextField
                  label="اسم الإعلان (عربي)"
                  type="text"
                  id="name_ar"
                  name="name_ar"
                  value={formData.name_ar}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  fullWidth
              />
          </div>
    
          {/* 🛑 الوصف والمؤهلات في صف واحد */}
          <div className="flex w-full gap-4">
              {/* الوصف (Description) */}
              <div className="mb-4 flex-1">
                  <TextField
                      label="وصف الإعلان"
                      multiline
                      id="description"
                      name="description" 
                      value={formData.description}
                      onChange={handleChange}
                      rows={3}
                      fullWidth
                      variant="outlined"
                  />
              </div>

              {/* المؤهلات (qualifications) */}
              <div className="mb-4 flex-1">
                  <TextField
                      label="المؤهلات المطلوبة"
                      multiline
                      id="qualifications"
                      name="qualifications" 
                      value={formData.qualifications}
                      onChange={handleChange}
                      rows={3}
                      fullWidth
                      variant="outlined"
                  />
              </div>
          </div>
          {/* 🛑 نهاية صف الوصف والمؤهلات */}

          {/* status */}
          <div className="mb-6 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">الحالة (نشط/غير نشط)</label>
            <label htmlFor="status-switch" className="flex items-center cursor-pointer">
              <div className="relative m-1">
                <input
                  type="checkbox"
                  id="status-switch"
                  className="sr-only"
                  checked={formData.status === "active"}
                  onChange={handleStatusChange}
                />
                <div
                  className={`block ${formData.status === "active" ? "bg-green-600" : "bg-gray-300"} w-10 h-5 rounded-full transition`}
                ></div>
                <div
                  className={`dot absolute left-2 top-1 bg-white w-3 h-3 rounded-full transition transform ${formData.status === "active" ? "translate-x-full" : "translate-x-0"}`}
                ></div>
              </div>
              <div className="font-medium">{formData.status === "active" ? "نشط" : "غير نشط"}</div>
            </label>
          </div>

          {submitError && <p className="text-red-500 text-sm mb-4 text-center">{submitError}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"} cursor-pointer`}
          >
            {isSubmitting ? "جاري الحفظ..." : "حفظ"}
          </button>
        </form>
      </div>
    </div>
  );
};


// ----------------------------------------------------
// 📌 RecruitmentAds (Ads)
// ----------------------------------------------------
function RecruitmentAds() { 
  const [ads, setAds] = useState([]); 
  const [departments, setDepartments] = useState([]); 
  const [jobsList, setJobsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState(null); 
  const [notification, setNotification] = useState({ message: null, type: 'success' });
  
  
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [adToDelete, setAdToDelete] = useState(null); 


  const [cacheBuster, setCacheBuster] = useState(Date.now());


  const showNotification = (message, type = 'success', duration = 4000) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: null, type: 'success' });
    }, duration);
  };
  
 
  const fetchDepartments = async () => {
    try {
        const response = await fetch(DEPARTMENTS_API_URL); 
        if (!response.ok) throw new Error("فشل في جلب الأقسام.");
        const result = await response.json();
        
        const deptList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
        setDepartments(deptList);
    } catch (e) {
        console.error("فشل في تحميل قائمة الأقسام:", e);
    }
  };

  const fetchJobsList = async () => {
    try {
        const response = await fetch(JOBS_API_URL); 
        if (!response.ok) throw new Error("فشل في جلب قائمة الوظائف.");
        const result = await response.json();
        
        const list = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
        setJobsList(list);
    } catch (e) {
        console.error("فشل في تحميل قائمة الوظائف:", e);
    }
  };


  const fetchAds = async () => { 
    try {
      
      const response = await fetch(`${API_URL}?t=${Date.now()}`, { headers: { "Accept-Language": "ar" } });
      if (!response.ok) throw new Error(`خطأ في جلب البيانات: ${response.status}`);
      const result = await response.json();

      const rawList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];

      const processedAds = rawList.map((ad) => { 
        
        const name = ad.job?.name ?? (ad.description ?? ""); 
        const cover = ad.job?.cover ?? ad.job?.img ?? "/images/jobs/default.png"; 
        
        const description = ad.description ?? ""; 
        
        const status = ad.status === "active" ? "نشط" : "غير نشط";
        const departmentName = ad.department?.name || "غير محدد"; 
        
        return {
          ...ad,
          name, 
          description, 
          cover, 
          status,
          departmentName,
        };
      });

      setAds(processedAds); 
      setError(null);
    } catch (e) {
      console.error("فشل في جلب إعلانات التوظيف:", e);
      setError("فشل في تحميل قائمة إعلانات التوظيف.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdAdded = async () => { 
    setIsModalOpen(false);
    setEditingAd(null);
    await fetchAds(); 
    setCacheBuster(Date.now()); 
  };

  const handleEdit = (ad) => { 
    setEditingAd(ad); 
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setAdToDelete(id); 
    setIsConfirmModalOpen(true);
  };

  const confirmDeletion = async () => {
    setIsConfirmModalOpen(false);
    if (!adToDelete) return;

    try {
      const response = await fetch(`${API_URL}/${adToDelete}`, { method: "DELETE", credentials: "include" });
      if (!response.ok) throw new Error("فشل الحذف.");
      
      showNotification("تم حذف الإعلان بنجاح.", "success");
    } catch (e) {
      showNotification(e.message || "حدث خطأ أثناء الحذف.", "error");
    } finally {
      setAdToDelete(null);
      fetchAds(); 
      setCacheBuster(Date.now()); 
    }
  };

  const cancelDeletion = () => {
    setIsConfirmModalOpen(false);
    setAdToDelete(null);
  };

  useEffect(() => {
    fetchDepartments(); 
    fetchJobsList();
    fetchAds(); 
  }, []);

  if (isLoading) return <div className="flex justify-center items-center h-screen text-3xl font-bold">جاري تحميل إعلانات التوظيف...</div>;
  if (error) return <div className="flex justify-center items-center h-screen">{error}</div>;

  return (
    <div>
      <h1 className="text-4xl mb-5">إعلانات التوظيف</h1> 
      <div className="flex justify-end items-center">
        <button
          onClick={() => {
            setEditingAd(null); 
            setIsModalOpen(true);
          }}
          className="bg-green-500 text-white p-2 font-bold hover:bg-green-400 duration-300 rounded mb-2 flex items-center space-x-2 space-x-reverse text-xl cursor-pointer"
        >
          <span>إضافة إعلان</span>
          <PlusIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-white/50 p-8 w-full rounded-xl shadow-sm border border-gray-100">
        {ads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد إعلانات توظيف متاحة في الوقت الحالي</h3>
            <p className="text-gray-600 max-w-md text-center mb-6">
             . يمكنك إضافة إعلانات جديدة باستخدام زر "إضافة إعلان"
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
            {ads.map((ad) => (
            <div
              key={ad.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full max-w-sm h-full flex flex-col relative"
            >
              <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse">
                <button onClick={() => handleEdit(ad)} className="p-1 bg-blue-500 rounded hover:bg-blue-600 cursor-pointer">
                  <PencilSquareIcon className="w-5 h-5 text-white" />
                </button>
              
                <button onClick={() => handleDeleteClick(ad.id)} className="p-1 bg-red-500 rounded hover:bg-red-600 ms-2 cursor-pointer">
                  <TrashIcon className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
                <Image 
                  src={`${ad.cover}?v=${cacheBuster}`} 
                  alt={ad.name} 
                  width={280} 
                  height={180} 
                  unoptimized 
                  key={`${ad.cover}-${cacheBuster}`} 
                  className="object-contain max-h-[160px]" 
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{ad.name}</h1>
                 
                  <p className="text-center text-sm font-medium text-gray-600 mb-2">{ad.departmentName}</p>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3 text-center">{ad.description}</p>
                </div>

                <div className="text-center mt-auto">
                  <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${ad.status === "نشط" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {ad.status}
                  </span>
                </div>
              </div>
            </div>
            ))}
          </div>
        )}
      </div>

      <AddJobModal 
        isVisible={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingAd(null); }} 
        onJobAdded={handleAdAdded} 
        editingJob={editingAd} 
        showNotification={showNotification} 
        departments={departments} 
        jobsList={jobsList} 
      />

      
      <ConfirmModal
        isVisible={isConfirmModalOpen}
        message="هل أنت متأكد من حذف هذا الإعلان؟ لا يمكن التراجع عن هذا الإجراء."
        onConfirm={confirmDeletion}
        onCancel={cancelDeletion}
      />

    
      <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: null, type: 'success' })} />
    </div>
  );
}

export default RecruitmentAds;