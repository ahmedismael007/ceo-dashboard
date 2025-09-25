"use client";
import CardsLoading from "@/components/CardsLoading";
import EmptyState from "@/components/EmptyState";
import { useIndex } from "@/lib/api/apiService";
import { Button } from "@mui/material";
import React from "react";
import AddIcon from "@mui/icons-material/Add";

const Projects = ({ dict, lang }: { dict: any; lang: string }) => {
  const {
    data: projects,
    isLoading,
    error,
  } = useIndex("project-management/projects");
  return (
    <div>
      <div className="flex justify-end">
        <Button variant="contained" endIcon={<AddIcon />}>
          {dict.project_management.add_project}
        </Button>
      </div>
      {isLoading ? (
        <CardsLoading />
      ) : (
        <>
          {projects.length == 0 ? (
            <EmptyState>
              <p>لم يتم إنشاء أي مشاريع.</p>
            </EmptyState>
          ) : (
            ""
          )}
        </>
      )}
    </div>
  );
};

export default Projects;
