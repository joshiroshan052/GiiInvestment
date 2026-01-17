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
  HelpCircle,
  ArrowUp,
  ArrowDown,
  Check,
} from "lucide-react";
import DataTable from "@/components/admin/Common/DataTable";
import { createFAQ, deleteFAQ, getFAQ, updateFAQ } from "@/components/api/api";

const FaqPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    rank: 1,
    status: true,
  });

  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const result = await getFAQ();
      setData(result || []);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load FAQs");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.question.trim()) {
      return toast.warning("Please enter a question");
    }
    if (!formData.answer.trim()) {
      return toast.warning("Please enter an answer");
    }

    try {
      setLoading(true);

      const submitData = new FormData();
      submitData.append("question", formData.question);
      submitData.append("answer", formData.answer);
      submitData.append("rank", formData.rank);
      submitData.append("status", formData.status);

      if (editing) {
        await updateFAQ(editing.id, submitData);
        toast.success("FAQ updated successfully");
      } else {
        await createFAQ(submitData);
        toast.success("FAQ created successfully");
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
      question: item.question || "",
      answer: item.answer || "",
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

    try {
      setLoading(true);
      await deleteFAQ(itemToDelete.id);
      toast.success("FAQ deleted successfully");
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
      question: "",
      answer: "",
      rank: 1,
      status: true,
    });
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const columns = [
    {
      key: "question",
      label: "Question",
      render: (row) => (
        <div className="flex items-start gap-2">
          <HelpCircle className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
          <span className="font-semibold">{row.question}</span>
        </div>
      ),
    },
    {
      key: "answer",
      label: "Answer",
      render: (row) => (
        <span className="text-sm text-muted-foreground line-clamp-2">
          {row.answer}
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

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm border p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              FAQ Management
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage frequently asked questions
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add FAQ
          </Button>
        </div>

        {/* Data Table */}
        {loading && !data.length ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={data}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Add/Edit Modal */}
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit FAQ" : "Add FAQ"}</DialogTitle>
              <DialogDescription>
                {editing
                  ? "Update the FAQ details below"
                  : "Fill in the details to create a new FAQ"}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 p-4 rounded-lg">
              {/* Question */}
              <div className="space-y-2">
                <Label htmlFor="question">
                  Question <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="question"
                  value={formData.question}
                  onChange={(e) =>
                    handleInputChange("question", e.target.value)
                  }
                  placeholder="e.g., How do I reset my password?"
                />
              </div>

              {/* Answer */}
              <div className="space-y-2">
                <Label htmlFor="answer">
                  Answer <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="answer"
                  value={formData.answer}
                  onChange={(e) => handleInputChange("answer", e.target.value)}
                  placeholder="Enter the answer to this question..."
                  rows={5}
                />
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
                FAQ "{itemToDelete?.question}".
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

export default FaqPage;
