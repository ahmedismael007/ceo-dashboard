import { LocaleParams } from "@/types/globals";
import Cards from "./components/Cards";
import { getDictionary } from "@/lib/utils/dictionaries";
import { Box } from "@mui/system";
import { Button } from "@mui/material";
import Link from "next/link";
import Search from "./components/Search";

const Page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <div>
      <Box>
        <Search dict={undefined} lang={""} />
        <div className="flex justify-between gap-2 mt-4 ">
          <h1 className="text-3xl text-gray-700">
            {dict.buffet.buffet_category}
          </h1>
          <Button
            sx={{ borderRadius: 3 }}
            variant="contained"
            className="bg-primary "
          >
            <Link href={`/${lang}/dashboard/buffet/categories/create`}>
              {dict.buffet.add_buffet_category}
            </Link>
          </Button>
        </div>

        <Cards dict={dict} lang={lang} />
      </Box>
    </div>
  );
};

export default Page;
//  <div className="container mx-auto">
//       <div className="flex items-center justify-between rounded-lg w-full sm:flex-row flex-col">
//         {/* Search Bar */}
//         <Box sx={{ position: "relative", m: 3, width: 300 }}>
//           {loading ? (
//             <Skeleton
//               variant="rectangular"
//               height={40}
//               animation="wave"
//               sx={{ borderRadius: 3, width: 300 }}
//             />
//           ) : (
//             <TextField
//               id="search"
//               placeholder="Search"
//               variant="outlined"
//               size="small"
//               fullWidth
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search style={{ color: "#6B7280" }} />
//                   </InputAdornment>
//                 ),
//               }}
//               sx={{
//                 "& .MuiOutlinedInput-root": {
//                   borderRadius: 3,
//                   bgcolor: "background.paper",
//                 },
//                 "& input": {
//                   pl: 0.5,
//                 },
//               }}
//             />
//           )}
//         </Box>
//       </div>
//       <div className="flex items-start justify-between">
//         {" "}
//         <Button>sadas</Button>
//       </div>
//       <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8 mb-8">
//         {(loading ? Array.from({ length: 5 }) : categories).map(
//           (category: any, index: number) => (
//             <Link
//               key={index}
//               href={`/buffetCategory/${loading ? "" : category.id}`}
//               style={{ textDecoration: "none" }}
//             >
//               <Card
//                 elevation={2}
//                 sx={{
//                   borderRadius: 3,
//                   "&:hover": { boxShadow: 6 },
//                   transition: "all 0.2s ease",
//                 }}
//               >
//                 <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
//                   {loading ? (
//                     <>
//                       <Skeleton variant="text" width={120} height={28} />
//                       <Skeleton variant="text" width={80} height={20} />
//                     </>
//                   ) : (
//                     <>
//                       <div className="">
//                         <div className="flex justify-center items-center">
//                           <Image
//                             className="shrink-0"
//                             src={category.img}
//                             alt={category.name}
//                             width={100}
//                             height={100}
//                           />
//                         </div>
//                         <div className="flex items-center gap-2 justify-between">
//                           <Typography
//                             variant="h6"
//                             fontWeight={700}
//                             color="text.primary"
//                           >
//                             {category.name}
//                           </Typography>
//                           <Typography variant="body2" color="text.secondary">
//                             {category.items.length} items
//                           </Typography>
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </CardContent>
//               </Card>
//             </Link>
//           )
//         )}
//       </div>
//     </div>
