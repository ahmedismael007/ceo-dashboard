// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import {
//   PlusIcon,
//   XMarkIcon,
//   PhotoIcon,
//   PencilSquareIcon,
//   TrashIcon,
// } from "@heroicons/react/24/outline";
// import Image from "next/image";

// const API_URL = "/api/v1/jobs";


// const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob }) => {
//   const [formData, setFormData] = useState({
//     // now we have language-specific fields
//     name_ar: "",
//     name_en: "",
//     description_ar: "",
//     description_en: "",
//     status: "active",
//     imgFile: null,
//     imgPreview: null,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitError, setSubmitError] = useState(null);
//   const fileInputRef = useRef(null);

//   // when editing, populate multilingual fields intelligently
//   useEffect(() => {
//     if (editingJob) {
//       // editingJob.name/description may be string or object {ar, en}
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
//       setFormData((prev) => ({ ...prev, imgFile: null, imgPreview: null }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setSubmitError(null);

//     try {
//       const data = new FormData();
//       const name = { ar: formData.name_ar, en: formData.name_en };
//       const description = { ar: formData.description_ar, en: formData.description_en };

//       // send multilingual fields as arrays/objects accepted by PHP: name[ar], name[en], description[ar], description[en]
//       data.append("name", JSON.stringify(name));
//       data.append("description", JSON.stringify(description));
//       data.append("status", formData.status);

//       // also send fallback simple fields (some backends expect 'name'/'description' directly)
//       // we'll set them from Arabic field as default fallback
      

//       if (formData.imgFile) data.append("cover", formData.imgFile);

//       let response;
//       if (editingJob) {
//         data.append("_method", "PUT");
//         response = await fetch(`${API_URL}/${editingJob.id}`, {
//           method: "POST",
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       } else {
//         response = await fetch(API_URL, {
//           method: "POST",
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       }

//       const resData = await response.json();
//       if (!response.ok) {
//         console.error("API error response:", resData);
//         throw new Error(resData.message || "فشل العملية");
//       }

//       // refresh list after success
//       await onJobAdded();
//       onClose();
//       alert(editingJob ? "تم تحديث الوظيفة بنجاح!" : "تم إضافة الوظيفة بنجاح!");
//     } catch (err) {
//       console.error("Error:", err);
//       setSubmitError(err.message || "حدث خطأ");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   if (!isVisible) return null;

//   return (
//     <div
//       className="fixed inset-0 backdrop-blur-md flex justify-center items-center z-50 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl"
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

//         <form onSubmit={handleSubmit}>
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

//           {/* Name Arabic */}
//           <div className="mb-4">
//             <label htmlFor="name_ar" className="block text-sm font-bold text-gray-700 mb-1">
//               اسم الوظيفة (عربي)
//             </label>
//             <input
//               type="text"
//               id="name_ar"
//               name="name_ar"
//               value={formData.name_ar}
//               onChange={handleChange}
//               required
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           {/* Name English */}
//           <div className="mb-4">
//             <label htmlFor="name_en" className="block text-sm font-bold text-gray-700 mb-1">
//               Job Name (English)
//             </label>
//             <input
//               type="text"
//               id="name_en"
//               name="name_en"
//               value={formData.name_en}
//               onChange={handleChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           {/* Description Arabic */}
//           <div className="mb-4">
//             <label htmlFor="description_ar" className="block text-sm font-bold text-gray-700 mb-1">
//               وصف الوظيفة (عربي)
//             </label>
//             <textarea
//               id="description_ar"
//               name="description_ar"
//               value={formData.description_ar}
//               onChange={handleChange}
//               rows="3"
//               required
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
//             ></textarea>
//           </div>

//           {/* Description English */}
//           <div className="mb-4">
//             <label htmlFor="description_en" className="block text-sm font-bold text-gray-700 mb-1">
//               Job Description (English)
//             </label>
//             <textarea
//               id="description_en"
//               name="description_en"
//               value={formData.description_en}
//               onChange={handleChange}
//               rows="3"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
//             ></textarea>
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
//             className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
//           >
//             {isSubmitting ? "جاري الحفظ..." : "حفظ"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// function Jobs() {
//   const [jobs, setJobs] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingJob, setEditingJob] = useState(null);

//   const fetchJobs = async () => {
//     try {
//       const response = await fetch(API_URL, { headers: { "Accept-Language": "ar" } });
//       if (!response.ok) throw new Error(`خطأ في جلب البيانات: ${response.status}`);
//       const result = await response.json();

//       // API returns result.data = array (based on your sample)
//       const rawList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];

