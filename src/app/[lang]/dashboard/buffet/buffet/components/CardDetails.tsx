"use client";

import { destroy, show, useIndex } from "@/lib/api/apiService";
import {
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Link,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const BuffetDetails = ({ dict, lang }: { dict: any; lang: string }) => {
  const { id } = useParams();
  const [buffet, setBuffet] = useState<any>(null);
  const [branch, setBranch] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { data: categories, mutate } = useIndex("buffet-categories", {
    buffet_id: buffet?.id,
  } as any);

  useEffect(() => {
    const fetchBuffetAndBranch = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch buffet data
        const buffetResponse: any = await show("buffet", id as string);

        // Use res if data is undefined, otherwise use data
        const buffetData = buffetResponse.data || buffetResponse.res;

        const cat = buffetResponse.data || buffetResponse.res;

        setBuffet(buffetData);
        // Check if buffet has branch_id
        if (buffetData?.branch_id) {
          try {
            const branchResponse = await show(
              "branches",
              buffetData.branch_id.toString()
            );

            const branchData = branchResponse.data || branchResponse.res;

            if (branchData) {
              setBranch(branchData);
            } else {
              setBranch(null);
            }
          } catch (branchErr: any) {}
        } else {
        }
      } catch (err: any) {
        setError("Failed to load buffet details");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBuffetAndBranch();
  }, [id]);
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedBuffet, setSelectedBuffet] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const open = Boolean(anchorEl);

  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: "success" | "error" | "info" | "warning";
  } | null>(null);

  const handleOpenMenu = (
    event: React.MouseEvent<HTMLButtonElement>,
    buffetId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedBuffet(buffetId);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
    // DO NOT clear selectedBuffet here so dialog has the id
  };

  const handleDeleteClick = (id: any) => {
    // keep selectedBuffet intact, close the menu UI and open dialog
    handleCloseMenu();
    setConfirmOpen(true);
  };
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedBuffet(null);
  };
  const handleEdit = (id: any) => {
    if (!selectedBuffet) return;
    handleCloseMenu();
    router.push(`/${lang}/dashboard/buffet/categories/edit/${selectedBuffet}`);
  };
  const handleConfirmDelete = async () => {
    if (!selectedBuffet) {
      setConfirmOpen(false);
      return;
    }

    try {
      console.log("Deleting buffet with id:", selectedBuffet);
      await destroy("buffet-categories", [selectedBuffet]);

      if (typeof mutate === "function") await mutate();

      setSnackbar({ message: "تم حذف البوفيه بنجاح ✅", severity: "success" });
    } catch (err: any) {
      console.error("Delete error:", err);
      setSnackbar({
        message: err?.response?.data?.message || "حدث خطأ أثناء الحذف ❌",
        severity: "error",
      });
    } finally {
      setConfirmOpen(false);
      setSelectedBuffet(null);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <CircularProgress />
        <Typography className="ml-3">Loading buffet details...</Typography>
      </div>
    );

  if (error)
    return (
      <Typography align="center" sx={{ mt: 5 }} color="error">
        {error}
      </Typography>
    );

  if (!buffet)
    return (
      <Typography align="center" sx={{ mt: 5 }}>
        {dict?.buffet?.not_found || "لم يتم العثور على البوفيه"}
      </Typography>
    );

  return (
    <div className="flex flex-col justify-between gap-3 mt-8 rounded-3xl border border-gray-200 p-6">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <Image
          src={buffet.image_url || "/images/buffet/banquet.png"}
          width={250}
          height={250}
          alt={buffet.name?.[lang] || "buffet"}
          className="rounded-3xl"
        />

        {/* Buffet Details */}
        <div className="flex flex-col space-y-4 flex-1">
          {/* Buffet name */}
          <h1 className="font-bold text-2xl text-primary">
            {dict.buffet.buffet} : {buffet.name[lang]}
          </h1>

          {/* Branch information */}
          {branch ? (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-semibold text-lg text-primary mb-3">
                {dict.branch.branch_info || "Branch Information"}
              </h3>
              <div className="space-y-2">
                <p className="text-gray-700">
                  <strong>{dict.branch.branch_name || "Branch Name"}:</strong>{" "}
                  {branch.name?.[lang]}
                </p>
                <p className="text-gray-700">
                  <strong>{dict.branch.branch_Code || "Branch Code"}:</strong>{" "}
                  {branch.code}
                </p>
                <p className="text-gray-700">
                  <strong>{dict.branch.city || "City"}:</strong> {branch.city}
                </p>
                <p className="text-gray-700">
                  <strong>{dict.branch.district || "District"}:</strong>{" "}
                  {branch.district}
                </p>
                <p className="text-gray-700">
                  <strong>{dict.branch.address || "Address"}:</strong>{" "}
                  {branch.street}, {branch.building_number}
                </p>
                <p className="text-gray-700">
                  <strong>{dict.branch.postal_code || "Postal Code"}:</strong>{" "}
                  {branch.postal_code}
                </p>
                <div className="flex items-center mb-3  gap-2">
                  <span className="font-semibold">
                    {dict.branch.branch_status} :
                  </span>
                  {/* Status dot */}
                  <div
                    className={`w-3 h-3 rounded-full ${
                      buffet.is_active ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>

                  {/* Status text */}
                  <span className="text-sm font-medium text-gray-700">
                    {buffet.is_active
                      ? dict.buffet.buffet_active || "نشط"
                      : dict.buffet.buffet_inActive || "غير نشط"}
                  </span>
                </div>
              </div>
            </div>
          ) : buffet.branch_id ? (
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-yellow-700">
                {dict.buffet.branch_loading || "Loading branch information..."}
              </p>
              <p className="text-sm text-yellow-600 mt-1">
                {dict.buffet.branch_id || "Branch ID"}: {buffet.branch_id}
              </p>
            </div>
          ) : (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-gray-500">
                {dict.buffet.no_branch_info ||
                  "No branch information available"}
              </p>
            </div>
          )}
        </div>
      </div>
      {/* Buffet Categories */}
      <div className="">
        <div className="flex items-center justify-center mt-4">
          <h1 className="font-bold text-2xl text-primary">
            {dict.buffet.category || "Buffet Categories"}
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {Array.isArray(categories?.data) && categories.data.length > 0 ? (
            categories.data
              .filter((cat: any) => cat.buffet_id === buffet?.id)
              .map((cat: any) => (
                <Card
                  key={cat.id}
                  elevation={2}
                  sx={{
                    borderRadius: 3,
                    "&:hover": { boxShadow: 6 },
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  {/* Header Actions */}
                  <div className="flex items-center justify-end mt-2 mx-2">
                    <IconButton
                      onClick={(e) => handleOpenMenu(e, cat.id)}
                      sx={{
                        backgroundColor: "gray.300",
                        width: 28,
                        height: 28,
                        "&:hover": { backgroundColor: "gray.400" },
                      }}
                      aria-controls={open ? "category-menu" : undefined}
                      aria-haspopup="true"
                      aria-expanded={open ? "true" : undefined}
                    >
                      <MoreVertIcon className="text-primary" />
                    </IconButton>

                    <Menu
                      id="category-menu"
                      anchorEl={anchorEl}
                      open={open}
                      onClose={handleCloseMenu}
                      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                      transformOrigin={{ vertical: "top", horizontal: "right" }}
                      PaperProps={{
                        sx: {
                          borderRadius: 2,
                          boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",
                          mt: 1,
                          minWidth: 150,
                          "& .MuiMenuItem-root": {
                            fontSize: 14,
                            borderRadius: 1,
                            "&:hover": { backgroundColor: "rgba(0,0,0,0.05)" },
                          },
                        },
                      }}
                    >
                      <MenuItem
                        onClick={() => handleDeleteClick(cat.id)}
                        sx={{ color: "red" }}
                      >
                        {dict.buffet.Delete_}
                      </MenuItem>
                      <MenuItem onClick={() => handleEdit(cat.id)}>
                        {dict.buffet.Edit}
                      </MenuItem>
                    </Menu>
                  </div>

                  {/* Card Content */}
                  <CardContent>
                    <div className="flex flex-col space-y-2 justify-center items-center">
                      <Image
                        src="/images/buffet/banquet.png"
                        alt={cat.title?.[lang] || "Category"}
                        width={60}
                        height={60}
                      />
                      <h1 className="text-lg font-semibold text-center">
                        {cat.title?.[lang] || "بدون عنوان"}
                      </h1>
                    </div>
                  </CardContent>

                  <CardContent>
                    <div className="flex justify-center mb-2">
                      <Link
                        href={`/${lang}/dashboard/buffet/categories/${cat.id}`}
                      >
                        <RemoveRedEyeIcon
                          sx={{
                            color: "black",
                            backgroundColor: "#E5E7EB",
                            borderRadius: "50%",
                            padding: "6px",
                            fontSize: 28,
                            "&:hover": {
                              backgroundColor: "#E5E9EE",
                              color: "black",
                              transform: "scale(1.1)",
                              transition: "0.2s ease",
                            },
                          }}
                        />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))
          ) : (
            <div className="mt-6 flex items-center justify-center col-span-5 flex-col">
              <Image
                src="/images/empty.svg"
                width={350}
                height={350}
                alt="category"
                className="text-primary"
              />
              <p className="text-primary text-3xl font-bold">
                {dict.buffet.no_buffet}
              </p>
            </div>
          )}
        </div>
        <Dialog
          open={confirmOpen}
          onClose={handleCancelDelete}
          PaperProps={{ sx: { borderRadius: 3, p: 1, minWidth: 360 } }}
        >
          <h1 className=" text-bold text-2xl mt-2 text-start">
            {dict.buffet.ensure_delete}
          </h1>

          <DialogContent>
            <Typography>{dict.buffet.buffet_delete}</Typography>
          </DialogContent>
          <DialogActions sx={{ justifyContent: "flex-end", p: 2 }}>
            <Button onClick={handleCancelDelete}>{dict.buffet.cancel}</Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleConfirmDelete}
            >
              {dict.buffet.Delete_}
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
};

export default BuffetDetails;
