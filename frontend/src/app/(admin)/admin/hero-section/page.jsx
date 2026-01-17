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
  getHeroSection,
  createHeroSection,
  updateHeroSection,
  deleteHeroSection,
} from "@/components/api/api";

const HeroSectionPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editing, setEditing] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    button_text: "",
    rank: 1,
    status: true,
    // Don't include image in initial state
  });

  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getHeroSection();
      setData(result || []);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load hero sections");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return toast.warning("Please enter a title");
    }

    try {
      setLoading(true);
      const submitData = new FormData();
      submitData.append("title", formData.title);
      submitData.append("subtitle", formData.subtitle);
      submitData.append("description", formData.description);
      submitData.append("button_text", formData.button_text);
      submitData.append("rank", formData.rank);
      submitData.append("status", formData.status);

      if (formData.image instanceof File) {
        submitData.append("image", formData.image);
      }
      // Note: If no image is selected (for create) or no new image is chosen (for edit),
      // we don't send the image field at all, allowing the backend to preserve existing images

      if (editing) {
        await updateHeroSection(editing.id, submitData);
        toast.success("Hero section updated successfully");
      } else {
        await createHeroSection(submitData);
        toast.success("Hero section created successfully");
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
      title: item.title || "",
      subtitle: item.subtitle || "",
      description: item.description || "",
      button_text: item.button_text || "",
      rank: item.rank || 1,
      status: item.status ?? true,
      // Don't set image here - only set when user selects a new image
    });
    setImagePreview(item.image || null);
    setModalOpen(true);
  };

  const handleDelete = (itemOrId) => {
    // If itemOrId is a number/string, it's an ID, find the item
    // If it's an object, it's the full item
    const item =
      typeof itemOrId === "object"
        ? itemOrId
        : data.find((d) => d.id === itemOrId);
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;

    try {
      setLoading(true);
      await deleteHeroSection(itemToDelete.id);
      toast.success("Hero section deleted successfully");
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
      title: "",
      subtitle: "",
      description: "",
      button_text: "",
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
    setFormData((prev) => {
      const newData = { ...prev };
      delete newData.image; // Remove image field entirely
      return newData;
    });
    setImagePreview(null);
  };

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
      key: "subtitle",
      label: "Subtitle",
      render: (row) => (
        <span className="text-sm text-muted-foreground">{row.subtitle}</span>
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
      key: "button_text",
      label: "Button Text",
      render: (row) => <span className="text-sm">{row.button_text}</span>,
    },
    {
      key: "rank",
      label: "Rank",
      render: (row) => <span className="text-sm font-medium">{row.rank}</span>,
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            row.status
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {row.status ? "Active" : "Inactive"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hero Sections</h1>
          <p className="text-muted-foreground">
            Manage your website hero sections
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Hero Section
        </Button>
      </div>

      <DataTable
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      {/* Create/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Hero Section" : "Create Hero Section"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Update the hero section details below."
                : "Fill in the details to create a new hero section."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                  placeholder="Enter hero title"
                  required
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input
                  id="subtitle"
                  value={formData.subtitle}
                  onChange={(e) =>
                    handleInputChange("subtitle", e.target.value)
                  }
                  placeholder="Enter hero subtitle"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  placeholder="Enter hero description"
                  rows={3}
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="button_text">Button Text</Label>
                <Input
                  id="button_text"
                  value={formData.button_text}
                  onChange={(e) =>
                    handleInputChange("button_text", e.target.value)
                  }
                  placeholder="Enter button text"
                />
              </div>

              <div>
                <Label htmlFor="rank">Rank</Label>
                <Input
                  id="rank"
                  type="number"
                  value={formData.rank}
                  onChange={(e) =>
                    handleInputChange("rank", parseInt(e.target.value))
                  }
                  min="1"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="status"
                  checked={formData.status}
                  onCheckedChange={(checked) =>
                    handleInputChange("status", checked)
                  }
                />
                <Label htmlFor="status">Active</Label>
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Hero Image</Label>
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <Label
                  htmlFor="image-upload"
                  className="flex items-center gap-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <Upload className="h-4 w-4" />
                  Choose Image
                </Label>
                {imagePreview && (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-16 h-16 object-cover rounded"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}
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
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              hero section "{itemToDelete?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default HeroSectionPage;
