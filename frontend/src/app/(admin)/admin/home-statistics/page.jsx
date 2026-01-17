"use client";

import { useToast } from "@/components/admin/Common/Toast";
import React, { useEffect, useState, useRef } from "react";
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
import {
  Plus,
  Loader2,
  Upload,
  X,
  Check,
  Plus as AddIcon,
  Minus,
} from "lucide-react";
import DataTable from "@/components/admin/Common/DataTable";
import {
  getHomeStatistics,
  createHomeStatistics,
  updateHomeStatistics,
  deleteHomeStatistics,
} from "@/components/api/api";

const HomeStatisticsPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editing, setEditing] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    title: "",
    stats: [
      { icon: "Users", value: 0, suffix: "", label: "" },
      { icon: "Calendar", value: 0, suffix: "", label: "" },
      { icon: "Layers", value: 0, suffix: "", label: "" },
      { icon: "Building2", value: 0, suffix: "", label: "" },
    ],
    features: ["", "", ""],
  });

  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getHomeStatistics();
      setData(result || []);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load home statistics");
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
      submitData.append("stats", JSON.stringify(formData.stats));
      submitData.append(
        "features",
        JSON.stringify(formData.features.filter((f) => f.trim())),
      );

      if (formData.background_image instanceof File) {
        submitData.append("background_image", formData.background_image);
      }

      if (editing) {
        await updateHomeStatistics(editing.id, submitData);
        toast.success("Home statistics updated successfully");
      } else {
        await createHomeStatistics(submitData);
        toast.success("Home statistics created successfully");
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
      stats: item.stats || [
        { icon: "Users", value: 0, suffix: "", label: "" },
        { icon: "Calendar", value: 0, suffix: "", label: "" },
        { icon: "Layers", value: 0, suffix: "", label: "" },
        { icon: "Building2", value: 0, suffix: "", label: "" },
      ],
      features: item.features || ["", "", ""],
    });
    setImagePreview(item.background_image);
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
      await deleteHomeStatistics(itemToDelete.id);
      toast.success("Home statistics deleted successfully");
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
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFormData({
      title: "",
      stats: [
        { icon: "Users", value: 0, suffix: "", label: "" },
        { icon: "Calendar", value: 0, suffix: "", label: "" },
        { icon: "Layers", value: 0, suffix: "", label: "" },
        { icon: "Building2", value: 0, suffix: "", label: "" },
      ],
      features: ["", "", ""],
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, background_image: file }));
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
      delete newData.background_image;
      return newData;
    });
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleStatChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      stats: prev.stats.map((stat, i) =>
        i === index ? { ...stat, [field]: value } : stat,
      ),
    }));
  };

  const handleFeatureChange = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.map((feature, i) =>
        i === index ? value : feature,
      ),
    }));
  };

  const addFeature = () => {
    setFormData((prev) => ({
      ...prev,
      features: [...prev.features, ""],
    }));
  };

  const removeFeature = (index) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  const columns = [
    {
      key: "title",
      label: "Title",
      render: (row) => (
        <div className="max-w-[300px] truncate" title={row.title}>
          {row.title}
        </div>
      ),
    },
    {
      key: "stats",
      label: "Statistics Count",
      render: (row) => (
        <span className="text-sm text-gray-600">
          {row.stats?.length || 0} stats
        </span>
      ),
    },
    {
      key: "features",
      label: "Features Count",
      render: (row) => (
        <span className="text-sm text-gray-600">
          {row.features?.length || 0} features
        </span>
      ),
    },
    {
      key: "background_image",
      label: "Background Image",
      render: (row) => (
        <div className="min-w-[80px]">
          {row.background_image ? (
            <img
              src={row.background_image}
              alt="Background"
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
          <h1 className="text-3xl font-bold tracking-tight">Home Statistics</h1>
          <p className="text-muted-foreground">
            Manage your website home statistics section
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Home Statistics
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
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Home Statistics" : "Create Home Statistics"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Update the home statistics details below."
                : "Fill in the details to create a new home statistics section."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                placeholder="Enter statistics section title"
                required
              />
            </div>

            {/* Background Image */}
            <div className="space-y-2">
              <Label>Background Image</Label>
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="background-image-upload"
                  ref={fileInputRef}
                />
                <Label
                  htmlFor="background-image-upload"
                  className="flex items-center gap-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <Upload className="h-4 w-4" />
                  Choose Background Image
                </Label>
                {imagePreview && (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="h-16 w-16 object-cover rounded border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Statistics */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">Statistics</Label>
              {formData.stats.map((stat, index) => (
                <div
                  key={index}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 border rounded-lg"
                >
                  <div>
                    <Label className="text-sm">Icon</Label>
                    <Input
                      value={stat.icon}
                      onChange={(e) =>
                        handleStatChange(index, "icon", e.target.value)
                      }
                      placeholder="Icon name"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Value</Label>
                    <Input
                      type="number"
                      value={stat.value}
                      onChange={(e) =>
                        handleStatChange(
                          index,
                          "value",
                          parseInt(e.target.value) || 0,
                        )
                      }
                      placeholder="Number"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Suffix</Label>
                    <Input
                      value={stat.suffix}
                      onChange={(e) =>
                        handleStatChange(index, "suffix", e.target.value)
                      }
                      placeholder="+"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Label</Label>
                    <Input
                      value={stat.label}
                      onChange={(e) =>
                        handleStatChange(index, "label", e.target.value)
                      }
                      placeholder="Label"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Features</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addFeature}
                >
                  <AddIcon className="h-4 w-4 mr-1" />
                  Add Feature
                </Button>
              </div>
              {formData.features.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    placeholder="Enter feature text"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeFeature(index)}
                    disabled={formData.features.length <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                </div>
              ))}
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
              home statistics section.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700"
            >
              <X className="mr-2 h-4 w-4" />
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default HomeStatisticsPage;
