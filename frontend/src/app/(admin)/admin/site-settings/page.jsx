"use client";

import DataTable from "@/components/admin/Common/DataTable";
import Modal from "@/components/admin/Common/Modal";
import RichTextEditor from "@/components/admin/Common/RichTextEditor";
import { useToast } from "@/components/admin/Common/Toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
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
import {
  createSiteSettings,
  deleteSiteSettings,
  getSiteSettings,
  updateSiteSettings,
} from "@/components/api/api";
import { AlignLeft, Code, Image, Link, Plus, Type } from "lucide-react";
import { useEffect, useState } from "react";

export default function SiteSettingPage() {
  const [data, setData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    key: "",
    title: "",
    type: "",
    text: "",
    description: "",
    url: "",
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);

  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const result = await getSiteSettings();
      console.log("API RESULT:", result);

      setData(result);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load settings");
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.key || !formData.type || !formData.title) {
      return toast.warning("Please fill in all required fields");
    }

    const saveTask = async () => {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("key", formData.key);
      submitData.append("title", formData.title);
      submitData.append("type", formData.type);

      if (formData.type === "text") {
        submitData.append("text", formData.text);
      } else if (formData.type === "description") {
        submitData.append("description", formData.description);
      } else if (formData.type === "url") {
        submitData.append("url", formData.url);
      } else if (formData.type === "image" && formData.image instanceof File) {
        submitData.append("image", formData.image);
      }

      if (editing) {
        return await updateSiteSettings(editing.id, submitData);
      } else {
        return await createSiteSettings(submitData);
      }
    };

    toast.promise(saveTask(), {
      loading: editing ? "Updating setting..." : "Creating setting...",
      success: () => {
        setModalOpen(false);
        fetchData();
        resetForm();
        return editing ? "Setting updated successfully" : "New setting created";
      },
      error: "Error saving site setting",
    });
  };

  const handleDeleteClick = (id) => {
    setItemToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return;

    toast.promise(deleteSiteSettings(itemToDelete), {
      loading: "Deleting setting...",
      success: () => {
        fetchData();
        setDeleteDialogOpen(false);
        setItemToDelete(null);
        return "Setting deleted successfully";
      },
      error: "Failed to delete setting",
    });
  };

  const resetForm = () => {
    setEditing(null);
    setFormData({
      name: "",
      key: "",
      title: "",
      type: "",
      text: "",
      description: "",
      url: "",
      image: null,
    });
    setImagePreview(null);
  };

  const handleEdit = (item) => {
    setEditing(item);
    setFormData({
      name: item.name,
      key: item.key,
      title: item.title,
      type: item.type,
      text: item.text || "",
      description: item.description || "",
      url: item.url || "",
      image: item.image || null,
    });
    if (item.image) setImagePreview(item.image);
    setModalOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setFormData({ ...formData, image: null });
      setImagePreview(null);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "text":
        return <Type className="w-4 h-4" />;
      case "description":
        return <AlignLeft className="w-4 h-4" />;
      case "url":
        return <Link className="w-4 h-4" />;
      case "image":
        return <Image className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "text":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "description":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "url":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "image":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const columns = [
    {
      key: "name",
      label: "Name",
      render: (row) => (
        <div className="min-w-[120px] max-w-[200px]">
          <span className="font-medium text-gray-900 line-clamp-2">
            {row.name}
          </span>
        </div>
      ),
    },
    {
      key: "key",
      label: "Key",
      render: (row) => (
        <div className="min-w-[100px] max-w-[150px]">
          <code className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded border border-gray-200">
            {row.key}
          </code>
        </div>
      ),
    },
    {
      key: "type",
      label: "Type",
      render: (row) => (
        <div className="min-w-[80px]">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${getTypeColor(
              row.type
            )}`}
          >
            {getTypeIcon(row.type)}
            <span>{row.type}</span>
          </span>
        </div>
      ),
    },
    {
      key: "content",
      label: "Content Preview",
      render: (row) => {
        let content = "";
        if (row.type === "text" && row.text) content = row.text;
        else if (row.type === "description" && row.description)
          content = row.description.replace(/<[^>]*>/g, "");
        else if (row.type === "url" && row.url) content = row.url;
        else if (row.type === "image" && row.image) {
          return (
            <div className="min-w-[80px]">
              <img
                src={row.image}
                alt={row.title}
                className="h-12 w-auto max-w-[120px] object-cover rounded border border-gray-200"
              />
            </div>
          );
        }

        return (
          <div className="min-w-[150px] max-w-[300px]">
            {content ? (
              <span className="text-sm text-gray-600 line-clamp-2">
                {content}
              </span>
            ) : (
              <span className="text-gray-400 text-sm italic">No content</span>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Site Settings
            </h1>
            <p className="text-gray-600 mt-1">
              Manage your website configuration and content
            </p>
          </div>
          <Button
            onClick={() => {
              resetForm();
              setModalOpen(true);
            }}
            size="default"
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Setting
          </Button>
        </div>

        {/* DataTable */}
        <DataTable
          columns={columns}
          data={data}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />

        {/* Modal */}
        <Modal
          isOpen={modalOpen}
          onClose={() => {
            setModalOpen(false);
            resetForm();
          }}
          title={editing ? "Edit Site Setting" : "Add New Site Setting"}
          description="Configure your site settings with the form below"
          size="xl"
        >
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter setting name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="key">
                  Key <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="key"
                  value={formData.key}
                  onChange={(e) =>
                    setFormData({ ...formData, key: e.target.value })
                  }
                  disabled={!!editing}
                  placeholder="setting_key"
                  className="font-mono"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Enter title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">
                  Type <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select content type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="description">Description</SelectItem>
                    <SelectItem value="url">URL / Embed</SelectItem>
                    <SelectItem value="image">Image</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Content Fields */}
            {formData.type === "text" && (
              <div className="space-y-2">
                <Label htmlFor="text">Text Content</Label>
                <Input
                  id="text"
                  value={formData.text}
                  onChange={(e) =>
                    setFormData({ ...formData, text: e.target.value })
                  }
                  placeholder="Enter text content"
                />
              </div>
            )}

            {formData.type === "description" && (
              <div className="space-y-2">
                <Label>Description</Label>
                <div className="border rounded-lg overflow-hidden">
                  <RichTextEditor
                    value={formData.description}
                    onChange={(value) =>
                      setFormData({ ...formData, description: value })
                    }
                  />
                </div>
              </div>
            )}

            {formData.type === "url" && (
              <div className="space-y-2">
                <Label htmlFor="url">URL or Embed Code</Label>
                <Textarea
                  id="url"
                  value={formData.url}
                  onChange={(e) =>
                    setFormData({ ...formData, url: e.target.value })
                  }
                  rows={6}
                  className="font-mono text-sm"
                  placeholder="https://example.com or <iframe>..."
                />
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Code className="w-3 h-3" />
                  Supports URLs or HTML embed codes
                </p>
              </div>
            )}

            {formData.type === "image" && (
              <div className="space-y-2">
                <Label htmlFor="image">Image Upload</Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {imagePreview && (
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-w-full max-h-64 object-contain rounded mx-auto"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setModalOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {editing ? "Save Changes" : "Create Setting"}
              </Button>
            </div>
          </div>
        </Modal>

        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                site setting.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setItemToDelete(null)}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