//       const processedJobs = rawList.map((job) => {
//         // job.name or job.description might be string or object {ar,en}
//         const name = typeof job.name === "object" && job.name !== null ? (job.name.ar ?? job.name.en ?? "") : (job.name ?? "");
//         const description = typeof job.description === "object" && job.description !== null ? (job.description.ar ?? job.description.en ?? "") : (job.description ?? "");
//         const cover = job.cover || job.img || "/images/jobs/default.png";
//         const status = job.status === "active" ? "نشط" : "غير نشط";
//         return {
//           ...job,
//           name,
//           description,
//           cover,
//           status,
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
//   };

//   const handleEdit = (job) => {
//     setEditingJob(job);
//     setIsModalOpen(true);
//   };

//   const handleDelete = async (id) => {
//     if (!confirm("هل أنت متأكد من حذف هذه الوظيفة؟")) return;
//     await fetch(`${API_URL}/${id}`, { method: "DELETE", credentials: "include" });
//     fetchJobs();
//   };

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   if (isLoading) return <div>جاري تحميل الوظائف...</div>;
//   if (error) return <div>{error}</div>;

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

//       <div className="bg-white p-5 w-full rounded">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
//           {jobs.map((j) => (
//             <div
//               key={j.id}
//               className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-[300px] h-[400px] flex flex-col relative"
//             >
//               <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse">
//                 <button onClick={() => handleEdit(j)} className="p-1 bg-blue-500 rounded hover:bg-blue-600 cursor-pointer">
//                   <PencilSquareIcon className="w-5 h-5 text-white" />
//                 </button>
//                 <button onClick={() => handleDelete(j.id)} className="p-1 bg-red-500 rounded hover:bg-red-600 ms-2 cursor-pointer">
//                   <TrashIcon className="w-5 h-5 text-white" />
//                 </button>
//               </div>

//               <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
//                 <Image src={j.cover} alt={j.name} width={280} height={180} unoptimized className="object-contain max-h-[160px]" />
//               </div>

//               <div className="p-4 flex-1 flex flex-col justify-between">
//                 <div>
//                   <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{j.name}</h1>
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
//         </div>
//       </div>

//       <AddJobModal isVisible={isModalOpen} onClose={() => setIsModalOpen(false)} onJobAdded={handleJobAdded} editingJob={editingJob} />
//     </div>
//   );
// }

// export default Jobs;


"use client";

import React, { useState, useEffect, useRef } from "react";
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

const API_URL = "/api/v1/jobs";

