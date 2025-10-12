"use client";
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from "react";
import { OrganizationChart } from "primereact/organizationchart";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { useIndex, store, update } from "@/lib/api/apiService";
import { Skeleton, Typography, Box, Button as Btn } from "@mui/material";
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

  // Fetch departments from API using the tree endpoint for hierarchical structure
  const {
    data: departmentsTree,
    res: rawResponse,
    isLoading,
    error,
    mutate: mutateDepartments,
  } = useIndex<Department>("project-management/departments/tree");

  // Also fetch root department for CEO node
  const { data: rootDepartment, mutate: mutateRootDepartment } =
    useIndex<Department>("project-management/departments/root");

  // Debug API responses
  useEffect(() => {
    console.log("🔍 API Debug - RAW response:", rawResponse);
    console.log("🔍 API Debug - departmentsTree response:", departmentsTree);
    console.log("🔍 API Debug - rootDepartment:", rootDepartment);
    console.log("🔍 API Debug - isLoading:", isLoading);
    console.log("🔍 API Debug - error:", error);
  }, [departmentsTree, rootDepartment, rawResponse, isLoading, error]);

  // Fetch users for manager dropdown
  const {
    data: usersData,
    isLoading: isLoadingUsers,
    error: usersError,
  } = useIndex<any>("users");

  // Debug users API call
  useEffect(() => {
    console.log("🔍 Users API Debug:");
    console.log("- usersData:", usersData);
    console.log("- isLoadingUsers:", isLoadingUsers);
    console.log("- usersError:", usersError);
  }, [usersData, isLoadingUsers, usersError]);

  // Loading states for API operations
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isMoving, setIsMoving] = useState(false);

  // Jobs display state
  const [selectedDepartmentJobs, setSelectedDepartmentJobs] = useState<any[]>(
    []
  );
  const [showingJobsFor, setShowingJobsFor] = useState<string | null>(null);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [jobsDialogVisible, setJobsDialogVisible] = useState(false);
  const [selectedDepartmentData, setSelectedDepartmentData] =
    useState<any>(null);

  // Function to fetch department with jobs using the new API endpoint
  const fetchDepartmentJobs = async (
    departmentId: number,
    departmentName: string
  ) => {
    try {
      setIsLoadingJobs(true);

      // Use the new departments-with-jobs/{id} endpoint
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/project-management/departments-with-jobs/${departmentId}`
      );
      const data = await response.json();

      if (response.ok) {
        // Extract jobs from the department data
        const jobs = data.data?.jobs || data.jobs || [];
        const department = data.data || data;

        console.log("🔍 Department with jobs data:", {
          department,
          jobs,
          jobsCount: jobs.length,
        });

        setSelectedDepartmentJobs(jobs);
        setSelectedDepartmentData(department);
        // Use the department name from API response if available, otherwise use the passed name
        const displayName =
          department?.name?.ar ||
          department?.name?.en ||
          department?.name ||
          departmentName;
        setShowingJobsFor(displayName);

        // Open the jobs dialog
        setJobsDialogVisible(true);
      } else {
        console.error("Error fetching department with jobs:", data);
        setSelectedDepartmentJobs([]);
        setSelectedDepartmentData(null);
        setShowingJobsFor(null);
        setJobsDialogVisible(false);

        // Show user-friendly error message
        alert(`خطأ في تحميل وظائف القسم: ${data.message || "خطأ غير معروف"}`);
      }
    } catch (error) {
      console.error("Error fetching department jobs:", error);
      setSelectedDepartmentJobs([]);
      setSelectedDepartmentData(null);
      setShowingJobsFor(null);
      setJobsDialogVisible(false);

      // Show network error message
      alert("خطأ في الاتصال بالخادم. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsLoadingJobs(false);
    }
  };

  // Memoized save function to prevent infinite re-renders
  const handleSave = useCallback(async () => {
    try {
      if (mode === "add") {
        setIsCreating(true);

        // Prepare data for API
        const departmentData = {
          name: {
            ar: form.name,
            en: form.name,
          },
          description: form.title,
          manager_id: form.managerId || null,
        };

        // Check if we have any departments at all
        const hasAnyDepartments =
          (data && data.length > 0) ||
          (departmentsTree &&
            Array.isArray(departmentsTree) &&
            departmentsTree.length > 0) ||
          (rootDepartment && (rootDepartment as any)?.id);

        if (!hasAnyDepartments || !targetNode) {
          // No departments exist OR adding first department - create as root using root API
          console.log(
            "Creating root department (first department):",
            departmentData
          );
          await store("project-management/departments/root", departmentData);
          // Refresh both tree and root data
          mutateRootDepartment();
        } else {
          // Departments exist - create sub-department using regular API
          let parentId = null;

          if (targetNode) {
            if (targetNode.key.startsWith("ceo-")) {
              // Adding under CEO - use CEO's actual ID
              parentId = parseInt(targetNode.key.replace("ceo-", ""));
            } else {
              // Adding under regular department
              parentId = parseInt(targetNode.key);
            }
          }

          const regularDepartmentData = {
            ...departmentData,
            parent_id: parentId,
          };

          console.log("Creating department:", regularDepartmentData);
          await store("project-management/departments", regularDepartmentData);
        }

        // Refresh departments data
        setTimeout(() => {
          mutateDepartments();
          mutateRootDepartment();
        }, 100);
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

        // Check if this is a root department or CEO node
        const isRootDepartment =
          targetNode.data.isRoot ||
          targetNode.data.level === 0 ||
          targetNode.key?.startsWith("ceo-") ||
          targetNode.type === "ceo";

        console.log("Updating department:", {
          id: targetNode.data.id,
          isRoot: isRootDepartment,
          data: departmentData,
        });

        if (isRootDepartment) {
          // Use root department update API endpoint
          await update(
            "project-management/departments/root",
            targetNode.data.id,
            departmentData
          );
          // Also update root departments data
          mutateRootDepartment();
        } else {
          // Use regular department update API endpoint
          await update(
            "project-management/departments",
            targetNode.data.id,
            departmentData
          );
        }

        // Update local state instead of reloading
        setTimeout(() => {
          mutateDepartments();
          mutateRootDepartment();
        }, 100);
      }

      // Close dialog and reset form
      setVisible(false);
      setForm({
        name: "",
        title: "",
        email: "",
        managerId: null,
        managerName: "",
      });
      setMode("add");
      setTargetNode(null);
    } catch (error: any) {
      alert(dict?.errors?.save_failed || "حدث خطأ أثناء الحفظ");
    } finally {
      setIsCreating(false);
      setIsUpdating(false);
    }
  }, [
    mode,
    form,
    data,
    departmentsTree,
    rootDepartment,
    targetNode,
    store,
    update,
    mutateDepartments,
    mutateRootDepartment,
    dict,
  ]);

  // Memoized dialog footer to prevent infinite re-renders
  const dialogFooter = useMemo(
    () => (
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
          onClick={handleSave}
          loading={isCreating || isUpdating}
          disabled={isCreating || isUpdating}
        />
      </div>
    ),
    [
      dict?.common?.cancel,
      dict?.common?.save,
      isCreating,
      isUpdating,
      handleSave,
    ]
  );

  // Transform department data to tree node format
  const transformDepartmentToNode = useCallback(
    (dept: Department): any => {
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
        children:
          dept.children?.data?.map((child: Department) =>
            transformDepartmentToNode(child)
          ) || [],
      };
    },
    [lang]
  );

  // Transform departments tree data to organization chart format
  useEffect(() => {
    // Don't process while still loading
    if (isLoading) {
      return;
    }

    // Check if we have tree data
    const hasTreeData =
      departmentsTree &&
      ((Array.isArray(departmentsTree) && departmentsTree.length > 0) ||
        (!Array.isArray(departmentsTree) && (departmentsTree as any)?.id));

    const hasRootData = rootDepartment && (rootDepartment as any)?.id;

    if (!hasTreeData && !hasRootData) {
      // No data at all - show empty state
      setData([]);
      return;
    }

    if (!hasTreeData && hasRootData) {
      // Only root department exists - create CEO node
      const rootDept = rootDepartment as any;
      const ceoNode = {
        key: `ceo-${rootDept.id}`,
        expanded: true,
        type: "ceo",
        data: {
          id: rootDept.id,
          name:
            rootDept.name?.[lang as keyof typeof rootDept.name] ||
            rootDept.name?.ar ||
            rootDept.name?.en ||
            "CEO",
          title: rootDept.description || "Chief Executive Officer",
          email: rootDept.manager?.email || "ceo@company.com",
          managerName:
            rootDept.manager?.name ||
            rootDept.manager?.email?.split("@")[0] ||
            "CEO",
          usersCount: rootDept.users?.length || 0,
          level: 0,
          isRoot: true,
          manager_id: rootDept.manager_id,
        },
        children: [],
      };
      setData([ceoNode]);
      return;
    }

    // Transform tree data to organization chart format
    const transformTreeToNodes = (departments: Department[]): any[] => {
      return departments.map((dept) => ({
        key: dept.id.toString(),
        expanded: true,
        type: dept.is_root ? "ceo" : "department",
        data: {
          id: dept.id,
          name:
            dept.name?.[lang as keyof typeof dept.name] ||
            dept.name?.ar ||
            dept.name?.en ||
            `Department ${dept.id}`,
          title:
            dept.description ||
            (dept.is_root ? "Chief Executive Officer" : "Department"),
          email: dept.manager?.email || "No manager assigned",
          managerName:
            dept.manager?.name ||
            dept.manager?.email?.split("@")[0] ||
            "No manager",
          manager: dept.manager, // Add the full manager object
          usersCount: dept.users?.length || 0,
          level: dept.level || 0,
          isRoot: dept.is_root,
          manager_id: dept.manager_id,
          parent_id: dept.parent_id,
        },
        children: dept.children?.data
          ? transformTreeToNodes(dept.children.data)
          : [],
      }));
    };

    // We have tree data - transform it
    const treeArray = Array.isArray(departmentsTree)
      ? departmentsTree
      : [departmentsTree];
    const transformedData = transformTreeToNodes(treeArray);

    setData(transformedData);
  }, [
    JSON.stringify(departmentsTree),
    JSON.stringify(rootDepartment),
    lang,
    isLoading,
  ]);

  // Update users list when users data is loaded
  useEffect(() => {
    // console.log("🔍 Processing users data:", {
    //   usersData,
    //   isArray: Array.isArray(usersData),
    //   length: usersData?.length,
    //   type: typeof usersData,
    //   keys: usersData ? Object.keys(usersData) : null
    // });

    // Handle different API response formats
    let actualUsersArray: any[] = [];

    if (usersData) {
      // Check if usersData is directly an array
      if (Array.isArray(usersData)) {
        actualUsersArray = usersData;
      }
      // Check if usersData has a 'data' property with the array
      else if (
        (usersData as any).data &&
        Array.isArray((usersData as any).data)
      ) {
        actualUsersArray = (usersData as any).data;
      }
      // Check if usersData has a 'users' property with the array
      else if (
        (usersData as any).users &&
        Array.isArray((usersData as any).users)
      ) {
        actualUsersArray = (usersData as any).users;
      }
      // If it's an object with user properties, wrap it in an array
      else if ((usersData as any).id) {
        actualUsersArray = [usersData];
      }
    }

    console.log("🔍 Actual users array:", actualUsersArray);

    if (actualUsersArray && actualUsersArray.length > 0) {
      const userOptions = actualUsersArray.map((user: any) => {
        // Handle different name formats
        const firstName = user.first_name || user.firstName || "";
        const lastName = user.last_name || user.lastName || "";
        const fullName = `${firstName} ${lastName}`.trim();

        // Create display name with fallbacks
        const displayName =
          fullName ||
          user.name ||
          user.username ||
          user.display_name ||
          user.email?.split("@")[0] ||
          `User ${user.id}`;

        const userOption = {
          label: displayName,
          value: user.id,
          email: user.email || "",
          name: fullName || user.name || user.username || displayName,
        };

        console.log("🔍 Created user option:", userOption);
        return userOption;
      });

      console.log("🔍 Final user options:", userOptions);
      setUsers(userOptions);
    } else {
      console.log("🔍 No users found, setting empty array");

      // If there's an error or no users, provide a fallback option
      if (usersError || (!isLoadingUsers && !usersData)) {
        console.log("🔍 Creating fallback admin user option");
        const fallbackUsers = [
          {
            label: "مدير النظام (افتراضي)",
            value: 1,
            email: "admin@company.com",
            name: "مدير النظام",
          },
        ];
        setUsers(fallbackUsers);
      } else {
        setUsers([]);
      }
    }
  }, [JSON.stringify(usersData), usersError, isLoadingUsers]);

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

      // Allow dropping on CEO node to make it a root-level department
      // Update parent_id in the backend
      const newParentId =
        targetNode.key === "ceo-root" ? null : parseInt(targetNode.key);

      console.log(
        `Moving department ${dragNode.data.id} to parent ${newParentId}`
      );

      // Keep the current manager unchanged, only update parent_id
      const currentManagerId =
        dragNode.data.manager_id || dragNode.data.manager?.id;
      const fallbackManagerId =
        users && users.length > 0 ? users[0].value : null;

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
        description: dragNode.data.title || dragNode.data.description,
        manager_id: finalManagerId,
      };

      console.log("Moving department:", {
        id: dragNode.data.id,
        payload: updatePayload,
      });

      await update(
        "project-management/departments",
        dragNode.data.id,
        updatePayload
      );

      // Update local state instead of reloading
      // Trigger a re-fetch of departments data
      setTimeout(() => {
        mutateDepartments();
        mutateRootDepartment();
      }, 100);
    } catch (error: any) {
      console.error("Error moving department:", error);
      alert(dict?.errors?.move_failed || "فشل في نقل القسم");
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

    setForm({
      name: node.data.name,
      title: node.data.title || node.data.description || "",
      email: node.data.email || "",
      managerId: currentManagerId,
      managerName: currentManagerName,
    });
    setVisible(true);
  };

  // Remove delete functionality as requested

  // Node template for displaying department information with drag and drop
  const nodeTemplate = (node: any) => {
    if (node.type === "ceo") {
      return (
        <div
          className={`flex flex-col items-center text-center pt-16 pb-3 px-3 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-xl w-[240px] h-[180px] relative transition-all duration-300 ${
            dragNode && dragNode.key !== node.key
              ? "ring-2 ring-yellow-400 shadow-yellow-200/50"
              : ""
          }`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => !isMoving && handleDrop(node)}
          style={{ overflow: "visible" }}
        >
          {/* CEO Profile Image - Half outside the card */}
          <div
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16"
            style={{ zIndex: 1000 }}
          >
            <img
              src={
                node.data.manager?.avatar_url ||
                node.data.manager?.profile?.avatar_url ||
                "https://randomuser.me/api/portraits/men/1.jpg"
              }
              alt="CEO"
              className="w-full h-full object-cover rounded-full shadow-lg"
            />
          </div>

          {/* CEO/Manager Name */}
          <div className="mb-2">
            <span className="text-sm font-semibold opacity-90">
              {node.data.managerName || "CEO"}
            </span>
          </div>

          {/* Department/Company Name - Compact */}
          <div className="mb-3">
            <h3 className="font-bold text-sm leading-tight">
              {node.data.name}
            </h3>
          </div>

          {/* Action buttons - 3 small buttons */}
          <div className="flex gap-0.5 mt-auto">
            <Button
              icon="pi pi-plus"
              rounded
              text
              severity="success"
              className="hover:bg-white/90 border-white/50 p-1 text-xs bg-white"
              style={
                {
                  color: "white",
                  "--text-color": "white",
                  "--primary-color": "white",
                } as React.CSSProperties
              }
              onClick={() => openAddDialog(node)}
              tooltip={dict?.org_structure?.add_department || "إضافة قسم"}
            />
            <Button
              icon="pi pi-pencil"
              rounded
              text
              severity="secondary"
              className="hover:bg-white/90 border-white/50 p-1 text-xs bg-white"
              style={
                {
                  color: "white",
                  "--text-color": "white",
                  "--primary-color": "white",
                } as React.CSSProperties
              }
              onClick={() => openEditDialog(node)}
              tooltip={dict?.org_structure?.edit_ceo || "تعديل الـ CEO"}
            />
            <Button
              icon="pi pi-eye"
              rounded
              text
              severity="info"
              className="hover:bg-white/90 border-white/50 p-1 text-xs bg-white"
              style={
                {
                  color: "white",
                  "--text-color": "white",
                  "--primary-color": "white",
                } as React.CSSProperties
              }
              onClick={() => {
                console.log("Show CEO details:", node.data);
                alert(`عرض تفاصيل الـ CEO: ${node.data.name}`);
              }}
              tooltip={dict?.org_structure?.view_ceo || "عرض الـ CEO"}
            />
          </div>
        </div>
      );
    }

    if (node.type === "department") {
      return (
        <div
          className={`flex flex-col items-center text-center pt-8 pb-3 px-3 bg-gradient-to-br from-white to-gray-50/50 border border-gray-200 rounded-2xl shadow-md hover:shadow-lg w-[240px] h-[160px] transition-all duration-300 ${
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
          {/* Manager Profile Image - Half outside the card */}
          <div
            className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg overflow-hidden"
            style={{ backgroundColor: "#0B8C00" }}
          >
            <img
              src={
                node.data.manager?.avatar_url ||
                node.data.manager?.profile?.avatar_url ||
                "https://randomuser.me/api/portraits/women/3.jpg"
              }
              alt="Manager"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          {/* Manager Name */}
          <div className="mb-2">
            <span className="text-sm font-semibold text-gray-700">
              {node.data.managerName || "لا يوجد مدير"}
            </span>
          </div>

          {/* Department Name - Compact */}
          <div className="mb-3">
            <h3 className="font-bold text-sm leading-tight text-gray-800">
              {node.data.name}
            </h3>
          </div>

          {/* Action buttons - 3 small buttons */}
          <div className="flex gap-0.5 mt-auto">
            <Button
              icon="pi pi-plus"
              rounded
              text
              severity="success"
              className="hover:bg-green-50 text-green-600 border-green-200 p-1 text-xs bg-white"
              onClick={() => openAddDialog(node)}
              tooltip={dict?.org_structure?.add_department || "إضافة قسم"}
            />
            <Button
              icon="pi pi-pencil"
              rounded
              text
              severity="secondary"
              className="hover:bg-gray-50 text-gray-600 border-gray-200 p-1 text-xs bg-white"
              onClick={() => openEditDialog(node)}
              tooltip={dict?.org_structure?.edit_department || "تعديل القسم"}
            />
            <Button
              icon="pi pi-eye"
              rounded
              text
              severity="info"
              className="hover:bg-blue-50 text-blue-600 border-blue-200 p-1 text-xs bg-white"
              onClick={() => {
                console.log("Show department jobs:", node.data);
                fetchDepartmentJobs(node.data.id, node.data.name);
              }}
              tooltip={dict?.org_structure?.view_department || "عرض القسم"}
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
        <div className="flex justify-center items-center h-96">
          <div className="flex flex-col items-center gap-4">
            <Skeleton variant="rectangular" width={300} height={200} />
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
              "فشل في تحميل بيانات الهيكل التنظيمي "}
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

          <Btn variant="contained" onClick={() => openAddDialog(null)}>
            {dict?.org_structure?.add_first_department || "إضافة أول قسم"}
          </Btn>
        </div>
      ) : (
        <div className="w-full overflow-auto mt-12">
          <style jsx global>{`
            .organization-chart .p-organizationchart-node-content {
              border: 0px solid #e5e7eb !important;
              border-radius: 12px !important;
              padding: 0 !important;
              background: transparent !important;
            }
            .organization-chart .p-organizationchart-node-content:hover {
              border-color: #d1d5db !important;
            }
            .organization-chart {
              padding-top: 2rem !important;
            }
          `}</style>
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

      {/* Jobs Display Dialog */}
      <Dialog
        header={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <i className="pi pi-briefcase text-white text-lg"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                وظائف قسم: {showingJobsFor}
              </h3>
              <p className="text-sm text-gray-600">
                عدد الوظائف: {selectedDepartmentJobs.length}
              </p>
            </div>
          </div>
        }
        visible={jobsDialogVisible}
        style={{ width: "90vw", maxWidth: "1200px" }}
        className="!rounded-3xl"
        onHide={() => {
          setJobsDialogVisible(false);
          setShowingJobsFor(null);
          setSelectedDepartmentJobs([]);
          setSelectedDepartmentData(null);
        }}
      >
        <div className="p-4">
          {isLoadingJobs ? (
            <div className="flex justify-center items-center py-12">
              <div className="flex flex-col items-center gap-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="text-gray-600">جاري تحميل الوظائف...</p>
              </div>
            </div>
          ) : selectedDepartmentJobs.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {selectedDepartmentJobs.map((job: any, index: number) => (
                <div
                  key={job.id || index}
                  className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 mb-2 text-lg">
                          {job.title || job.name || `وظيفة ${index + 1}`}
                        </h4>
                        {job.description && (
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {job.description}
                          </p>
                        )}
                      </div>
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center ml-3">
                        <i className="pi pi-id-card text-blue-600 text-sm"></i>
                      </div>
                    </div>

                    {/* Job Details */}
                    <div className="flex flex-col gap-2 mb-4 flex-1">
                      {job.salary && (
                        <div className="flex items-center gap-2 text-sm">
                          <i className="pi pi-dollar text-green-600"></i>
                          <span className="text-gray-700">
                            الراتب: <strong>{job.salary}</strong>
                          </span>
                        </div>
                      )}
                      {job.type && (
                        <div className="flex items-center gap-2 text-sm">
                          <i className="pi pi-tag text-purple-600"></i>
                          <span className="text-gray-700">
                            النوع: <strong>{job.type}</strong>
                          </span>
                        </div>
                      )}
                      {job.status && (
                        <div className="flex items-center gap-2 text-sm">
                          <i className="pi pi-circle-fill text-orange-600"></i>
                          <span className="text-gray-700">
                            الحالة: <strong>{job.status}</strong>
                          </span>
                        </div>
                      )}
                      {job.requirements && (
                        <div className="flex items-center gap-2 text-sm">
                          <i className="pi pi-list text-blue-600"></i>
                          <span className="text-gray-700">
                            المتطلبات: <strong>{job.requirements}</strong>
                          </span>
                        </div>
                      )}
                      {job.created_at && (
                        <div className="flex items-center gap-2 text-sm">
                          <i className="pi pi-calendar text-gray-600"></i>
                          <span className="text-gray-700">
                            تاريخ الإنشاء:{" "}
                            <strong>
                              {new Date(job.created_at).toLocaleDateString(
                                "ar-EG"
                              )}
                            </strong>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2 pt-3 border-t border-gray-100">
                      {/* First Row - View and Job Posting */}
                      <div className="flex gap-2">
                        <Button
                          icon="pi pi-eye"
                          label="عرض"
                          size="small"
                          className="flex-1 !bg-white !text-[#0B8C00] !border-[#0B8C00] hover:!bg-[#0B8C001A]"
                          style={{
                            backgroundColor: "white",
                            color: "#0B8C00",
                            border: "1px solid #0B8C00",
                          }}
                          onClick={() => {
                            console.log("عرض تفاصيل الوظيفة:", job);
                            alert(
                              `عرض تفاصيل الوظيفة: ${job.title || job.name}`
                            );
                          }}
                        />
                        <Button
                          icon="pi pi-megaphone"
                          label="إعلان توظيف"
                          size="small"
                          className="flex-1 !bg-white !text-[#0B8C00] !border-[#0B8C00] hover:!bg-[#0B8C001A]"
                          style={{
                            backgroundColor: "white",
                            color: "#0B8C00",
                            border: "1px solid #0B8C00",
                          }}
                          onClick={() => {
                            console.log("إنشاء إعلان توظيف للوظيفة:", job);
                            alert(
                              `سيتم إنشاء إعلان توظيف لوظيفة: ${
                                job.title || job.name
                              }`
                            );
                          }}
                        />
                      </div>
                      {/* Second Row - Edit */}
                      <div className="flex">
                        <Button
                          icon="pi pi-pencil"
                          label="تعديل الوظيفة"
                          size="small"
                          className="w-full !bg-[#0B8C00] !text-white !border-[#0B8C00] hover:!bg-[#0B8C00]/90"
                          style={{
                            backgroundColor: "#0B8C00",
                            color: "white",
                            border: "1px solid #0B8C00",
                          }}
                          onClick={() => {
                            console.log("تعديل الوظيفة:", job);
                            alert(`تعديل الوظيفة: ${job.title || job.name}`);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="pi pi-briefcase text-gray-400 text-3xl"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-700 mb-2">
                لا توجد وظائف
              </h4>
              <p className="text-gray-500">
                لا توجد وظائف مضافة في هذا القسم حتى الآن
              </p>
            </div>
          )}
        </div>
      </Dialog>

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
        footer={dialogFooter}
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

                console.log("🔍 Selected user:", selectedUser);

                setForm({
                  ...form,
                  managerId: e.value,
                  managerName: selectedUser?.name || selectedUser?.label || "",
                  email: selectedUser?.email || "",
                });
              }}
              options={users}
              placeholder={
                isLoadingUsers
                  ? "جاري تحميل المستخدمين..."
                  : dict?.org_structure?.select_manager || "اختر المدير"
              }
              className="w-full"
              showClear
              filter
              filterBy="label"
              disabled={isLoadingUsers || users.length === 0}
              emptyMessage={
                isLoadingUsers
                  ? "جاري تحميل المستخدمين..."
                  : usersError
                  ? "خطأ في تحميل المستخدمين"
                  : dict?.org_structure?.no_users_found || "لا توجد مستخدمين"
              }
            />
          </div>
        </div>
      </Dialog>
    </Box>
  );
}
