"use client";

import { useToast } from "@/components/admin/Common/Toast";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Loader2,
  Check,
  Layout,
  Menu,
  Footprints,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import DataTable from "@/components/admin/Common/DataTable";
import {
  getNavigation,
  getNavigationSection,
  createNavigation,
  updateNavigation,
  deleteNavigation,
} from "@/components/api/api";

const NavigationPage = () => {
  const [data, setData] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    sections: [],
    name: "",
    slug: "",
    url: "",
    type: "page",
    rank: 1,
    status: true,
  });

  const toast = useToast();

  useEffect(() => {
    fetchData();
    fetchSections();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getNavigation();
      setData(result || []);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load navigation items");
    } finally {
      setLoading(false);
    }
  };

  const fetchSections = async () => {
    try {
      const result = await getNavigationSection();
      setSections(result || []);
    } catch (error) {
      console.error("Error loading sections:", error);
      toast.error("Failed to load navigation sections");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validations
    if (formData.sections.length === 0) {
      return toast.warning("Please select at least one section");
    }
    if (!formData.name.trim()) {
      return toast.warning("Please enter a navigation name");
    }
    if (formData.type === "page" && !formData.slug.trim()) {
      return toast.warning("Please enter a slug for page type");
    }
    if (formData.type === "link" && !formData.url.trim()) {
      return toast.warning("Please enter a URL for link type");
    }

    try {
      setLoading(true);

      if (editing) {
        // Delete all related items when editing
        const relatedItems = data.filter((nav) => nav.name === editing.name);
        await Promise.all(
          relatedItems.map((item) => deleteNavigation(item.id)),
        );
      }

      // Create navigation items for each selected section
      await Promise.all(
        formData.sections.map((sectionId) => {
          const submitData = new FormData();
          submitData.append("section", sectionId);
          submitData.append("name", formData.name);
          submitData.append("slug", formData.slug || "");
          submitData.append("url", formData.url || "");
          submitData.append("type", formData.type);
          submitData.append("rank", formData.rank);
          submitData.append("status", formData.status);
          return createNavigation(submitData);
        }),
      );

      toast.success(
        editing
          ? "Navigation updated successfully"
          : "Navigation created successfully",
      );
      fetchData();
      handleCloseModal();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditing(item);
    const relatedItems = data.filter((nav) => nav.name === item.name);
    setFormData({
      sections: relatedItems
        .map((nav) => nav.section?.id || nav.section)
        .filter(Boolean),
      name: item.name || "",
      slug: item.slug || "",
      url: item.url || "",
      type: item.type || "page",
      rank: item.rank || 1,
      status: item.status ?? true,
    });
    setModalOpen(true);
  };

  const handleDelete = (item) => {
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;

    const relatedItems = data.filter((nav) => nav.name === itemToDelete.name);

    try {
      setLoading(true);
      await Promise.all(relatedItems.map((nav) => deleteNavigation(nav.id)));
      toast.success("Navigation item(s) deleted successfully");
      fetchData();
    } catch (error) {
      console.error("Error deleting item:", error);
      toast.error("An error occurred while deleting");
    } finally {
      setLoading(false);
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditing(null);
    setFormData({
      sections: [],
      name: "",
      slug: "",
      url: "",
      type: "page",
      rank: 1,
      status: true,
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleSection = (sectionId) => {
    setFormData((prev) => {
      const sections = prev.sections.includes(sectionId)
        ? prev.sections.filter((id) => id !== sectionId)
        : [...prev.sections, sectionId];
      return { ...prev, sections };
    });
  };

  const getSectionIcon = (type) => {
    switch (type) {
      case "navbar":
        return Menu;
      case "footer":
        return Footprints;
      default:
        return Layout;
    }
  };

  const uniqueNavItems = data.reduce((acc, item) => {
    const existing = acc.find((nav) => nav.name === item.name);
    if (existing) {
      existing.sections.push(item.section);
      existing.ids.push(item.id);
    } else {
      acc.push({
        ...item,
        sections: [item.section],
        ids: [item.id],
      });
    }
    return acc;
  }, []);

  const columns = [
    {
      key: "name",
      label: "Name",
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="font-semibold">{row.name}</span>
          {row?.sections?.length > 1 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-muted text-muted-foreground rounded-full">
              {row.sections.length}
            </span>
          )}
        </div>
      ),
    },
    {
      key: "sections",
      label: "Visible In",
      render: (row) => (
        <div className="flex flex-wrap gap-1.5">
          {row?.sections?.map((sectionData) => {
            const section = sections.find(
              (sec) => sec.id === sectionData?.id || sec.id === sectionData,
            );
            if (!section) return null;
            const IconComponent = getSectionIcon(section.type);
            return (
              <span
                key={section.id}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-md border bg-card"
              >
                <IconComponent className="w-3 h-3" />
                <span>{section.name}</span>
              </span>
            );
          })}
        </div>
      ),
    },
    {
      key: "type",
      label: "Type",
      render: (row) => (
        <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-md bg-muted capitalize">
          {row.type}
        </span>
      ),
    },
    {
      key: "slug",
      label: "Slug / URL",
      render: (row) => (
        <code className="text-xs bg-muted px-2 py-1 rounded">
          {row.type === "page" ? row.slug : row.url}
        </code>
      ),
    },
    {
      key: "rank",
      label: "Order",
      render: (row) => (
        <span className="inline-flex items-center justify-center w-8 h-8 text-sm font-semibold rounded-lg bg-muted">
          {row.rank}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            row.status
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
          }`}
        >
          {row.status ? "Active" : "Inactive"}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm border p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Navigation Management
            </h1>
            <p className="text-muted-foreground mt-1 flex items-center gap-2">
              <Layout className="w-4 h-4" />
              Organize site navigation across multiple locations
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Navigation
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-card rounded-lg p-4 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Items
                </p>
                <p className="text-2xl font-bold mt-1">
                  {uniqueNavItems.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <Layout className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Active
                </p>
                <p className="text-2xl font-bold mt-1">
                  {uniqueNavItems.filter((item) => item.status).length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sections
                </p>
                <p className="text-2xl font-bold mt-1">{sections.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                <Menu className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Data Table */}
        {loading && !data.length ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={uniqueNavItems}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Add/Edit Modal */}
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit Navigation" : "Add Navigation"}
              </DialogTitle>
              <DialogDescription>
                {editing
                  ? "Update the navigation item details below"
                  : "Fill in the details to create a new navigation item"}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 p-4 rounded-lg">
              {/* Section Selection */}
              <div className="space-y-2">
                <Label>
                  Show in Sections <span className="text-destructive">*</span>
                </Label>
                <div className="space-y-2">
                  {sections.map((sec) => {
                    const IconComponent = getSectionIcon(sec.type);
                    return (
                      <div
                        key={sec.id}
                        onClick={() => toggleSection(sec.id)}
                        className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                          formData.sections.includes(sec.id)
                            ? "border-primary bg-primary/5"
                            : "border-border hover:bg-muted/50"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center mr-3 ${
                            formData.sections.includes(sec.id)
                              ? "bg-primary border-primary"
                              : "border-border"
                          }`}
                        >
                          {formData.sections.includes(sec.id) && (
                            <Check
                              className="w-3 h-3 text-primary-foreground"
                              strokeWidth={4}
                            />
                          )}
                        </div>
                        <IconComponent className="w-4 h-4 mr-2 text-muted-foreground" />
                        <div>
                          <div className="text-sm font-medium">{sec.name}</div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {sec.type}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="e.g., About Us"
                  />
                </div>

                {/* Type */}
                <div className="space-y-2">
                  <Label>
                    Type <span className="text-destructive">*</span>
                  </Label>
                  <div className="flex gap-2">
                    {["page", "link"].map((t) => (
                      <Button
                        key={t}
                        type="button"
                        variant={formData.type === t ? "default" : "outline"}
                        onClick={() => handleInputChange("type", t)}
                        className="flex-1 capitalize"
                      >
                        {t}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {formData.type === "page" ? (
                  <>
                    <Label htmlFor="slug">
                      Slug <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="slug"
                      value={formData.slug}
                      onChange={(e) =>
                        handleInputChange("slug", e.target.value)
                      }
                      placeholder="e.g., about-us"
                    />
                  </>
                ) : (
                  <>
                    <Label htmlFor="url">
                      URL <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="url"
                      type="url"
                      value={formData.url}
                      onChange={(e) => handleInputChange("url", e.target.value)}
                      placeholder="https://example.com"
                    />
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Rank */}
                <div className="space-y-2">
                  <Label htmlFor="rank">Order</Label>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        handleInputChange(
                          "rank",
                          Math.max(1, formData.rank - 1),
                        )
                      }
                    >
                      <ArrowDown className="w-4 h-4" />
                    </Button>
                    <Input
                      id="rank"
                      type="number"
                      min="1"
                      value={formData.rank}
                      onChange={(e) =>
                        handleInputChange("rank", parseInt(e.target.value) || 1)
                      }
                      className="text-center"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        handleInputChange("rank", formData.rank + 1)
                      }
                    >
                      <ArrowUp className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <div className="flex items-center h-10 px-3 border rounded-lg">
                    <Switch
                      id="status"
                      checked={formData.status}
                      onCheckedChange={(checked) =>
                        handleInputChange("status", checked)
                      }
                    />
                    <span className="ml-3 text-sm font-medium">
                      {formData.status ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCloseModal}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {editing ? "Update" : "Create"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete "{itemToDelete?.name}" from all
                sections where it appears. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                disabled={loading}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default NavigationPage;
