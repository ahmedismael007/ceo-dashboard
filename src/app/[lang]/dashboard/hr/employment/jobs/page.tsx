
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
// import { update } from "@/lib/api/apiService";

// const API_URL = "/api/v1/jobs";

// // ----------------------------------------------------
// // 📌  Notification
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
// // 📌 ConfirmModal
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
//             إلغاء
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };


// const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob, showNotification, departments }) => {
//   const [formData, setFormData] = useState({
//     name_ar: "",
//     name_en: "",
//     description_ar: "",
//     description_en: "",
//     status: "active",
//     imgFile: null,
//     imgPreview: null,
//     department_id: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitError, setSubmitError] = useState(null);
//   const fileInputRef = useRef(null);


//   useEffect(() => {
//     if (editingJob) {
//       const nameObj = typeof editingJob.name === "object" && editingJob.name !== null
//         ? editingJob.name
//         : null;
//       const descObj = typeof editingJob.description === "object" && editingJob.description !== null
//         ? editingJob.description
//         : null;

//       setFormData({
//         name_ar: nameObj?.ar ?? (typeof editingJob.name === "string" ? editingJob.name : ""),
//         name_en: nameObj?.en ?? "",
//         description_ar: descObj?.ar ?? (typeof editingJob.description === "string" ? editingJob.description : ""),
//         description_en: descObj?.en ?? "",
//         status: editingJob.status === "نشط" ? "active" : "inactive",
//         imgFile: null,
//         imgPreview: editingJob.cover || editingJob.img || null,
//         department_id: editingJob.department?.id?.toString() || "",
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
//       name_en: "",
//       description_ar: "",
//       description_en: "",
//       status: "active",
//       imgFile: null,
//       imgPreview: null,
//       department_id: "",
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
//       setFormData((prev) => ({
//         ...prev,
//         imgFile: null,
//         imgPreview: editingJob?.cover || "/images/jobs/default.png",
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
//       setFormData((prev) => ({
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


//       data.append("name[ar]", formData.name_ar);
//       data.append("name[en]", formData.name_en);
//       data.append("description[ar]", formData.description_ar);
//       data.append("description[en]", formData.description_en);

//       data.append("status", formData.status);
//       data.append("department_id", formData.department_id);


//       if (formData.imgFile) {
//         // Ensure we're appending the actual File object with a filename
//         data.append("cover", formData.imgFile, formData.imgFile.name);
//       } else if (editingJob?.cover && !formData.imgPreview?.includes('default.png')) {
//         // If editing and no new image was selected, keep the existing one
//         data.append("cover", editingJob.cover);
//       }

//       let response;
//       let url = API_URL;

//       if (editingJob) {
//         url = `${API_URL}/update/${editingJob.id}`;
//         data.append("_method", "POST");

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
//         const validationErrors = resData.errors ? Object.values(resData.errors).flat().join(' | ') : resData.message;
//         throw new Error(validationErrors || "فشل العملية");
//       }


//       await onJobAdded();


//       const successMsg = editingJob ? "تم تحديث الوظيفة بنجاح!" : "تم إضافة الوظيفة بنجاح!";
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
//             {editingJob ? "تعديل الوظيفة" : "إضافة وظيفة جديدة"}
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
//                 />
//               </div>
//             ) : (
//               <div className="flex flex-col items-center justify-center">
//                 <PhotoIcon className="w-8 h-8 text-gray-500 mb-2" />
//                 <p className="text-sm text-gray-600">انقر لرفع صورة الوظيفة</p>
//               </div>
//             )}
//           </div>

//           {/* dropdown list departments */}
//           <div className="mb-4">
//             <label htmlFor="department_id" className="block text-sm font-bold text-gray-700 mb-1">
//               القسم التابع له الوظيفة
//             </label>
//             <select
//               id="department_id"
//               name="department_id"
//               value={formData.department_id}
//               onChange={handleChange}
//               required
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="" disabled>اختر قسماً</option>
//               {departments?.map((dept) => (
//                 <option key={dept.id} value={dept.id}>
//                   {dept.name}
//                 </option>
//               ))}
//             </select>
//           </div>

        
//           <div className="flex w-full gap-4">