// ----------------------------------------------------
// 📌 مكون Notification (شريط الإشعارات/النجاح/الخطأ)
// ----------------------------------------------------
const Notification = ({ message, type, onClose }) => {
  if (!message) return null;

  const isSuccess = type === "success";
  const bgColor = isSuccess ? "bg-green-500" : "bg-red-500";
  const Icon = isSuccess ? CheckCircleIcon : ExclamationCircleIcon;

  // إغلاق تلقائي بعد 4 ثوانٍ (تم إعداده في المكون Jobs)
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
// 📌 مكون ConfirmModal (نافذة تأكيد الحذف)
// ----------------------------------------------------
const ConfirmModal = ({ isVisible, message, onConfirm, onCancel }) => {
  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-[90] p-4"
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
// 📌 مكون AddJobModal (إضافة/تعديل الوظيفة)
// ----------------------------------------------------

// const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob, showNotification }) => {
//   const [formData, setFormData] = useState({
//     name_ar: "",
//     name_en: "",
//     description_ar: "",
//     description_en: "",
//     status: "active",
//     imgFile: null,
//     imgPreview: null,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitError, setSubmitError] = useState(null);
//   const fileInputRef = useRef(null);

//   // تحميل بيانات الوظيفة عند التعديل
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
//       });
//     } else {
//       resetForm();
//     }
//   }, [editingJob]);

//   // إعادة تهيئة الحقول عند الفتح للإضافة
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
//       setFormData((prev) => ({ ...prev, imgFile: null, imgPreview: null }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setSubmitError(null);

//     try {
//       const data = new FormData();
//       const name = { ar: formData.name_ar, en: formData.name_en };
//       const description = { ar: formData.description_ar, en: formData.description_en };

//       // إرسال الحقول متعددة اللغات
//       data.append("name", JSON.stringify(name));
//       data.append("description", JSON.stringify(description));
//       data.append("status", formData.status);
      
//       if (formData.imgFile) data.append("cover", formData.imgFile);

//       let response;
//       if (editingJob) {
//         data.append("_method", "PUT");
//         response = await fetch(`${API_URL}/${editingJob.id}`, {
//           method: "POST",
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       } else {
//         response = await fetch(API_URL, {
//           method: "POST",
//           headers: { Accept: "application/json" },
//           credentials: "include",
//           body: data,
//         });
//       }

//       const resData = await response.json();
//       if (!response.ok) {
//         console.error("API error response:", resData);
//         throw new Error(resData.message || "فشل العملية");
//       }

//       // 🛑 استخدام الإشعار بدلاً من alert
//       const successMsg = editingJob ? "تم تحديث الوظيفة بنجاح!" : "تم إضافة الوظيفة بنجاح!";
//       showNotification(successMsg, "success");
      
//       await onJobAdded();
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
//       className="fixed inset-0 backdrop-blur-md flex justify-center items-center z-50 p-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl"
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

//         <form onSubmit={handleSubmit}>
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

//           {/* Name Arabic */}
//           <div className="mb-4">
//             <label htmlFor="name_ar" className="block text-sm font-bold text-gray-700 mb-1">
//               اسم الوظيفة (عربي)
//             </label>
//             <input
//               type="text"
//               id="name_ar"
//               name="name_ar"
//               value={formData.name_ar}
//               onChange={handleChange}
//               required
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           {/* Name English */}
//           <div className="mb-4">
//             <label htmlFor="name_en" className="block text-sm font-bold text-gray-700 mb-1">
//               Job Name (English)
//             </label>
//             <input
//               type="text"
//               id="name_en"
//               name="name_en"
//               value={formData.name_en}
//               onChange={handleChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           {/* Description Arabic */}
//           <div className="mb-4">
//             <label htmlFor="description_ar" className="block text-sm font-bold text-gray-700 mb-1">
//               وصف الوظيفة (عربي)
//             </label>
//             <textarea
//               id="description_ar"
//               name="description_ar"
//               value={formData.description_ar}
//               onChange={handleChange}
//               rows="3"
//               required
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
//             ></textarea>
//           </div>

//           {/* Description English */}
//           <div className="mb-4">
//             <label htmlFor="description_en" className="block text-sm font-bold text-gray-700 mb-1">
//               Job Description (English)
//             </label>
//             <textarea
//               id="description_en"
//               name="description_en"
//               value={formData.description_en}
//               onChange={handleChange}
//               rows="3"
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
//             ></textarea>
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
//             className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
//           >
//             {isSubmitting ? "جاري الحفظ..." : "حفظ"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

const AddJobModal = ({ isVisible, onClose, onJobAdded, editingJob, showNotification }) => {
  const [formData, setFormData] = useState({
    name_ar: "",
    name_en: "",
    description_ar: "",
    description_en: "",
    status: "active",
    imgFile: null,
    imgPreview: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const fileInputRef = useRef(null);

  // تحميل بيانات الوظيفة عند التعديل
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
        imgPreview: editingJob.cover || editingJob.img || null,
      });
    } else {
      resetForm();
    }
  }, [editingJob]);

  // إعادة تهيئة الحقول عند الفتح للإضافة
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
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () =>
        setFormData((prev) => ({
          ...prev,
          imgFile: file,
          imgPreview: reader.result, // المعاينة بتتحدث هنا
        }));
      reader.readAsDataURL(file);
    } else {
      setFormData((prev) => ({ ...prev, imgFile: null, imgPreview: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const data = new FormData();
      const name = { ar: formData.name_ar, en: formData.name_en };
      const description = { ar: formData.description_ar, en: formData.description_en };

      data.append("name", JSON.stringify(name));
      data.append("description", JSON.stringify(description));
      data.append("status", formData.status);
      
      if (formData.imgFile) data.append("cover", formData.imgFile);

      let response;
      if (editingJob) {
        data.append("_method", "PUT");
        response = await fetch(`${API_URL}/${editingJob.id}`, {
          method: "POST",
          headers: { Accept: "application/json" },
          credentials: "include",
          body: data,
        });
      } else {
        response = await fetch(API_URL, {
          method: "POST",
          headers: { Accept: "application/json" },
          credentials: "include",
          body: data,
        });
      }

      const resData = await response.json();
      if (!response.ok) {
        console.error("API error response:", resData);
        throw new Error(resData.message || "فشل العملية");
      }

      // إرسال الداتا الجديدة (بما فيها رابط الصورة لو موجود) لـ onJobAdded
      const updatedJob = {
        ...resData,
        cover: resData.cover || resData.img || formData.imgPreview, // استخدام رابط الصورة من الـ API أو المعاينة
      };
      await onJobAdded(updatedJob); // تمرير الداتا المحدثة

      // إشعار النجاح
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
      className="fixed inset-0 backdrop-blur-md flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl"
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

        <form onSubmit={handleSubmit}>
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
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <PhotoIcon className="w-8 h-8 text-gray-500 mb-2" />
                <p className="text-sm text-gray-600">انقر لرفع صورة الوظيفة</p>
              </div>
            )}
          </div>

          {/* Name Arabic */}
          <div className="mb-4">
            <label htmlFor="name_ar" className="block text-sm font-bold text-gray-700 mb-1">
              اسم الوظيفة (عربي)
            </label>
            <input
              type="text"
              id="name_ar"
              name="name_ar"
              value={formData.name_ar}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Name English */}
          <div className="mb-4">
            <label htmlFor="name_en" className="block text-sm font-bold text-gray-700 mb-1">
              Job Name (English)
            </label>
            <input
              type="text"
              id="name_en"
              name="name_en"
              value={formData.name_en}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Description Arabic */}
          <div className="mb-4">
            <label htmlFor="description_ar" className="block text-sm font-bold text-gray-700 mb-1">
              وصف الوظيفة (عربي)
            </label>
            <textarea
              id="description_ar"
              name="description_ar"
              value={formData.description_ar}
              onChange={handleChange}
              rows="3"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
            ></textarea>
          </div>

          {/* Description English */}
          <div className="mb-4">
            <label htmlFor="description_en" className="block text-sm font-bold text-gray-700 mb-1">
              Job Description (English)
            </label>
            <textarea
              id="description_en"
              name="description_en"
              value={formData.description_en}
              onChange={handleChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 resize-none"
            ></textarea>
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
            className={`w-full py-2 rounded-md font-semibold transition ${isSubmitting ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"}`}
          >
            {isSubmitting ? "جاري الحفظ..." : "حفظ"}
          </button>
        </form>
      </div>
    </div>
  );
};



