import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import Button from "../../components/ui/Button";


import {
  getAllEducations,
  createNewEducation,
  updateEducation,
  deleteEducation,
} from "../../api/education.service";

import type { IEducation, CreateEducationPayload, UpdateEducationPayload } from "../../types/educationTypes";
import { toast } from "react-toastify";

type FormValues = {
  degreename: string;
  institution: string;
  duration: string;
  percentageorCGPA?: string;
  relevantcoursework?: string;
};

export default function Education() {
  const [educations, setEducations] = useState<IEducation[]>([]);
  const [editId, setEditId] = useState<string | null>(null);

  const { control, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    defaultValues: {
      degreename: "",
      institution: "",
      duration: "",
      percentageorCGPA: "",
      relevantcoursework: "",
    },
  });

  const fetchEducations = async () => {
    const res = await getAllEducations();
    setEducations(res.data);
  };

  useEffect(() => {
    fetchEducations();
  }, []);

  const onSubmit = async (data: FormValues) => {
    try {
      if (editId) {
        const payload: UpdateEducationPayload = data;
        await updateEducation(editId, payload);
        toast.success("Education updated successfully ");
      } else {
        const payload: CreateEducationPayload = data;
        await createNewEducation(payload);
        toast.success("Education created successfully ");
      }

      reset();
      setEditId(null);
      fetchEducations();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong ");
    }
  };

  const handleEdit = (edu: IEducation) => {
    setEditId(edu._id || null);
    setValue("degreename", edu.degreename);
    setValue("institution", edu.institution);
    setValue("duration", edu.duration);
    setValue("percentageorCGPA", edu.percentageorCGPA || "");
    setValue("relevantcoursework", edu.relevantcoursework || "");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    await deleteEducation(id);
    toast.success("Education deleted successfully ✅");
    fetchEducations();
  };

  return (
    <PageWrapper title="Manage Educations">
      <form onSubmit={handleSubmit(onSubmit)} className="mb-10 space-y-4">
        <Controller
          name="degreename"
          control={control}
          rules={{ required: "Degree name is required" }}
          render={({ field }) => <InputBox {...field} label="Degree Name" error={errors.degreename?.message} />}
        />

        <Controller
          name="institution"
          control={control}
          rules={{ required: "Institution name is required" }}
          render={({ field }) => <InputBox {...field} label="Institution" error={errors.institution?.message} />}
        />

        <Controller
          name="duration"
          control={control}
          rules={{ required: "Duration is required" }}
          render={({ field }) => <InputBox {...field} label="Duration" placeholder="Ex: 2019-2023" error={errors.duration?.message} />}
        />

        <Controller
          name="percentageorCGPA"
          control={control}
          render={({ field }) => <InputBox {...field} label="Percentage / CGPA" />}
        />

        <Controller
          name="relevantcoursework"
          control={control}
          render={({ field }) => <InputBox {...field} label="Relevant Coursework" />}
        />

        <Button
          label={editId ? "Update Education" : "Add Education"}
          variant="submit"
          size="lg"
          loading={isSubmitting}
        />
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {educations.map((edu) => (
          <div key={edu._id} className="border rounded p-4 flex flex-col gap-2">
            <h3 className="font-semibold">{edu.degreename}</h3>
            <p>{edu.institution}</p>
            <p>{edu.duration}</p>
            {edu.percentageorCGPA && <p>Percentage/CGPA: {edu.percentageorCGPA}</p>}
            {edu.relevantcoursework && <p>Relevant Coursework: {edu.relevantcoursework}</p>}

            <div className="flex gap-2 mt-3">
              <Button label="Edit" size="sm" variant="secondary" onClick={() => handleEdit(edu)} />
              <Button label="Delete" size="sm" variant="danger" onClick={() => handleDelete(edu._id!)} />
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
