"use client";
import React, { useState, useEffect } from "react";
import { OrganizationChart } from "primereact/organizationchart";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { useIndex, store, update } from "@/lib/api/apiService";
import { Skeleton, Typography, Box } from "@mui/material";
import Image from "next/image";

interface Department {
  id: number;
  name: { ar: string; en: string };
  description: string;
  parent_id: number | null;
  manager_id: number;
  manager: {
    id: number;
    name: string | null;
    email: string;
  };
  users: Array<{
    id: number;
    name: string | null;
    email: string;
  }>;
  children: {
    data: Department[];
    has_children: boolean;
  };
  level: number;
  is_root: boolean;
  has_children: boolean;
}

export default function OrganizationStructure({
  dict,
  lang,
}: {
  dict: any;
  lang: string;
}) {
  const [selection, setSelection] = useState([]);
  const [data, setData] = useState<any[]>([]);
  const [dragNode, setDragNode] = useState<any>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [targetNode, setTargetNode] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    title: "",
    email: "",
    managerId: null,
    managerName: "",
  });
  const [users, setUsers] = useState<any[]>([]);

  // Fetch departments from API
  const {
    data: departments,
    isLoading,
    error,
    mutate: mutateDepartments,
  } = useIndex<Department>("project-management/departments");

  // Fetch users for manager dropdown
  const { data: usersData } = useIndex<any>("/users");

  // Loading states for API operations
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isMoving, setIsMoving] = useState(false);

  // Transform API data to OrganizationChart format
  const transformDepartmentToNode = (dept: Department): any => {
    return {
      key: dept.id.toString(),
      expanded: true,
      type: "department",
      data: {
        id: dept.id,
        name: dept.name[lang as keyof typeof dept.name] || dept.name.en,
        title: dept.description,
        email: dept.manager?.email || "No manager assigned",
        managerName:
          dept.manager?.name ||
          dept.manager?.email?.split("@")[0] ||
          "No manager",
        usersCount: dept.users?.length || 0,
        level: dept.level,
        isRoot: dept.is_root,
      },
      children: dept.children?.data?.map(transformDepartmentToNode) || [],
    };
  };

  // Update data when departments are loaded
  useEffect(() => {
    if (departments && departments.length > 0) {
      const transformedData = departments.map(transformDepartmentToNode);

      // Create CEO root node with all departments as children
      const ceoNode = {
        key: "ceo-root",
        expanded: true,
        type: "ceo",
        data: {
          id: "ceo",
          name: "CEO",
          title:
            dict?.org_structure?.chief_executive_officer ||
            "Chief Executive Officer",
          email: "ceo@company.com",
          managerName: "CEO",
          usersCount: 0,
          level: 0,
          isRoot: true,
        },
        children: transformedData,
      };

      setData([ceoNode]);
    }
  }, [departments, lang]);

  // Update users list when users data is loaded
  useEffect(() => {
    if (usersData && usersData.length > 0) {
      const userOptions = usersData.map((user: any) => {
        const fullName = `${user.first_name || ""} ${
          user.last_name || ""
        }`.trim();
        const displayName = fullName || user.username || user.email;

        return {
          label: displayName,
          value: user.id,
          email: user.email,
          name: fullName || user.username,
        };
      });
      setUsers(userOptions);
      console.log("Users mapped:", userOptions); // للتأكد من البيانات
    }
  }, [usersData]);

  // Utility functions for drag and drop
  const removeChild = (nodes: any[], key: string): [any[], any | null] => {
    let removed: any = null;
    const newNodes = nodes
      .filter((n) => {
        if (n.key === key) {
          removed = n;
          return false;
        }
        return true;
      })
      .map((n) => {
        if (n.children) {
          const [newChildren, childRemoved] = removeChild(n.children, key);
          if (childRemoved) removed = childRemoved;
          return { ...n, children: newChildren };
        }
        return n;
      });
    return [newNodes, removed];
  };

  const insertChild = (
    nodes: any[],
    parentKey: string,
    newNode: any
  ): any[] => {
    return nodes.map((n) => {
      if (n.key === parentKey) {
        return { ...n, children: [...(n.children || []), newNode] };
      }
      if (n.children) {
        return { ...n, children: insertChild(n.children, parentKey, newNode) };
      }
      return n;
    });
  };

  const handleDrop = async (targetNode: any) => {
    if (!dragNode || dragNode.key === targetNode.key || isMoving) return;

    try {
      setIsMoving(true);

      // Don't allow dropping on CEO node
      if (targetNode.key === "ceo-root") {
        alert(
          dict?.errors?.cannot_move_to_ceo ||
            "لا يمكن نقل الأقسام تحت الـ CEO مباشرة"
        );
        return;
      }

      // Update parent_id in the backend
      const newParentId =
        targetNode.key === "ceo-root" ? null : parseInt(targetNode.key);

      console.log(
        `Moving department ${dragNode.data.id} to parent ${newParentId}`
      );
      console.log("dragNode.data:", dragNode.data);
      console.log("targetNode:", targetNode);

      // Keep the current manager unchanged, only update parent_id
      const currentManagerId =
        dragNode.data.manager_id || dragNode.data.manager?.id;
      const fallbackManagerId =
        users && users.length > 0 ? users[0].value : null;

      console.log("Current manager ID:", currentManagerId);
      console.log("Fallback manager ID:", fallbackManagerId);
      console.log("Available users:", users);

      // Always ensure we have a manager_id (required by backend)
      const finalManagerId = currentManagerId || fallbackManagerId;

      if (!finalManagerId) {
        alert(
          "لا يمكن نقل القسم: لا يوجد مستخدمين في النظام. يرجى إضافة مستخدمين أولاً."
        );
        return;
      }

      const updatePayload = {
        parent_id: newParentId,
        name: {
          ar: dragNode.data.name?.ar || dragNode.data.name,
          en: dragNode.data.name?.en || dragNode.data.name,
        },
        description: dragNode.data.description,
        manager_id: finalManagerId,
      };

      console.log("Update payload:", updatePayload);

      await update(
        "project-management/departments",
        dragNode.data.id,
        updatePayload
      );

      // Update local state instead of reloading
      // Trigger a re-fetch of departments data
      mutateDepartments();
    } catch (error: any) {
      console.error("Error moving department:", error);

      // Show detailed error message
      if (error.response) {
        console.error("Error response:", error.response.data);
        const errorMessage =
          error.response.data?.message ||
          error.response.data?.errors ||
          `خطأ ${error.response.status}`;
        alert(`فشل في نقل القسم: ${JSON.stringify(errorMessage)}`);
      } else {
        alert(dict?.errors?.move_failed || "فشل في نقل القسم");
      }
    } finally {
      setIsMoving(false);
      setDragNode(null);
    }
  };

  // CRUD operations
  const openAddDialog = (parentNode: any | null = null) => {
    setMode("add");
    setTargetNode(parentNode);
    setForm({
      name: "",
      title: "",
      email: "",
      managerId: null,
      managerName: "",
    });
    setVisible(true);
  };

  const openEditDialog = (node: any) => {
    setMode("edit");
    setTargetNode(node);

    console.log("Edit dialog - node data:", node.data); // للتأكد من البيانات
    console.log("Available users:", users); // للتأكد من المستخدمين

    // Get the current manager ID from the department data
    let currentManagerId =
      node.data.manager_id || node.data.manager?.id || null;
    let currentManagerName = "";

    // If no manager_id but there's a managerName, try to find the user by name
    if (
      !currentManagerId &&
      node.data.managerName &&
      users &&
      users.length > 0
    ) {
      const managerUser = users.find(
        (user) =>
          user.label
            ?.toLowerCase()
            .includes(node.data.managerName.toLowerCase()) ||
          user.name
            ?.toLowerCase()
            .includes(node.data.managerName.toLowerCase()) ||
          user.email
            ?.toLowerCase()
            .includes(node.data.managerName.toLowerCase())
      );
      if (managerUser) {
        currentManagerId = managerUser.value;
        currentManagerName = managerUser.label;
      }
    } else if (currentManagerId && users && users.length > 0) {
      // Find the manager name from users list using the manager_id
      const managerUser = users.find((user) => user.value === currentManagerId);
      currentManagerName = managerUser?.label || "";
    }

    // If still no manager found, use the managerName from node data
    if (!currentManagerName && node.data.managerName) {
      currentManagerName = node.data.managerName;
    }

    console.log(
      "Manager ID:",
      currentManagerId,
      "Manager Name:",
      currentManagerName
    ); // للتأكد

    setForm({
      name: node.data.name,
      title: node.data.title || node.data.description || "",
      email: node.data.email || "",
      managerId: currentManagerId,
      managerName: currentManagerName,
    });
    setVisible(true);
  };

  const saveNode = async () => {
    try {
      if (mode === "add") {
        setIsCreating(true);

        // Prepare data for API - let's log it first to see what we're sending
        const departmentData = {
          name: {
            ar: form.name,
            en: form.name,
          },
          description: form.title,
          parent_id:
            targetNode && targetNode.key !== "ceo-root"
              ? parseInt(targetNode.key)
              : null,
          manager_id: form.managerId || null,
        };

        console.log("Sending department data:", departmentData);

        // Create department via API
        await store("project-management/departments", departmentData);

        // Update local state instead of reloading
        mutateDepartments();
      } else if (mode === "edit" && targetNode) {
        setIsUpdating(true);

        // Prepare data for API update
        const departmentData = {
          name: {
            ar: form.name,
            en: form.name,
          },
          description: form.title,
          manager_id: form.managerId,
        };

        // Update department via API
        await update(
          "project-management/departments",
          targetNode.data.id,
          departmentData
        );

        // Update local state instead of reloading
        mutateDepartments();
      }

      setVisible(false);
    } catch (error: any) {
      console.error("Error saving department:", error);

      // Log detailed error information
      if (error.response) {
        console.error("Error response:", error.response.data);
        console.error("Error status:", error.response.status);

        // Show more specific error message
        const errorMessage =
          error.response.data?.message ||
          error.response.data?.errors ||
          `خطأ ${error.response.status}: ${error.response.statusText}`;
        alert(`فشل في حفظ القسم: ${JSON.stringify(errorMessage)}`);
      } else {
        alert(dict?.errors?.save_failed || "حدث خطأ أثناء الحفظ");
      }
    } finally {
      setIsCreating(false);
      setIsUpdating(false);
    }
  };

  // Remove delete functionality as requested

  // Node template for displaying department information with drag and drop
  const nodeTemplate = (node: any) => {
    if (node.type === "ceo") {
      return (
        <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-xl shadow-lg min-w-[250px]">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-3">
            <span className="text-purple-600 font-bold text-2xl">👑</span>
          </div>
          <span className="font-bold text-xl mb-2">{node.data.name}</span>
          <span className="text-sm mb-2 opacity-90">{node.data.title}</span>
          <span className="text-xs opacity-75">{node.data.email}</span>
        </div>
      );
    }

    if (node.type === "department") {
      return (
        <div
          className={`flex flex-col items-center text-center p-6 bg-gradient-to-br from-white to-gray-50/50 border border-gray-200 rounded-2xl shadow-md hover:shadow-lg w-[240px] h-[300px] transition-all duration-300 ${
            isMoving
              ? "cursor-wait opacity-50"
              : "cursor-move hover:shadow-lg hover:-translate-y-1"
          } ${
            dragNode?.key === node.key
              ? "ring-2 ring-green-400 shadow-green-200/50"
              : ""
          }`}
          draggable={!isMoving}
          onDragStart={() => !isMoving && setDragNode(node)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => !isMoving && handleDrop(node)}
        >
          {/* Icon with green theme like the employee card */}
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <span className="text-white font-bold text-xl">
              {node.data.name.charAt(0)}
            </span>
          </div>

          {/* Department name - bold and prominent */}
          <h3 className="font-bold text-lg text-gray-800 mb-4">
            {node.data.name}
          </h3>

          {/* Manager info with green accent */}
          <div className="flex items-center gap-2 mb-2 px-3 py-1.5 bg-green-50 rounded-full border border-green-100">
            <i className="pi pi-user text-green-600 text-xs"></i>
            <span className="text-xs text-green-700 font-medium">
              {node.data.managerName ||
                dict?.org_structure?.no_manager ||
                "لا يوجد مدير"}
            </span>
          </div>

          {/* Employee count with gray theme */}
          <div className="flex items-center gap-2 mb-3 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-100">
            <i className="pi pi-users text-gray-600 text-xs"></i>
            <span className="text-xs text-gray-700 font-medium">
              {node.data.usersCount} {dict?.org_structure?.employees || "موظف"}
            </span>
          </div>

          {/* Drag hint */}
          <div className="mb-3 text-xs text-gray-400 font-medium">
            <i className="pi pi-arrows-alt mr-1"></i>
            {dict?.org_structure?.drag_to_move || "اسحب لتحريك القسم"}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 mt-2">
            <Button
              icon="pi pi-plus"
              rounded
              text
              severity="success"
              size="small"
              className="hover:bg-green-50"
              onClick={() => openAddDialog(node)}
              tooltip={dict?.org_structure?.add_department || "إضافة قسم"}
            />
            <Button
              icon="pi pi-pencil"
              rounded
              text
              severity="secondary"
              size="small"
              className="hover:bg-gray-50"
              onClick={() => openEditDialog(node)}
              tooltip={dict?.org_structure?.edit_department || "تعديل القسم"}
            />
          </div>
        </div>
      );
    }
    return node.label;
  };

  if (isLoading) {
    return (
      <Box className="p-6">
        <Typography variant="h4" className="mb-6">
          {dict?.org_structure?.organization_chart || "Organization Chart"}
        </Typography>
        <div className="flex justify-center items-center h-96">
          <div className="flex flex-col items-center gap-4">
            <Skeleton variant="rectangular" width={200} height={100} />
            <div className="flex gap-4">
              <Skeleton variant="rectangular" width={150} height={80} />
              <Skeleton variant="rectangular" width={150} height={80} />
              <Skeleton variant="rectangular" width={150} height={80} />
            </div>
          </div>
        </div>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="p-6">
        <Typography variant="h4" className="mb-6">
          {dict?.org_structure?.organization_chart || "Organization Chart"}
        </Typography>
        <div className="flex flex-col gap-4 justify-center items-center text-center h-96">
          <Image
            src={"/images/empty.svg"}
            alt="Error"
            width={200}
            height={300}
            className="w-[350px] h-[350px]"
          />
          <Typography variant="h6" className="text-gray-600">
            {dict?.errors?.failed_to_load ||
              "فشل في تحميل بيانات الهيكل التنظيمي"}
          </Typography>
          <Typography variant="body2" className="text-gray-500 mb-2">
            {dict?.errors?.try_again || "يرجى المحاولة مرة أخرى"}
          </Typography>
          <Button
            severity="info"
            onClick={() => window.location.reload()}
            className="mt-4"
            label={dict?.common?.refresh || "تحديث الصفحة"}
          />
        </div>
      </Box>
    );
  }

  return (
    <Box className="p-6">
      <Typography variant="h4" className="mb-6">
        {dict?.org_structure?.organization_chart || "Organization Chart"}
      </Typography>

      {data.length === 0 ? (
        <div className="flex flex-col gap-4 justify-center items-center text-center h-96">
          <Image
            src={"/images/empty.svg"}
            alt="Empty"
            width={200}
            height={300}
            className="w-[350px] h-[350px]"
          />
          <Typography variant="h6" className="text-gray-600">
            {dict?.org_structure?.no_departments || "لا توجد أقسام"}
          </Typography>
          <Button
            severity="success"
            onClick={() => openAddDialog(null)}
            className="mt-4"
            label={dict?.org_structure?.add_first_department || "إضافة أول قسم"}
          />
        </div>
      ) : (
        <div className="w-full overflow-auto">
          <OrganizationChart
            value={data}
            selectionMode="multiple"
            selection={selection}
            onSelectionChange={(e: any) => setSelection(e.data)}
            nodeTemplate={nodeTemplate}
            className="organization-chart"
          />
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog
        header={
          mode === "add"
            ? dict?.org_structure?.add_department || "إضافة قسم"
            : dict?.org_structure?.edit_department || "تعديل القسم"
        }
        visible={visible}
        style={{ width: "400px" }}
        className="!rounded-3xl"
        onHide={() => setVisible(false)}
        footer={
          <div className="flex justify-end gap-2">
            <Button
              outlined
              severity="secondary"
              label={dict?.common?.cancel || "إلغاء"}
              onClick={() => setVisible(false)}
            />
            <Button
              severity="success"
              label={dict?.common?.save || "حفظ"}
              onClick={saveNode}
              loading={isCreating || isUpdating}
              disabled={isCreating || isUpdating}
            />
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              {dict?.org_structure?.department_name || "اسم القسم"}
            </label>
            <InputText
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={
                dict?.org_structure?.enter_department_name || "أدخل اسم القسم"
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {dict?.org_structure?.department_description || "وصف القسم"}
            </label>
            <InputText
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder={
                dict?.org_structure?.enter_department_description ||
                "أدخل وصف القسم"
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {dict?.org_structure?.department_manager || "مدير القسم"}
            </label>
            <Dropdown
              value={form.managerId}
              onChange={(e) => {
                const selectedUser = users.find(
                  (user) => user.value === e.value
                );

                console.log("s", users);

                setForm({
                  ...form,
                  managerId: e.value,
                  managerName: selectedUser?.name || selectedUser?.label || "",
                  email: selectedUser?.email || "",
                });
              }}
              options={users}
              placeholder={dict?.org_structure?.select_manager || "اختر المدير"}
              className="w-full"
              showClear
              filter
              filterBy="label"
              emptyMessage={
                dict?.org_structure?.no_users_found || "لا توجد مستخدمين"
              }
            />
          </div>
        </div>
      </Dialog>
    </Box>
  );
}
