import { FormDialogProps } from '@/types/dialogs'
import { Box, Dialog, DialogTitle, Typography } from '@mui/material'
import React from 'react'

const FormDialog = ({ title, open, onClose, children }: FormDialogProps) => {

    return (
        <Dialog 
            open={open} 
            onClose={onClose}
            maxWidth="sm"
            PaperProps={{
                sx: {
                    width: '500px',
                    maxHeight: 'none',
                    overflow: 'visible'
                }
            }}
        >
            <div className='p-6 w-full'>
                <Typography variant='h5'>
                    {title}
                </Typography>

                <Box pt={3}>
                    {children}
                </Box>
            </div>
        </Dialog>
    )
}

export default FormDialog