//             {/* Name Arabic (يأخذ نصف العرض) */}
//             <div className="mb-4 flex-1">
//               <TextField
//                 label="اسم الوظيفة (عربي)"
//                 id="name_ar"
//                 name="name_ar"
//                 value={formData.name_ar}
//                 onChange={handleChange}
//                 required
//                 variant="outlined"
//                 fullWidth 
//               />
//             </div>

//             {/* Name English */}
//             <div className="mb-4 flex-1">
//               <TextField
//                 label="Job Name (English)"
//                 type="text"
//                 id="name_en"
//                 name="name_en"
//                 value={formData.name_en}
//                 onChange={handleChange}
//                 variant="outlined"
//                 fullWidth 
//               />
//             </div>

//           </div>

//           {/* ا (عربي وإنجليزي) */}
//           <div className="flex w-full gap-4">

//             {/* Description Arabic */}
//             <div className="mb-4 flex-1">
//               <TextField
//                 label=" وصف الوظيفة (عربي)"
//                 multiline
//                 id="description_ar"
//                 name="description_ar"
//                 value={formData.description_ar}
//                 onChange={handleChange}
//                 rows={3}
//                 fullWidth
//                 variant="outlined"
//                 required
//                 className="resize-none"
//               />
//             </div>

//             {/* Description English */}
//             <div className="mb-4 flex-1">
//               <TextField
//                 label="Job Description (English)"
//                 multiline
//                 id="description_en"
//                 name="description_en"
//                 value={formData.description_en}
//                 onChange={handleChange}
//                 rows={3}
//                 fullWidth
//                 variant="outlined"
//                 className="resize-none"
//               />
//             </div>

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
//             className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}
//             cursor-pointer`}
//           >
//             {isSubmitting ? "جاري الحفظ..." : "حفظ"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };


// // ----------------------------------------------------
// // 📌Jobs
// // ----------------------------------------------------
// function Jobs() {
//   const [jobs, setJobs] = useState([]);
//   const [departments, setDepartments] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingJob, setEditingJob] = useState(null);
//   const [notification, setNotification] = useState({ message: null, type: 'success' });


//   const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
//   const [jobToDelete, setJobToDelete] = useState(null);


//   const [cacheBuster, setCacheBuster] = useState(Date.now());


//   const showNotification = (message, type = 'success', duration = 4000) => {
//     setNotification({ message, type });
//     setTimeout(() => {
//       setNotification({ message: null, type: 'success' });
//     }, duration);
//   };


//   const fetchDepartments = async () => {
//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/v1/departments");
//       if (!response.ok) throw new Error("فشل في جلب الأقسام.");
//       const result = await response.json();

//       const deptList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
//       setDepartments(deptList);
//     } catch (e) {
//       console.error("فشل في تحميل قائمة الأقسام:", e);
//     }
//   };


//   const fetchJobs = async () => {
//     try {

//       const response = await fetch(`${API_URL}?t=${Date.now()}`, { headers: { "Accept-Language": "ar" } });
//       if (!response.ok) throw new Error(`خطأ في جلب البيانات: ${response.status}`);
//       const result = await response.json();

//       const rawList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];

//       const processedJobs = rawList.map((job) => {
//         const name = typeof job.name === "object" && job.name !== null ? (job.name.ar ?? job.name.en ?? "") : (job.name ?? "");
//         const description = typeof job.description === "object" && job.description !== null ? (job.description.ar ?? job.description.en ?? "") : (job.description ?? "");
//         const cover = job.cover || job.img || "/images/jobs/default.png";
//         const status = job.status === "active" ? "نشط" : "غير نشط";
//         const departmentName = job.department?.name || "غير محدد";
//         return {
//           ...job,
//           name,
//           description,
//           cover,
//           status,
//           departmentName,
//         };
//       });

//       setJobs(processedJobs);
//       setError(null);
//     } catch (e) {
//       console.error("فشل في جلب الوظائف:", e);
//       setError("فشل في تحميل قائمة الوظائف.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleJobAdded = async () => {
//     setIsModalOpen(false);
//     setEditingJob(null);
//     await fetchJobs();
//     setCacheBuster(Date.now());
//   };

