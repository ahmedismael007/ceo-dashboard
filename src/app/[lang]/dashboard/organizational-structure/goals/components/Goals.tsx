"use client";
import FormDialog from "@/components/dialogs/FormDialog";
import EmptyState from "@/components/EmptyState";
import Surface from "@/components/Surface";
import { destroy, useIndex } from "@/lib/api/apiService";
import {
  Button,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Skeleton,
  Typography,
} from "@mui/material";
import Image from "next/image";
import React from "react";
import GoalForm from "../forms/GoalForm";
import AddIcon from "@mui/icons-material/Add";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const Goals = ({ dict, lang }: { dict: any; lang: string }) => {
  const { data, isLoading, mutate } = useIndex("project-management/goals");
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [selectedGoal, setSelectedGoal] = React.useState<any>(null);

  const handleOpen = (title: string, data: any = null) => {
    setTitle(title);
    setSelectedGoal(data);
    setOpen(true);
  };

  const handleClose = () => {
    mutate;
    setOpen(false);
    setSelectedGoal(null);
    mutate();
  };

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);
  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>, goal?: any) => {
    setSelectedGoal(goal);
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMenu = (action: string) => {
    console.log("🔍 Menu action:", action);
    console.log("🔍 Selected goal:", selectedGoal);

    switch (action) {
      case "edit":
        handleOpen(dict.org_structure.edit_goal, selectedGoal);
        break;

      case "delete":
        destroy("project-management/goals", [selectedGoal.id]).finally(() =>
          mutate()
        );
        break;
    }
    setAnchorEl(null);
  };
  return (
    <div>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {[...Array(12)].map((_, idx) => (
            <Surface key={idx}>
              <div className="flex flex-col items-center gap-4">
                {/* Icon skeleton */}
                <Skeleton variant="circular" width={80} height={80} />

                {/* Text lines */}
                <div className="w-full flex flex-col items-center gap-2">
                  <Skeleton variant="text" width="60%" height={20} />
                  <Skeleton variant="text" width="40%" height={20} />
                </div>
              </div>
            </Surface>
          ))}
        </div>
      ) : (
        <>
          {data.length == 0 ? (
            <EmptyState>
              <Typography> {dict.org_structure.no_goals} </Typography>

              <Button
                variant="contained"
                onClick={() => handleOpen(dict.org_structure.add_goal, data)}
              >
                {dict.org_structure.add_goal}
              </Button>
            </EmptyState>
          ) : (
            <div>
              <div className="flex justify-end mb-5">
                <Button
                  variant="contained"
                  onClick={() => handleOpen(dict.org_structure.add_goal)}
                  endIcon={<AddIcon />}
                >
                  {dict.org_structure.add_goal}
                </Button>
              </div>
              <div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {data.map((goal: any) => (
                  <Surface key={goal.id}>
                    <div>
                      <div className="flex justify-end">
                        <IconButton
                          onClick={(event) => handleOpenMenu(event, goal)}
                        >
                          <MoreHorizIcon />
                        </IconButton>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center items-center gap-6 pb-6">
                      {goal.media_url ? (
                        // Use regular img tag for external images to avoid Next.js restrictions
                        <img
                          src={goal.media_url}
                          alt="goal"
                          className="w-16 h-16 object-cover"
                        />
                      ) : (
                        // Use Next.js Image for local images
                        <Image
                          src="/images/goal.svg"
                          alt="goal"
                          width={200}
                          height={200}
                          className="w-16 h-16 object-cover"
                        />
                      )}
                      <div className="text-center">
                        <Typography variant="h6">{goal.title[lang]}</Typography>
                        <p className="text-center">{goal.description[lang]}</p>
                      </div>
                    </div>
                  </Surface>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      <FormDialog title={title} open={open} onClose={handleClose}>
        <GoalForm
          dict={dict}
          lang={lang}
          goal={selectedGoal}
          onSaved={handleClose}
        />
      </FormDialog>

      <Menu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <MenuItem onClick={() => handleCloseMenu("edit")}>
          <ListItemIcon>
            <EditIcon />
          </ListItemIcon>
          <ListItemText>{dict.org_structure.edit_goal}</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleCloseMenu("delete")}>
          <ListItemIcon>
            <DeleteIcon />
          </ListItemIcon>
          <ListItemText>{dict.org_structure.delete_goal} </ListItemText>
        </MenuItem>
      </Menu>
    </div>
  );
};

export default Goals;
