

// import React from 'react'
// import Image from 'next/image'
// function Jobs() {

//     const jobs = [
//         {
//             id: 1,
//             img: "/images/jobs/next.webp",
//             name: "Front-End",
//             description: "مطور واجهات أمامية ماهر في React.js و Next.js، مسؤول عن بناء واجهات مستخدم تفاعلية وسريعة الاستجابة باستخدام أحدث التقنيات. سيعمل على تطوير مكونات UI قابلة لإعادة الاستخدام، وتحسين أداء صفحات الويب، وضمان تجربة مستخدم ممتازة عبر مختلف الأجهزة والمتصفحات.",
//             status: "نشط",
//         },
//         {
//             id: 2,
//             img: "/images/jobs/laravel.webp",
//             name: "Back-End",
//             description: "مطور خلفيات متمكن يتولى تصميم وتطوير الأنظمة البرمجية وقواعد البيانات التي تدعم تطبيقات الويب. مسؤول عن بناء واجهات برمجة التطبيقات (APIs) الموثوقة، وتحسين الأداء، وضمان الأمان وسهولة التكامل بين الواجهة الأمامية والخلفية. يعمل على تطوير حلول فعّالة باستخدام أحدث تقنيات الخوادم لضمان استقرار وسرعة النظام.",
//             status: "نشط",
//         },
//         {
//             id: 3,
//             img: "/images/jobs/flutter.png",
//             name: "Flutter",
//             description: "مطور تطبيقات Flutter محترف، مسؤول عن بناء تطبيقات جوال عالية الأداء تعمل على أنظمة Android و iOS من قاعدة كود واحدة. يمتلك خبرة في تصميم واجهات مستخدم جذابة باستخدام Flutter Widgets، والتكامل مع RESTful APIs، وإدارة الحالة باستخدام Provider أو Bloc. يركز على تحسين تجربة المستخدم وسرعة التطبيق مع كتابة كود نظيف وقابل للتوسّع.",
//             status: "نشط",
//         },
//         {
//             id: 4,
//             img: "/images/jobs/cyber.jpg",
//             name: "Cyber Security",
//             description: "مختص في الأمن السيبراني مسؤول عن حماية الأنظمة والشبكات من الهجمات والتهديدات الرقمية. يمتلك خبرة في تحليل الثغرات، واختبار الاختراق، وتأمين البيانات باستخدام أحدث أدوات وتقنيات الحماية. يضمن الالتزام بمعايير الأمان الدولية، ويعمل على مراقبة الأنظمة بشكل مستمر لاكتشاف أي نشاط مشبوه ومنع الاختراقات قبل حدوثها.",
//             status: "نشط",
//         },
//     ]

//     return (
//         <div>
//             <h1 className='text-4xl'>الوظائف</h1>
//             <div className='bg-white p-5 h-32 w-32 rounded'>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {jobs.map((j) => (
//                         <div
//                             key={j.id}
//                             className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-[280px] mx-auto"
//                         >
//                             <Image
//                                 src={j.img}
//                                 alt={j.name}
//                                 width={280}
//                                 height={160}
//                                 className="w-full h-[160px] object-contain"
//                             />
//                             <div className="p-3">
//                                 <h1 className="text-center text-2xl font-semibold mb-1 text-gray-800">{j.name}</h1>
//                                 <p className="text-gray-600 text-sm mb-2 line-clamp-3">{j.description}</p>
//                                 <span
//                                     className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${j.status === "نشط"
//                                             ? "bg-green-100 text-green-700"
//                                             : "bg-gray-100 text-gray-500"
//                                         }`}
//                                 >
//                                     {j.status}
//                                 </span>
//                             </div>
//                         </div>
//                     ))}
//                 </div>


//             </div>
//         </div>
//     )
// }

// export default Jobs;




// "use client";

// import React, { useState, useEffect } from 'react';
// import Image from 'next/image';


// const API_URL = 'http://127.0.0.1:8000/api/v1/jobs'; 


// function Jobs() {
  
//     const [jobs, setJobs] = useState([]);
   