//   const handleEdit = (job) => {
//     setEditingJob(job);
//     setIsModalOpen(true);
//   };

//   const handleDeleteClick = (id) => {
//     setJobToDelete(id);
//     setIsConfirmModalOpen(true);
//   };

//   const confirmDeletion = async () => {
//     setIsConfirmModalOpen(false);
//     if (!jobToDelete) return;

//     try {
//       const response = await fetch(`${API_URL}/${jobToDelete}`, { method: "DELETE", credentials: "include" });
//       if (!response.ok) throw new Error("فشل الحذف.");

//       showNotification("تم حذف الوظيفة بنجاح.", "success");
//     } catch (e) {
//       showNotification(e.message || "حدث خطأ أثناء الحذف.", "error");
//     } finally {
//       setJobToDelete(null);
//       fetchJobs();
//       setCacheBuster(Date.now());
//     }
//   };

//   const cancelDeletion = () => {
//     setIsConfirmModalOpen(false);
//     setJobToDelete(null);
//   };

//   useEffect(() => {
//     fetchDepartments();
//     fetchJobs();
//   }, []);

//   if (isLoading) return <div className="flex justify-center items-center h-screen text-3xl font-bold">جاري تحميل الوظائف...</div>;
//   if (error) return <div className="flex justify-center items-center h-screen">{error}</div>;

//   return (
//     <div>
//       <h1 className="text-4xl mb-5">الوظائف</h1>
//       <div className="flex justify-end items-center">
//         <button
//           onClick={() => {
//             setEditingJob(null);
//             setIsModalOpen(true);
//           }}
//           className="bg-green-500 text-white p-2 font-bold hover:bg-green-400 duration-300 rounded mb-2 flex items-center space-x-2 space-x-reverse text-xl cursor-pointer"
//         >
//           <span>إضافة وظيفة</span>
//           <PlusIcon className="w-6 h-6" />
//         </button>
//       </div>

//       <div className="bg-white/50 p-8 w-full rounded-xl shadow-sm border border-gray-100">
//         {jobs.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//             <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
//               <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M12 18h.01M12 18v.01M12 15a3 3 0 01-3-3v-1a3 3 0 116 0v1a3 3 0 01-3 3z" />
//               </svg>
//             </div>
//             <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد وظائف متاحة في الوقت الحالي</h3>
//             <p className="text-gray-600 max-w-md text-center mb-6">
//              يمكنك إضافة وظائف جديدة باستخدام زر "إضافة وظيفة"
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
//             {jobs.map((j) => (
//             <div
//               key={j.id}
//               className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full max-w-sm h-full flex flex-col relative"
//             >
//               <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse">
//                 <button onClick={() => handleEdit(j)} className="p-1 bg-blue-500 rounded hover:bg-blue-600 cursor-pointer">
//                   <PencilSquareIcon className="w-5 h-5 text-white" />
//                 </button>

//                 <button onClick={() => handleDeleteClick(j.id)} className="p-1 bg-red-500 rounded hover:bg-red-600 ms-2 cursor-pointer">
//                   <TrashIcon className="w-5 h-5 text-white" />
//                 </button>
//               </div>

//               <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
//                 <Image
//                   src={`${j.cover}?v=${cacheBuster}`}
//                   alt={j.name}
//                   width={280}
//                   height={180}
//                   unoptimized
//                   key={`${j.cover}-${cacheBuster}`}
//                   className="object-contain max-h-[160px]"
//                 />
//               </div>

//               <div className="p-4 flex-1 flex flex-col justify-between">
//                 <div>
//                   <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{j.name}</h1>

//                   <p className="text-center text-sm font-medium text-gray-600 mb-2">{j.departmentName}</p>
//                   <p className="text-gray-600 text-sm mb-3 line-clamp-3 text-center">{j.description}</p>
//                 </div>

//                 <div className="text-center mt-auto">
//                   <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${j.status === "نشط" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
//                     {j.status}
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
//         onJobAdded={handleJobAdded}
//         editingJob={editingJob}
//         showNotification={showNotification}
//         departments={departments}
//       />


