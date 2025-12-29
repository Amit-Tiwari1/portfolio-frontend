import { useEffect, useState } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import {
  getAllSkills,
  createNewSkill,
  updateSkill,
  deleteSkill,
} from "../../api/skill.service";
import type {
  ISkill,
  ISubSkill,
  CreateSkillPayload,
  UpdateSkillPayload,
} from "../../types/skillTypes";
import { toast } from "react-toastify";

type FormValues = {
  mainskillname: string;
  rating: number;
  workingtimeinyear?: string;
  subskills: ISubSkill[];
};

export default function Skills() {
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [editId, setEditId] = useState<string | null>(null);


  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      mainskillname: "",
      rating: 0,
      workingtimeinyear: "",
      subskills: [{ subskillname: "", percentage: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "subskills",
  });


  const fetchSkills = async () => {
    const res = await getAllSkills();
    setSkills(res.data);
  };

  useEffect(() => {
    fetchSkills();
  }, []);


  const onSubmit = async (data: FormValues) => {
    try {
      if (editId) {
      
        const updatePayload: UpdateSkillPayload = {
          mainskillname: data.mainskillname,
          rating: Number(data.rating),
          workingtimeinyear: data.workingtimeinyear,
          subskills: data.subskills.map((sub) => ({
            ...sub,
            percentage: String(sub.percentage),
          })),
        };

        await updateSkill(editId, updatePayload);
        toast.success("Skill updated successfully");
      } else {
      
        const createPayload: CreateSkillPayload = {
          mainskillname: data.mainskillname,
          rating: Number(data.rating),
          workingtimeinyear: data.workingtimeinyear,
          subskills: data.subskills.map((sub) => ({
            ...sub,
            percentage: String(sub.percentage),
          })),
        };

        await createNewSkill(createPayload);
        toast.success("Skill created successfully");
      }

      reset();
      setEditId(null);
      fetchSkills();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };


  const handleEdit = (skill: ISkill) => {
    setEditId(skill._id);
    setValue("mainskillname", skill.mainskillname);
    setValue("rating", skill.rating);
    setValue("workingtimeinyear", skill.workingtimeinyear || "");
    setValue("subskills", skill.subskills || []);
  };


  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteSkill(id);
      toast.success("Skill deleted successfully 🗑️");
      fetchSkills();
    } catch (error) {
      toast.error("Failed to delete skill");
    }
  };

  return (
    <PageWrapper title="Manage Skills">
      <form onSubmit={handleSubmit(onSubmit)} className="mb-10 space-y-4">
        <Controller
          name="mainskillname"
          control={control}
          rules={{ required: "Main skill name is required" }}
          render={({ field }) => (
            <InputBox
              {...field}
              label="Main Skill Name"
              error={errors.mainskillname?.message}
            />
          )}
        />

        <Controller
          name="rating"
          control={control}
          rules={{ required: "Rating is required" }}
          render={({ field }) => (
            <InputBox
              {...field}
              label="Rating"
              type="number"
              error={errors.rating?.message}
            />
          )}
        />

        <Controller
          name="workingtimeinyear"
          control={control}
          render={({ field }) => (
            <InputBox {...field} label="Working Time (Years)" />
          )}
        />

        <div className="border rounded p-3 space-y-3">
          <h3 className="font-semibold">Subskills</h3>

          {fields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-1 md:grid-cols-3 gap-2"
            >
              <Controller
                name={`subskills.${index}.subskillname`}
                control={control}
                render={({ field }) => (
                  <InputBox {...field} label="Subskill Name" />
                )}
              />

              <Controller
                name={`subskills.${index}.percentage`}
                control={control}
                render={({ field }) => (
                  <InputBox {...field} label="Percentage" type="number" />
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
            label="Add Subskill"
            size="sm"
            variant="secondary"
            onClick={() => append({ subskillname: "", percentage: "" })}
          />
        </div>

        <Button
          label={editId ? "Update Skill" : "Create Skill"}
          variant="submit"
          size="lg"
          loading={isSubmitting}
        />
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {skills.map((skill) => (
          <div key={skill._id} className="border rounded p-4 space-y-2">
            <h3 className="font-semibold">{skill.mainskillname}</h3>
            <p>Rating: {skill.rating}</p>

            {skill.workingtimeinyear && (
              <p>Experience: {skill.workingtimeinyear} years</p>
            )}

            {(skill.subskills ?? []).length > 0 && (
              <ul className="text-sm">
                {skill.subskills!.map((sub, i) => (
                  <li key={i}>
                    • {sub.subskillname} — {sub.percentage}%
                  </li>
                ))}
              </ul>
            )}

            <div className="flex gap-2 mt-3">
              <Button
                label="Edit"
                size="sm"
                variant="secondary"
                onClick={() => handleEdit(skill)}
              />
              <Button
                label="Delete"
                size="sm"
                variant="danger"
                onClick={() => handleDelete(skill._id)}
              />
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
