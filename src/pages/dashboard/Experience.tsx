import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import {
  getAllExperiences,
  createNewExperience,
  updateExperience,
  deleteExperience,
} from "../../api/experience.service";

import type { IExperience, CreateExperiencePayload, UpdateExperiencePayload, JobType } from "../../types/experienceTypes";
import { toast } from "react-toastify";

type FormValues = {
  jobtitle: string;
  companyname: string;
  startdate: string;
  enddate: string;
  location: string;
  jobtype: JobType;
  responsibilities: string;
  achievements?: string;
};

export default function Experience() {
  const [experiences, setExperiences] = useState<IExperience[]>([]);
  const [editId, setEditId] = useState<string | null>(null);

  const { control, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    defaultValues: {
      jobtitle: "",
      companyname: "",
      startdate: "",
      enddate: "",
      location: "",
      jobtype: "Remote",
      responsibilities: "",
      achievements: "",
    },
  });

  const fetchExperiences = async () => {
    const res = await getAllExperiences();
    setExperiences(res.data);
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const onSubmit = async (data: FormValues) => {
    try {
      if (editId) {
        const payload: UpdateExperiencePayload = data;
        await updateExperience(editId, payload);
        toast.success("Experience updated successfully ");
      } else {
        const payload: CreateExperiencePayload = data;
        await createNewExperience(payload);
        toast.success("Experience added successfully ");
      }

      reset();
      setEditId(null);
      fetchExperiences();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong ");
    }
  };

  const handleEdit = (exp: IExperience) => {
    setEditId(exp._id || null);
    setValue("jobtitle", exp.jobtitle);
    setValue("companyname", exp.companyname);
    setValue("startdate", exp.startdate);
    setValue("enddate", exp.enddate);
    setValue("location", exp.location);
    setValue("jobtype", exp.jobtype);
    setValue("responsibilities", exp.responsibilities);
    setValue("achievements", exp.achievements || "");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    await deleteExperience(id);
    toast.success("Experience deleted successfully ");
    fetchExperiences();
  };

  return (
    <PageWrapper title="Manage Experiences">
      <form onSubmit={handleSubmit(onSubmit)} className="mb-10 space-y-4">
        <Controller
          name="jobtitle"
          control={control}
          rules={{ required: "Job title is required" }}
          render={({ field }) => <InputBox {...field} label="Job Title" error={errors.jobtitle?.message} />}
        />

        <Controller
          name="companyname"
          control={control}
          rules={{ required: "Company name is required" }}
          render={({ field }) => <InputBox {...field} label="Company Name" error={errors.companyname?.message} />}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Controller
            name="startdate"
            control={control}
            rules={{ required: "Start date is required" }}
            render={({ field }) => <InputBox {...field} type="date" label="Start Date" error={errors.startdate?.message} />}
          />

          <Controller
            name="enddate"
            control={control}
            rules={{ required: "End date is required" }}
            render={({ field }) => <InputBox {...field} type="date" label="End Date" error={errors.enddate?.message} />}
          />
        </div>

        <Controller
          name="location"
          control={control}
          rules={{ required: "Location is required" }}
          render={({ field }) => <InputBox {...field} label="Location" error={errors.location?.message} />}
        />

        <Controller
          name="jobtype"
          control={control}
          rules={{ required: "Job type is required" }}
          render={({ field }) => (
            <select {...field} className="w-full rounded-lg border px-3 py-2">
              <option value="Remote">Remote</option>
              <option value="WFH">WFH</option>
              <option value="Client Location">Client Location</option>
              <option value="WFO">WFO</option>
            </select>
          )}
        />

        <Controller
          name="responsibilities"
          control={control}
          rules={{ required: "Responsibilities are required" }}
          render={({ field }) => <InputBox {...field} label="Responsibilities" error={errors.responsibilities?.message} />}
        />

        <Controller
          name="achievements"
          control={control}
          render={({ field }) => <InputBox {...field} label="Achievements" />}
        />

        <Button
          label={editId ? "Update Experience" : "Add Experience"}
          variant="submit"
          size="lg"
          loading={isSubmitting}
        />
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {experiences.map((exp) => (
          <div key={exp._id} className="border rounded p-4 flex flex-col gap-2">
            <h3 className="font-semibold">{exp.jobtitle}</h3>
            <p>{exp.companyname}</p>
            <p>{exp.startdate} - {exp.enddate}</p>
            <p>Location: {exp.location}</p>
            <p>Job Type: {exp.jobtype}</p>
            <p>Responsibilities: {exp.responsibilities}</p>
            {exp.achievements && <p>Achievements: {exp.achievements}</p>}

            <div className="flex gap-2 mt-3">
              <Button label="Edit" size="sm" variant="secondary" onClick={() => handleEdit(exp)} />
              <Button label="Delete" size="sm" variant="danger" onClick={() => handleDelete(exp._id!)} />
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
