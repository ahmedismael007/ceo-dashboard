"use client";
import FormDialog from "@/components/dialogs/FormDialog";
import { useIndex } from "@/lib/api/apiService";
import { Button, Skeleton, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import VisionForm from "../forms/VisionForm";
import EditDocumentIcon from "@mui/icons-material/EditDocument";
import { VisionType } from "@/types/projectManagement";
import { VisionFormValues } from "../forms/visionSchema";

const Vision = ({ dict, lang }: { dict: any; lang: string }) => {
  const { data, mutate, isLoading, error } = useIndex<VisionFormValues>(
    "project-management/visions/latest"
  );

  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [selectedVision, setSelectedVision] =
    React.useState<VisionFormValues | null>(null);

  const handleOpen = (title: string, vision: any = null) => {
    setTitle(title);
    setSelectedVision(vision);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedVision(null);
    mutate();
  };

  return (
    <div>
      {isLoading ? (
        <div className="grid grid-cols-3 gap-20">
          {/* Left image skeleton */}
          <div>
            <Skeleton variant="rectangular" width="100%" height={400} />
          </div>

          {/* Right text skeleton */}
          <div className="col-span-2 flex flex-col justify-center">
            <Skeleton variant="text" width={200} height={50} />

            <div className="pt-5 w-[90%]">
              <Skeleton variant="text" width="100%" height={30} />
              <Skeleton variant="text" width="95%" height={30} />
              <Skeleton variant="text" width="90%" height={30} />
              <Skeleton variant="text" width="80%" height={30} />
            </div>

            <div className="pt-10">
              <Skeleton variant="rectangular" width={180} height={45} />
            </div>
          </div>
        </div>
      ) : (
        <>
          {data.length == 0 ? (
            <div className="flex flex-col gap-4 justify-center items-center text-center">
              <Image
                src={"/images/empty.svg"}
                alt="Empty"
                width={200}
                height={300}
                className="w-[350px] h-[350px]"
              />

              <Typography> {dict.org_structure.no_vision} </Typography>

              <Button
                variant="contained"
                onClick={() => handleOpen(dict.org_structure.add_vision)}
              >
                {dict.org_structure.add_vision}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-20 ">
              <div>
                <Image
                  src={"/images/vision.svg"}
                  alt="vision"
                  width={400}
                  height={400}
                  className="w-full h-full"
                />
              </div>
              <div className="col-span-2 flex flex-col justify-center">
                <div>
                  <Typography variant="h4">{dict.sidebar.vision}</Typography>

                  <p className="pt-5 text-justify w-[90%] leading-[2rem]">
                    {data.description[lang]}
                  </p>

                  <div className="pt-10">
                    <Button
                      variant="contained"
                      endIcon={<EditDocumentIcon />}
                      onClick={() =>
                        handleOpen(dict.org_structure.edit_vision, data)
                      }
                    >
                      {dict.org_structure.edit_vision}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
      <FormDialog title={title} open={open} onClose={handleClose}>
        <VisionForm dict={dict} lang={lang} vision={selectedVision} />
      </FormDialog>
    </div>
  );
};

export default Vision;
