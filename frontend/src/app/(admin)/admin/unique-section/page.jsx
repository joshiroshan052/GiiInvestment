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
import { Plus, Loader2, Upload, X, Check } from "lucide-react";
import DataTable from "@/components/admin/Common/DataTable";
import {
  getUniqueSection,
  createUniqueSection,
  updateUniqueSection,
  deleteUniqueSection,
} from "@/components/api/api";

const UniqueSectionPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editing, setEditing] = useState(null);
  const [image1Preview, setImage1Preview] = useState(null);
  const [image2Preview, setImage2Preview] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    sub_title: "",
    description: "",
    // Don't include images in initial state
  });

  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getUniqueSection();
      setData(result || []);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load unique sections");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return toast.warning("Please enter a title");
    }

    if (!formData.sub_title.trim()) {
      return toast.warning("Please enter a sub title");
    }

    try {
      setLoading(true);
      const submitData = new FormData();
      submitData.append("title", formData.title);
      submitData.append("sub_title", formData.sub_title);
      submitData.append("description", formData.description);

      if (formData.image_1 instanceof File) {
        submitData.append("image_1", formData.image_1);
      }

      if (formData.image_2 instanceof File) {
        submitData.append("image_2", formData.image_2);
      }

      if (editing) {
        await updateUniqueSection(editing.id, submitData);
        toast.success("Unique section updated successfully");
      } else {
        await createUniqueSection(submitData);
        toast.success("Unique section created successfully");
      }

      fetchData();
      handleCloseModal();
    } catch (error) {
      console.error("Error saving item:", error);
      toast.error("An error occurred while saving");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditing(item);
    setFormData({
      title: item.title || "",
      sub_title: item.sub_title || "",
      description: item.description || "",
    });
    setImage1Preview(item.image_1);
    setImage2Preview(item.image_2);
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
      await deleteUniqueSection(itemToDelete.id);
      toast.success("Unique section deleted successfully");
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
    setImage1Preview(null);
    setImage2Preview(null);
    setFormData({
      title: "",
      sub_title: "",
      description: "",
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImage1Change = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image_1: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage1Preview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImage2Change = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image_2: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage2Preview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage1 = () => {
    setFormData((prev) => {
      const newData = { ...prev };
      delete newData.image_1;
      return newData;
    });
    setImage1Preview(null);
  };

  const removeImage2 = () => {
    setFormData((prev) => {
      const newData = { ...prev };
      delete newData.image_2;
      return newData;
    });
    setImage2Preview(null);
  };

  const columns = [
    {
      key: "title",
      label: "Title",
      render: (row) => (
        <div className="max-w-[200px] truncate" title={row.title}>
          {row.title}
        </div>
      ),
    },
    {
      key: "sub_title",
      label: "Sub Title",
      render: (row) => (
        <div className="max-w-[200px] truncate" title={row.sub_title}>
          {row.sub_title}
        </div>
      ),
    },
    {
      key: "description",
      label: "Description",
      render: (row) => (
        <div className="max-w-[300px] truncate" title={row.description}>
          {row.description}
        </div>
      ),
    },
    {
      key: "image_1",
      label: "Image 1",
      render: (row) => (
        <div className="min-w-[80px]">
          {row.image_1 ? (
            <img
              src={row.image_1}
              alt="Image 1"
              className="h-12 w-auto max-w-[120px] object-cover rounded border border-gray-200"
            />
          ) : (
            <span className="text-gray-400 text-sm">No image</span>
          )}
        </div>
      ),
    },
    {
      key: "image_2",
      label: "Image 2",
      render: (row) => (
        <div className="min-w-[80px]">
          {row.image_2 ? (
            <img
              src={row.image_2}
              alt="Image 2"
              className="h-12 w-auto max-w-[120px] object-cover rounded border border-gray-200"
            />
          ) : (
            <span className="text-gray-400 text-sm">No image</span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Unique Sections</h1>
          <p className="text-muted-foreground">
            Manage your website unique sections
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Unique Section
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
              {editing ? "Edit Unique Section" : "Create Unique Section"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Update the unique section details below."
                : "Fill in the details to create a new unique section."}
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
                  placeholder="Enter unique section title"
                  required
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="sub_title">Sub Title *</Label>
                <Input
                  id="sub_title"
                  value={formData.sub_title}
                  onChange={(e) =>
                    handleInputChange("sub_title", e.target.value)
                  }
                  placeholder="Enter unique section sub title"
                  required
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
                  placeholder="Enter unique section description"
                  rows={3}
                />
              </div>
            </div>

            {/* Image 1 Upload */}
            <div className="space-y-2">
              <Label>Image 1</Label>
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage1Change}
                  className="hidden"
                  id="image1-upload"
                />
                <Label
                  htmlFor="image1-upload"
                  className="flex items-center gap-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <Upload className="h-4 w-4" />
                  Choose Image 1
                </Label>
                {image1Preview && (
                  <div className="relative">
                    <img
                      src={image1Preview}
                      alt="Preview 1"
                      className="h-16 w-16 object-cover rounded border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={removeImage1}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Image 2 Upload */}
            <div className="space-y-2">
              <Label>Image 2</Label>
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage2Change}
                  className="hidden"
                  id="image2-upload"
                />
                <Label
                  htmlFor="image2-upload"
                  className="flex items-center gap-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <Upload className="h-4 w-4" />
                  Choose Image 2
                </Label>
                {image2Preview && (
                  <div className="relative">
                    <img
                      src={image2Preview}
                      alt="Preview 2"
                      className="h-16 w-16 object-cover rounded border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={removeImage2}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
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
              unique section.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UniqueSectionPage;
