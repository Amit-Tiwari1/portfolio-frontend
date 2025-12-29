import { useEffect, useState } from "react";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { getAllHashTags, getAllBlogType } from "../../api/master.service";

import {
  getAllProfileSummaries,
  createProfileSummary,
  updateProfileSummaryById,
  deleteProfileSummaryById,
} from "../../api/profileSummary.service";

// Types
import type {
  IProfileSummary,
  CreateProfileSummaryPayload,
} from "../../types/profileSummaryTypes";
import type { IHashtag, IBlogType } from "../../types/blogTypes";

export default function Settings() {
  const [profileSummaries, setProfileSummaries] = useState<IProfileSummary[]>(
    []
  );
  const [hashtags, setHashtags] = useState<IHashtag[]>([]);
  const [blogTypes, setBlogTypes] = useState<IBlogType[]>([]);

  const [editingSummaryId, setEditingSummaryId] = useState<string | null>(null);
  const [editingHashtagId, setEditingHashtagId] = useState<string | null>(null);
  const [editingBlogTypeId, setEditingBlogTypeId] = useState<string | null>(
    null
  );

  const { control, handleSubmit, reset, setValue } =
    useForm<CreateProfileSummaryPayload>({
      defaultValues: { role: "", summary: "" },
    });

  // ---------------- FETCH ----------------
  const fetchAllData = async () => {
    try {
      const profileData = await getAllProfileSummaries();
      const hashTagData = await getAllHashTags();
      const blogTypeData = await getAllBlogType();

      setProfileSummaries(profileData);
      setHashtags(hashTagData.data || []);
      setBlogTypes(blogTypeData.data || []);
    } catch (err) {
      toast.error("Failed to fetch master data");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // ---------------- PROFILE SUMMARY ----------------
  const handleProfileSummarySubmit = async (
    data: CreateProfileSummaryPayload
  ) => {
    try {
      if (editingSummaryId) {
        await updateProfileSummaryById(editingSummaryId, {
          summary: data.summary,
        });
        toast.success("Profile summary updated");
      } else {
        await createProfileSummary(data);
        toast.success("Profile summary created");
      }
      reset();
      setEditingSummaryId(null);
      fetchAllData();
    } catch {
      toast.error("Failed to save profile summary");
    }
  };

  const handleEditSummary = (summary: IProfileSummary) => {
    setEditingSummaryId(summary._id!);
    setValue("role", summary.role);
    setValue("summary", summary.summary);
  };

  const handleDeleteSummary = async (id: string) => {
    if (!confirm("Delete this profile summary?")) return;
    await deleteProfileSummaryById(id);
    toast.success("Profile summary deleted");
    fetchAllData();
  };

  // ---------------- HASHTAG ----------------
  const [hashtagForm, setHashtagForm] = useState<{
    name: string;
    description: string;
  }>({ name: "", description: "" });

  const handleHashtagSubmit = async () => {
    try {
      // Determine if editing or adding
      if (editingHashtagId) {
        await fetch(`/master/hashtags/${editingHashtagId}`, {
          method: "PUT",
          body: JSON.stringify(hashtagForm),
          headers: { "Content-Type": "application/json" },
        });
        toast.success("Hashtag updated");
      } else {
        await fetch(`/master/hashtags`, {
          method: "POST",
          body: JSON.stringify(hashtagForm),
          headers: { "Content-Type": "application/json" },
        });
        toast.success("Hashtag created");
      }
      setHashtagForm({ name: "", description: "" });
      setEditingHashtagId(null);
      fetchAllData();
    } catch (err) {
      toast.error("Failed to save hashtag");
      console.error(err);
    }
  };

  const handleEditHashtag = (tag: IHashtag) => {
    setEditingHashtagId(tag._id!);
    setHashtagForm({ name: tag.name, description: tag.description });
  };

  const handleDeleteHashtag = async (id: string) => {
    if (!confirm("Delete this hashtag?")) return;
    await fetch(`/master/hashtags/${id}`, { method: "DELETE" });
    toast.success("Hashtag deleted");
    fetchAllData();
  };

  // ---------------- BLOG TYPE ----------------
  const [blogTypeForm, setBlogTypeForm] = useState<{ name: string }>({
    name: "",
  });

  const handleBlogTypeSubmit = async () => {
    try {
      if (editingBlogTypeId) {
        await fetch(`/master/blogTypes/${editingBlogTypeId}`, {
          method: "PUT",
          body: JSON.stringify(blogTypeForm),
          headers: { "Content-Type": "application/json" },
        });
        toast.success("Blog type updated");
      } else {
        await fetch(`/master/blogTypes`, {
          method: "POST",
          body: JSON.stringify(blogTypeForm),
          headers: { "Content-Type": "application/json" },
        });
        toast.success("Blog type created");
      }
      setBlogTypeForm({ name: "" });
      setEditingBlogTypeId(null);
      fetchAllData();
    } catch (err) {
      toast.error("Failed to save blog type");
      console.error(err);
    }
  };

  const handleEditBlogType = (type: IBlogType) => {
    setEditingBlogTypeId(type._id!);
    setBlogTypeForm({ name: type.name });
  };

  const handleDeleteBlogType = async (id: string) => {
    if (!confirm("Delete this blog type?")) return;
    await fetch(`/master/blogTypes/${id}`, { method: "DELETE" });
    toast.success("Blog type deleted");
    fetchAllData();
  };

  // ---------------- UI ----------------
  return (
    <PageWrapper title="Settings">
      {/* PROFILE SUMMARY */}
      <section className="mb-8 p-4 border rounded">
        <h2 className="text-lg font-bold mb-2">Profile Summary</h2>
        <form
          onSubmit={handleSubmit(handleProfileSummarySubmit)}
          className="space-y-2"
        >
          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <InputBox {...field} label="Role" disabled={!!editingSummaryId} />
            )}
          />
          <Controller
            name="summary"
            control={control}
            render={({ field }) => <InputBox {...field} label="Summary" />}
          />
          <Button
            label={editingSummaryId ? "Update Summary" : "Add Summary"}
            variant="submit"
          />
        </form>

        <div className="mt-4 space-y-2">
          {profileSummaries.map((ps) => (
            <div
              key={ps._id}
              className="flex justify-between border p-2 rounded"
            >
              <div>
                <p>
                  <b>Role:</b> {ps.role}
                </p>
                <p>
                  <b>Summary:</b> {ps.summary}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="warning"
                  label="Edit"
                  onClick={() => handleEditSummary(ps)}
                />
                <Button
                  size="sm"
                  variant="danger"
                  label="Delete"
                  onClick={() => handleDeleteSummary(ps._id!)}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HASHTAGS */}
      <section className="mb-8 p-4 border rounded">
        <h2 className="text-lg font-bold mb-2">Hashtags</h2>
        <div className="flex gap-2 mb-2">
          <InputBox
            label="Name"
            value={hashtagForm.name}
            onChange={(val) =>
              setHashtagForm({ ...hashtagForm, name: val as string })
            }
          />

          <InputBox
            label="Description"
            value={hashtagForm.description}
            onChange={(val) =>
              setHashtagForm({ ...hashtagForm, description: val as string })
            }
          />
          <Button
            label={editingHashtagId ? "Update" : "Add"}
            onClick={handleHashtagSubmit}
          />
        </div>
        <div className="space-y-2">
          {hashtags.map((tag) => (
            <div
              key={tag._id}
              className="flex justify-between border p-2 rounded"
            >
              <div>
                <p>
                  <b>Name:</b> {tag.name}
                </p>
                <p>
                  <b>Description:</b> {tag.description}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="warning"
                  label="Edit"
                  onClick={() => handleEditHashtag(tag)}
                />
                <Button
                  size="sm"
                  variant="danger"
                  label="Delete"
                  onClick={() => handleDeleteHashtag(tag._id!)}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG TYPES */}
      <section className="mb-8 p-4 border rounded">
        <h2 className="text-lg font-bold mb-2">Blog Types</h2>
        <div className="flex gap-2 mb-2">
          <InputBox
            label="Name"
            value={blogTypeForm.name}
            onChange={(val) => setBlogTypeForm({ name: val as string })}
          />

          <Button
            label={editingBlogTypeId ? "Update" : "Add"}
            onClick={handleBlogTypeSubmit}
          />
        </div>
        <div className="space-y-2">
          {blogTypes.map((type) => (
            <div
              key={type._id}
              className="flex justify-between border p-2 rounded"
            >
              <p>{type.name}</p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="warning"
                  label="Edit"
                  onClick={() => handleEditBlogType(type)}
                />
                <Button
                  size="sm"
                  variant="danger"
                  label="Delete"
                  onClick={() => handleDeleteBlogType(type._id!)}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
