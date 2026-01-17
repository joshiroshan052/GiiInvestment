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
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Loader2,
  Upload,
  X,
  ArrowUp,
  ArrowDown,
  Check,
} from "lucide-react";
import DataTable from "@/components/admin/Common/DataTable";
import {
  getServiceSection,
  getSection,
  createSection,
  updateSection,
  deleteSection,
} from "@/components/api/api";

const ServicePage = () => {
  const [data, setData] = useState([]);
  const [sections, setSections] = useState([]);
  const [activeSection, setActiveSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editing, setEditing] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    types: "",
    title: "",
    description: "",
    image: null,
    rank: 1,
    status: true,
  });

  const toast = useToast();

  useEffect(() => {
    fetchSections();
    fetchData();
  }, []);

  useEffect(() => {
    if (sections.length > 0 && !activeSection) {
      setActiveSection(sections[0].id);
    }
  }, [sections, activeSection]);

  const fetchSections = async () => {
    try {
      const result = await getServiceSection();
      setSections(result || []);
    } catch (error) {
      console.error("Error loading sections:", error);
      toast.error("Failed to load service sections");
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getSection();
      setData(result || []);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.types) {
      return toast.warning("Please select a service type");
    }
    if (!formData.title.trim()) {
      return toast.warning("Please enter a title");
    }
    if (!formData.description.trim()) {
      return toast.warning("Please enter a description");
    }

    try {
      setLoading(true);
      const submitData = new FormData();
      submitData.append("types", formData.types);
      submitData.append("title", formData.title);
      submitData.append("description", formData.description);
      submitData.append("rank", formData.rank);
      submitData.append("status", formData.status);

      if (formData.image instanceof File) {
        submitData.append("image", formData.image);
      }

      if (editing) {
        await updateSection(editing.id, submitData);
        toast.success("Service updated successfully");
      } else {
        await createSection(submitData);
        toast.success("Service created successfully");
      }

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
    setFormData({
      types: item.types?.id || item.types || "",
      title: item.title || "",
      description: item.description || "",
      image: null,
      rank: item.rank || 1,
      status: item.status ?? true,
    });
    setImagePreview(item.image || null);
    setModalOpen(true);
  };

  const handleDelete = (item) => {
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;

    try {
      setLoading(true);
      await deleteSection(itemToDelete.id);
      toast.success("Service deleted successfully");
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
    setImagePreview(null);
    setFormData({
      types: "",
      title: "",
      description: "",
      image: null,
      rank: 1,
      status: true,
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: null }));
    setImagePreview(null);
  };

  const filteredData = activeSection
    ? data.filter((item) => {
        const itemTypeId = item.types?.id || item.types;
        return itemTypeId === activeSection;
      })
    : [];

  const columns = [
    {
      key: "title",
      label: "Title",
      render: (row) => (
        <div className="flex items-center gap-3">
          {row.image && (
            <img
              src={row.image}
              alt={row.title}
              className="w-10 h-10 rounded object-cover"
            />
          )}
          <span className="font-semibold">{row.title}</span>
        </div>
      ),
    },
    {
      key: "description",
      label: "Description",
      render: (row) => (
        <span className="text-sm text-muted-foreground line-clamp-2">
          {row.description}
        </span>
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

  const getSectionTypeLabel = (type) => {
    const labels = {
      what_we_offer: "What We Offer",
      what_we_do: "What We Do",
      why_choose_us: "Why Choose Us",
    };
    return labels[type] || type;
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm border p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Service Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your services across different sections
            </p>
          </div>
          <Button
            onClick={() => {
              setFormData((prev) => ({ ...prev, types: activeSection || "" }));
              setModalOpen(true);
            }}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Service
          </Button>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b">
          <div className="flex space-x-8 overflow-x-auto">
            {sections.map((section) => {
              const isActive = activeSection === section.id;
              const count = data.filter((item) => {
                const itemTypeId = item.types?.id || item.types;
                return itemTypeId === section.id;
              }).length;

              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`relative px-1 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {getSectionTypeLabel(section.type)}
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 text-xs rounded-full ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
              );
            })}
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
            data={filteredData}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Add/Edit Modal */}
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit Service" : "Add Service"}
              </DialogTitle>
              <DialogDescription>
                {editing
                  ? "Update the service details below"
                  : "Fill in the details to create a new service"}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 p-4 rounded-lg">
              {/* Service Type */}
              <div className="space-y-2">
                <Label htmlFor="types">
                  Service Type <span className="text-destructive">*</span>
                </Label>
                <select
                  id="types"
                  value={formData.types}
                  onChange={(e) => handleInputChange("types", e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                >
                  <option value="">Select type</option>
                  {sections.map((section) => (
                    <option key={section.id} value={section.id}>
                      {getSectionTypeLabel(section.type)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder="e.g., 24/7 Customer Support"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">
                  Description <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  placeholder="Enter service description..."
                  rows={4}
                />
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="image">Service Image</Label>
                {imagePreview ? (
                  <div className="relative w-full h-48 border rounded-lg overflow-hidden">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full hover:bg-destructive/90"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <label
                      htmlFor="image"
                      className="cursor-pointer text-sm text-primary hover:underline"
                    >
                      Click to upload image
                    </label>
                    <input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>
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
                This action cannot be undone. This will permanently delete the
                service "{itemToDelete?.title}".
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

export default ServicePage;