//     const [isLoading, setIsLoading] = useState(true);
   
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         const fetchJobs = async () => {
//             try {
               
//                 const response = await fetch('http://127.0.0.1:8000/api/v1/jobs');
                
//                 if (!response.ok) {
//                     throw new Error(`خطأ في جلب البيانات: ${response.status}`);
//                 }
                
//                 const result = await response.json();
                
             
//                 const processedJobs = result.data.map(job => ({
//                     ...job,
                  
//                     img: "/images/jobs/default.png", 
//                     status: job.status === "active" ? "نشط" : "غير نشط", 
//                 }));

//                 setJobs(processedJobs);
//                 setError(null);

//             } catch (e) {
//                 console.error("فشل في جلب الوظائف:", e);
//                 setError("فشل في تحميل قائمة الوظائف. ");
//             } finally {
//                 setIsLoading(false);
//             }
//         };

//         fetchJobs();
//     }, []); 

  

//     if (isLoading) {
//         return (
//             <div>
//                 <h1 className='text-4xl'>الوظائف</h1>
//                 <div className='bg-white p-5 h-32 w-full rounded flex items-center justify-center'>
//                     <p className="text-xl text-gray-500">جاري عرض الوظائف...</p>
//                 </div>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div>
//                 <h1 className='text-4xl'>الوظائف</h1>
//                 <div className='bg-red-100 p-5 rounded border border-red-400'>
//                     <p className="text-center text-xl text-red-700">{error}</p>
//                 </div>
//             </div>
//         );
//     }

   

//     return (
//         <div>
//             <h1 className='text-4xl'>الوظائف</h1>
           
//             <div className='bg-white p-5 w-full rounded'> 
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                   
//                     {jobs.map((j) => ( 
//                         <div
                         
//                             key={j.id} 
//                             className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-[280px] mx-auto"
//                         >
//                             <Image
                               
//                                 src={j.img} 
//                                 alt={j.name}
//                                 width={280}
//                                 height={160}
//                                 className="w-full h-[160px] object-contain"
//                             />
//                             <div className="p-3">
                                
//                                 <h1 className="text-center text-2xl font-semibold mb-1 text-gray-800">{j.name}</h1>
                              
//                                 <p className="text-gray-600 text-sm mb-2 line-clamp-3">{j.description}</p>
//                                 <span
                                  
//                                     className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${j.status === "نشط"
//                                             ? "bg-green-100 text-green-700"
//                                             : "bg-gray-100 text-gray-500"
//                                         }`}
//                                 >
                                 
//                                     {j.status} 
//                                 </span>
//                             </div>
//                         </div>
//                     ))}
//                 </div>


//             </div>
//         </div>
//     )
// }

// export default Jobs;

"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const API_URL = 'http://127.0.0.1:8000/api/v1/jobs'; 

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`خطأ في جلب البيانات: ${response.status}`);
        }
        const result = await response.json();

        const processedJobs = result.data.map(job => ({
          ...job,
          img: "/images/jobs/default.png",
          status: job.status === "active" ? "نشط" : "غير نشط",
        }));

        setJobs(processedJobs);
        setError(null);
      } catch (e) {
        console.error("فشل في جلب الوظائف:", e);
        setError("فشل في تحميل قائمة الوظائف.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  if (isLoading) {
    return (
      <div>
        <h1 className='text-4xl'>الوظائف</h1>
        <div className='bg-white p-5 h-32 w-full rounded flex items-center justify-center'>
          <p className="text-xl text-gray-500">جاري عرض الوظائف...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1 className='text-4xl'>الوظائف</h1>
        <div className='bg-red-100 p-5 rounded border border-red-400'>
          <p className="text-center text-xl text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className='text-4xl mb-5'>الوظائف</h1>

      <div className='bg-white p-5 w-full rounded'> 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
          {jobs.map((j) => (
            <div
              key={j.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-[500px] h-[400px] flex flex-col"
            >
              <div className="h-[180px] w-full bg-gray-50 flex items-center justify-center">
                <Image
                  src={j.img}
                  alt={j.name}
                  width={280}
                  height={180}
                  className="object-contain max-h-[160px]"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h1 className="text-center text-xl font-semibold mb-2 text-gray-800">{j.name}</h1>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3 text-center">{j.description}</p>
                </div>

                <div className="text-center mt-auto">
                  <span
                    className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${
                      j.status === "نشط"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {j.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Jobs;
