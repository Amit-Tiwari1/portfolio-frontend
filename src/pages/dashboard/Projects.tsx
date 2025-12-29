import { useEffect, useState } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import {
  getAllProjects,
  createNewProject,
  updateProject,
  deleteProject,
} from "../../api/projectService";

import type {
  IProject,
  ITechnology,
  CreateProjectPayload,
  UpdateProjectPayload,
} from "../../types/projectTypes";
import { toast } from "react-toastify";

type FormValues = {
  projectname: string;
  description: string;
  gitHuborliveurl: string;
  technologiesused: ITechnology[];
  projectthumbnail: File | null;
};

export default function Projects() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [editId, setEditId] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      projectname: "",
      description: "",
      gitHuborliveurl: "",
      technologiesused: [{ techname: "", usedfor: "" }],
      projectthumbnail: null,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "technologiesused",
  });

  const fetchProjects = async () => {
    const res = await getAllProjects();
    setProjects(res.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

const onSubmit = async (data: FormValues) => {
  try {
    if (editId) {
      const payload: UpdateProjectPayload = {
        projectname: data.projectname,
        description: data.description,
        gitHuborliveurl: data.gitHuborliveurl,
        technologiesused: data.technologiesused,
        projectthumbnail: data.projectthumbnail || undefined,
      };

      await updateProject(editId, payload);
      toast.success("Project updated successfully");
    } else {
      const payload: CreateProjectPayload = {
        projectname: data.projectname,
        description: data.description,
        gitHuborliveurl: data.gitHuborliveurl,
        technologiesused: data.technologiesused,
        projectthumbnail: data.projectthumbnail,
      };

      await createNewProject(payload);
      toast.success("Project created successfully 🎉");
    }

    reset();
    setEditId(null);
    fetchProjects();
  } catch (error) {
    toast.error("Something went wrong ");
    console.error(error);
  }
};


  const handleEdit = (project: IProject) => {
    setEditId(project._id);

    setValue("projectname", project.projectname);
    setValue("description", project.description);
    setValue("gitHuborliveurl", project.gitHuborliveurl);
    setValue("technologiesused", project.technologiesused || []);
    setValue("projectthumbnail", null);
  };

const handleDelete = async (id: string) => {
  if (!confirm("Are you sure?")) return;

  try {
    await deleteProject(id);
    toast.success("Project deleted successfully 🗑️");
    fetchProjects();
  } catch (error) {
    toast.error("Failed to delete project ");
  }
};


  return (
    <PageWrapper title="Project Page">
      <form onSubmit={handleSubmit(onSubmit)} className="mb-10 space-y-4">
        <Controller
          name="projectname"
          control={control}
          rules={{ required: "Project name is required" }}
          render={({ field }) => (
            <InputBox {...field} label="Project Name" error={errors.projectname?.message} />
          )}
        />

        <Controller
          name="description"
          control={control}
          rules={{ required: "Description is required" }}
          render={({ field }) => (
            <InputBox {...field} label="Description" error={errors.description?.message} />
          )}
        />

        <Controller
          name="gitHuborliveurl"
          control={control}
          rules={{ required: "URL is required" }}
          render={({ field }) => (
            <InputBox {...field} label="GitHub / Live URL" error={errors.gitHuborliveurl?.message} />
          )}
        />

        <div className="border rounded p-3 space-y-3">
          <h3 className="font-semibold">Technologies Used</h3>

          {fields.map((field, index) => (
            <div key={field.id} className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <Controller
                name={`technologiesused.${index}.techname`}
                control={control}
                render={({ field }) => (
                  <InputBox {...field} label="Tech Name" />
                )}
              />

              <Controller
                name={`technologiesused.${index}.usedfor`}
                control={control}
                render={({ field }) => (
                  <InputBox {...field} label="Used For" />
                )}
              />

              <Button
                label="Remove"
                size="md"
                variant="danger"
                onClick={() => remove(index)}
              />
            </div>
          ))}

          <Button
            label="Add Technology"
            size="sm"
            variant="secondary"
            onClick={() => append({ techname: "", usedfor: "" })}
          />
        </div>

        <Controller
          name="projectthumbnail"
          control={control}
          rules={!editId ? { required: "Thumbnail is required" } : {}}
          render={({ field }) => (
            <InputBox
              type="file"
              label="Project Thumbnail"
              error={errors.projectthumbnail?.message}
              onChange={field.onChange}
            />
          )}
        />

        <Button
          label={editId ? "Update Project" : "Create Project"}
          variant="submit"
          size="lg"
          loading={isSubmitting}
        />
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div key={project._id} className="border rounded p-4 space-y-2">
            {project.projectthumbnail && (
              <img
                src={project.projectthumbnail}
                alt={project.projectname}
                className="h-40 w-full object-cover rounded"
              />
            )}

            <h3 className="font-semibold">{project.projectname}</h3>
            <p>{project.description}</p>

            <a
              href={project.gitHuborliveurl}
              target="_blank"
              className="text-blue-600 underline text-sm"
            >
              View Project
            </a>

            <ul className="text-sm">
              {project.technologiesused?.map((tech, i) => (
                <li key={i}>
                  • {tech.techname} — {tech.usedfor}
                </li>
              ))}
            </ul>

            <div className="flex gap-2 mt-3">
              <Button
                label="Edit"
                size="sm"
                variant="secondary"
                onClick={() => handleEdit(project)}
              />
              <Button
                label="Delete"
                size="sm"
                variant="danger"
                onClick={() => handleDelete(project._id)}
              />
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
