import { LocaleParams } from "@/types/globals"
import { getDictionary } from "@/lib/utils/dictionaries"
import EmailVerification from "./components/EmailVerification";
import Image from "next/image";

const page = async ({ params }: { params: LocaleParams }) => {
    const { lang } = await params;
    const dict = await getDictionary(lang);



    return (
        <div className="flex justify-center items-center p-10 xl:p-20 w-full min-h-screen">
            <div className="bg-secondary p-10 rounded-3xl">
                <div className="flex justify-center mb-5">
                    <Image src="/images/logo.webp" alt="Logo" width="80" height="80" />
                </div>
                <EmailVerification dict={dict} lang={lang} />
            </div>
        </div>

    )
}

export default page
