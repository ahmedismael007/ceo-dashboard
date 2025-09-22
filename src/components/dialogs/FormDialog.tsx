import { FormDialogProps } from '@/types/dialogs'
import { Box, Dialog, DialogTitle, Typography } from '@mui/material'
import React from 'react'

const FormDialog = ({ title, open, onClose, children }: FormDialogProps) => {

    return (
        <Dialog open={open} onClose={onClose}>
            <div className='p-10 w-full md:w-[600px]'>
                <Typography variant='h5'>
                    {title}
                </Typography>

                <Box pt={3}>
                    {children}
                </Box></div>
        </Dialog>
    )
}

export default FormDialog