// ----------------------------------------------------
// 📌 المكون الرئيسي Jobs
// ----------------------------------------------------
function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [notification, setNotification] = useState({ message: null, type: 'success' });
  
  // حالات مودال التأكيد
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);


  const showNotification = (message, type = 'success', duration = 4000) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: null, type: 'success' });
    }, duration);
  };

  const fetchJobs = async () => {
    try {
      const response = await fetch(API_URL, { headers: { "Accept-Language": "ar" } });
      if (!response.ok) throw new Error(`خطأ في جلب البيانات: ${response.status}`);
      const result = await response.json();

      const rawList = Array.isArray(result?.data) ? result.data : Array.isArray(result?.data?.data) ? result.data.data : [];

      const processedJobs = rawList.map((job) => {
        const name = typeof job.name === "object" && job.name !== null ? (job.name.ar ?? job.name.en ?? "") : (job.name ?? "");
        const description = typeof job.description === "object" && job.description !== null ? (job.description.ar ?? job.description.en ?? "") : (job.description ?? "");
        const cover = job.cover || job.img || "/images/jobs/default.png";
        const status = job.status === "active" ? "نشط" : "غير نشط";
        return {
          ...job,
          name,
          description,
          cover,
          status,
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
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setIsModalOpen(true);
  };

  // وظيفة لفتح مودال التأكيد
  const handleDeleteClick = (id) => {
    setJobToDelete(id);
    setIsConfirmModalOpen(true);
  };

  // وظيفة تنفيذ الحذف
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
    }
  };

  // وظيفة إلغاء الحذف
  const cancelDeletion = () => {
    setIsConfirmModalOpen(false);
    setJobToDelete(null);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (isLoading) return <div>جاري تحميل الوظائف...</div>;
  if (error) return <div>{error}</div>;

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

      <div className="bg-white p-5 w-full rounded">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">
          {jobs.map((j) => (
            <div
              key={j.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-[300px] h-[400px] flex flex-col relative"
            >
              <div className="absolute bottom-2 left-2 flex space-x-2 space-x-reverse">
                <button onClick={() => handleEdit(j)} className="p-1 bg-blue-500 rounded hover:bg-blue-600 cursor-pointer">
                  <PencilSquareIcon className="w-5 h-5 text-white" />
                </button>
                {/* استخدام الدالة الجديدة لفتح مودال التأكيد */}
                <button onClick={() => handleDeleteClick(j.id)} className="p-1 bg-red-500 rounded hover:bg-red-600 ms-2 cursor-pointer">
                  <TrashIcon className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
                <Image src={j.cover} alt={j.name} width={280} height={180} unoptimized className="object-contain max-h-[160px]" />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{j.name}</h1>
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
      </div>

      <AddJobModal 
        isVisible={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onJobAdded={handleJobAdded} 
        editingJob={editingJob} 
        showNotification={showNotification} 
      />

      {/* مودال التأكيد الجديد */}
      <ConfirmModal
        isVisible={isConfirmModalOpen}
        message="هل أنت متأكد من حذف هذه الوظيفة؟ لا يمكن التراجع عن هذا الإجراء."
        onConfirm={confirmDeletion}
        onCancel={cancelDeletion}
      />

      {/* شريط الإشعارات (Toast) */}
      <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: null, type: 'success' })} />
    </div>
  );
}

export default Jobs;