//       <ConfirmModal
//         isVisible={isConfirmModalOpen}
//         message="هل أنت متأكد من حذف هذه الوظيفة؟ لا يمكن التراجع عن هذا الإجراء."
//         onConfirm={confirmDeletion}
//         onCancel={cancelDeletion}
//       />


//       <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: null, type: 'success' })} />

//     </div>
//   );
// }

// export default Jobs;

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
import { update } from "@/lib/api/apiService";


const API_URL = "/api/v1/jobs"; 
// const API_URL = process.env.NEXT_PUBLIC_API_URL + "/jobs";

// ----------------------------------------------------
// 📌  Notification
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
// 📌 ConfirmModal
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


const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob, showNotification, departments }) => {
  const [formData, setFormData] = useState({
    name_ar: "",
    name_en: "",
    description_ar: "",
    description_en: "",
    status: "active",
    imgFile: null,
    imgPreview: null,
    department_id: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const fileInputRef = useRef(null);


  useEffect(() => {
    if (editingJob) {
      const nameObj = typeof editingJob.name === "object" && editingJob.name !== null
        ? editingJob.name
        : null;
      const descObj = typeof editingJob.description === "object" && editingJob.description !== null
        ? editingJob.description
        : null;

      setFormData({
        name_ar: nameObj?.ar ?? (typeof editingJob.name === "string" ? editingJob.name : ""),
        name_en: nameObj?.en ?? "",
        description_ar: descObj?.ar ?? (typeof editingJob.description === "string" ? editingJob.description : ""),
        description_en: descObj?.en ?? "",
        status: editingJob.status === "نشط" ? "active" : "inactive",
        imgFile: null,
        // تأكد من أن المعاينة تعرض الصورة الحالية أو الافتراضية
        imgPreview: editingJob.cover || editingJob.img || "/images/jobs/default.png", 
        department_id: editingJob.department?.id?.toString() || "",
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
      name_en: "",
      description_ar: "",
      description_en: "",
      status: "active",
      imgFile: null,
      imgPreview: null,
      department_id: "",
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
      
      setFormData((prev) => ({
        ...prev,
        imgFile: null,
        imgPreview: editingJob?.cover || "/images/jobs/default.png", 
      }));
      return;
    }

    // Validate file type
    const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
    if (!validImageTypes.includes(file.type)) {
      showNotification('الرجاء رفع صورة بصيغة صحيحة (JPEG, PNG, JPG, GIF)', 'error');
      e.target.value = ''; // Clear the file input
      setFormData((prev) => ({ ...prev, imgFile: null, imgPreview: editingJob?.cover || "/images/jobs/default.png" })); // reset preview
      return;
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      showNotification('حجم الصورة يجب أن لا يتجاوز 5 ميجابايت', 'error');
      e.target.value = ''; // Clear the file input
      setFormData((prev) => ({ ...prev, imgFile: null, imgPreview: editingJob?.cover || "/images/jobs/default.png" })); // reset preview
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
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

      // البيانات الأساسية
      data.append("name[ar]", formData.name_ar);
      data.append("name[en]", formData.name_en);
      data.append("description[ar]", formData.description_ar);
      data.append("description[en]", formData.description_en);
      data.append("status", formData.status);
      data.append("department_id", formData.department_id);

      // 🛑 منطق إرسال الصورة المُعدَّل
      if (formData.imgFile) {
        // إذا تم اختيار ملف جديد، نرسله كـ File Object
        data.append("cover", formData.imgFile);
      } 
      // 💡 ملاحظة مهمة: في وضع التعديل (editingJob)، إذا لم يتم رفع ملف جديد
      // يجب أن لا نرسل حقل "cover" على الإطلاق. 
      // معظم الـ APIs الحديثة تتجاهل الحقول الفارغة في FormData وتفترض حفظ القديم.
      // محاولة إرسال مسار صورة قديم (string) كـ "ملف" هي سبب الخطأ "must be an image".
      
      let response;
      let url = API_URL;

      if (editingJob) {
        url = `${API_URL}/update/${editingJob.id}`;
  
        data.append("_method", "POST"); 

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


      const successMsg = editingJob ? "تم تحديث الوظيفة بنجاح!" : "تم إضافة الوظيفة بنجاح!";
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
            {editingJob ? "تعديل الوظيفة" : "إضافة وظيفة جديدة"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleEditSubmit}>
          {/* image upload - تم إعادة استخدام <label> للفتح الموثوق */}
          <label
            htmlFor="imageUploadInput" // 💡 ربط عنصر الإدخال المخفي
            className="mb-4 border-2 border-dashed border-gray-300 p-4 rounded-lg text-center cursor-pointer hover:border-blue-500 transition-colors block"
          >
            <input
              type="file"
              accept="image/*"
              id="imageUploadInput" // 💡 إضافة ID هنا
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
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <PhotoIcon className="w-8 h-8 text-gray-500 mb-2" />
                <p className="text-sm text-gray-600">انقر لرفع صورة الوظيفة</p>
              </div>
            )}
          </label>

          {/* dropdown list departments */}
          <div className="mb-4">
            <label htmlFor="department_id" className="block text-sm font-bold text-gray-700 mb-1">
              القسم التابع له الوظيفة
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

        
          <div className="flex w-full gap-4">

            {/* Name Arabic (يأخذ نصف العرض) */}
            <div className="mb-4 flex-1">
              <TextField
                label="اسم الوظيفة (عربي)"
                id="name_ar"
                name="name_ar"
                value={formData.name_ar}
                onChange={handleChange}
                required
                variant="outlined"
                fullWidth 
              />
            </div>

            {/* Name English */}
            <div className="mb-4 flex-1">
              <TextField
                label="Job Name (English)"
                type="text"
                id="name_en"
                name="name_en"
                value={formData.name_en}
                onChange={handleChange}
                variant="outlined"
                fullWidth 
              />
            </div>

          </div>

          {/* ا (عربي وإنجليزي) */}
          <div className="flex w-full gap-4">

            {/* Description Arabic */}
            <div className="mb-4 flex-1">
              <TextField
                label=" وصف الوظيفة (عربي)"
                multiline
                id="description_ar"
                name="description_ar"
                value={formData.description_ar}
                onChange={handleChange}
                rows={3}
                fullWidth
                variant="outlined"
                required
                className="resize-none"
              />
            </div>

            {/* Description English */}
            <div className="mb-4 flex-1">
              <TextField
                label="Job Description (English)"
                multiline
                id="description_en"
                name="description_en"
                value={formData.description_en}
                onChange={handleChange}
                rows={3}
                fullWidth
                variant="outlined"
                className="resize-none"
              />
            </div>

          </div>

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
            className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}
            cursor-pointer`}
          >
            {isSubmitting ? "جاري الحفظ..." : "حفظ"}
          </button>
        </form>
      </div>
    </div>
  );
};


// ----------------------------------------------------
// 📌Jobs
// ----------------------------------------------------
function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [notification, setNotification] = useState({ message: null, type: 'success' });


  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);


  const [cacheBuster, setCacheBuster] = useState(Date.now());


  const showNotification = (message, type = 'success', duration = 4000) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: null, type: 'success' });
    }, duration);
  };


  const fetchDepartments = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/departments");
      if (!response.ok) throw new Error("فشل في جلب الأقسام.");
      const result = await response.json();

      const deptList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];
      setDepartments(deptList);
    } catch (e) {
      console.error("فشل في تحميل قائمة الأقسام:", e);
    }
  };


  const fetchJobs = async () => {
    try {

      const response = await fetch(`${API_URL}?t=${Date.now()}`, { headers: { "Accept-Language": "ar" } });
      if (!response.ok) throw new Error(`خطأ في جلب البيانات: ${response.status}`);
      const result = await response.json();

      const rawList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];

      const processedJobs = rawList.map((job) => {
        const name = typeof job.name === "object" && job.name !== null ? (job.name.ar ?? job.name.en ?? "") : (job.name ?? "");
        const description = typeof job.description === "object" && job.description !== null ? (job.description.ar ?? job.description.en ?? "") : (job.description ?? "");
        const cover = job.cover || job.img || "/images/jobs/default.png";
        const status = job.status === "active" ? "نشط" : "غير نشط";
        const departmentName = job.department?.name || "غير محدد";
        return {
          ...job,
          name,
          description,
          cover,
          status,
          departmentName,
        };
      });

      setJobs(processedJobs);
      setError(null);
    } catch (e) {
      console.error("فشل في جلب الوظائف:", e);
      setError("فشل في تحميل قائمة الوظائف.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleJobAdded = async () => {
    setIsModalOpen(false);
    setEditingJob(null);
    await fetchJobs();
    setCacheBuster(Date.now());
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setJobToDelete(id);
    setIsConfirmModalOpen(true);
  };

  const confirmDeletion = async () => {
    setIsConfirmModalOpen(false);
    if (!jobToDelete) return;

    try {
      const response = await fetch(`${API_URL}/${jobToDelete}`, { method: "DELETE", credentials: "include" });
      if (!response.ok) throw new Error("فشل الحذف.");

      showNotification("تم حذف الوظيفة بنجاح.", "success");
    } catch (e) {
      showNotification(e.message || "حدث خطأ أثناء الحذف.", "error");
    } finally {
      setJobToDelete(null);
      fetchJobs();
      setCacheBuster(Date.now());
    }
  };

  const cancelDeletion = () => {
    setIsConfirmModalOpen(false);
    setJobToDelete(null);
  };

  useEffect(() => {
    fetchDepartments();
    fetchJobs();
  }, []);

  if (isLoading) return <div className="flex justify-center items-center h-screen text-3xl font-bold">جاري تحميل الوظائف...</div>;
  if (error) return <div className="flex justify-center items-center h-screen">{error}</div>;

  return (
    <div>
      <h1 className="text-4xl mb-5">الوظائف</h1>
      <div className="flex justify-end items-center">
        <button
          onClick={() => {
            setEditingJob(null);
            setIsModalOpen(true);
          }}
          className="bg-green-500 text-white p-2 font-bold hover:bg-green-400 duration-300 rounded mb-2 flex items-center space-x-2 space-x-reverse text-xl cursor-pointer"
        >
          <span>إضافة وظيفة</span>
          <PlusIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-white/50 p-8 w-full rounded-xl shadow-sm border border-gray-100">
        {jobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M12 18h.01M12 18v.01M12 15a3 3 0 01-3-3v-1a3 3 0 116 0v1a3 3 0 01-3 3z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد وظائف متاحة في الوقت الحالي</h3>
            <p className="text-gray-600 max-w-md text-center mb-6">
             يمكنك إضافة وظائف جديدة باستخدام زر "إضافة وظيفة"
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
            {jobs.map((j) => (
            <div
              key={j.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full max-w-sm h-full flex flex-col relative"
            >
              <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse">
                <button onClick={() => handleEdit(j)} className="p-1 bg-blue-500 rounded hover:bg-blue-600 cursor-pointer">
                  <PencilSquareIcon className="w-5 h-5 text-white" />
                </button>

                <button onClick={() => handleDeleteClick(j.id)} className="p-1 bg-red-500 rounded hover:bg-red-600 ms-2 cursor-pointer">
                  <TrashIcon className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
                <Image
                  src={`${j.cover}?v=${cacheBuster}`}
                  alt={j.name}
                  width={280}
                  height={180}
                  unoptimized
                  key={`${j.cover}-${cacheBuster}`}
                  className="object-contain max-h-[160px]"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{j.name}</h1>

                  <p className="text-center text-sm font-medium text-gray-600 mb-2">{j.departmentName}</p>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3 text-center">{j.description}</p>
                </div>

                <div className="text-center mt-auto">
                  <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${j.status === "نشط" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {j.status}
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
        onClose={() => setIsModalOpen(false)}
        onJobAdded={handleJobAdded}
        editingJob={editingJob}
        showNotification={showNotification}
        departments={departments}
      />


      <ConfirmModal
        isVisible={isConfirmModalOpen}
        message="هل أنت متأكد من حذف هذه الوظيفة؟ لا يمكن التراجع عن هذا الإجراء."
        onConfirm={confirmDeletion}
        onCancel={cancelDeletion}
      />


      <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: null, type: 'success' })} />

    </div>
  );
}

export default Jobs;