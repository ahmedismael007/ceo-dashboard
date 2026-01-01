"use client"

import React from "react"
import { usePathname, useRouter } from "next/navigation"
import { Select, MenuItem, FormControl, SelectChangeEvent } from "@mui/material"

const SUPPORTED_LANGUAGES = [
    {
        key: 'en',
        label: 'English'
    },
    {
        key: 'ar',
        label: 'العربية'
    },
]

const LanguageSwitcher = () => {
    const pathname = usePathname()
    const router = useRouter()

    const segments = pathname.split("/")
    const currentLang = segments[1] || "en"

    const handleChange = (event: SelectChangeEvent<string>) => {
        const newLang = event.target.value as string
        if (newLang === currentLang) return

        segments[1] = newLang
        router.push(segments.join("/"))
    }

    return (
        <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
                value={currentLang}
                onChange={handleChange}
                variant="outlined"
            >
                {SUPPORTED_LANGUAGES.map((lang) => (
                    <MenuItem key={lang.key} value={lang.key}>
                        {lang.label}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    )
}

export default LanguageSwitcher
