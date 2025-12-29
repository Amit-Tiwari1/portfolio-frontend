import { useEffect, useState } from "react";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import MultiSelectBox from "../../components/ui/MultiSelectBox";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";

import {
  generateCV,
  downloadCV,
  getAllCVs,
  deleteCVById,
  updateCVById,
  downloadCVByRole,
} from "../../api/cv.service";

import { getAllCertificates } from "../../api/certificate.service";
import { getAllSkills } from "../../api/skill.service";
import { getAllProjects } from "../../api/projectService";
import { getAllEducations } from "../../api/education.service";
import { getAllExperiences } from "../../api/experience.service";
import { getHeader } from "../../api/header.service";
import { getAllProfileSummaries } from "../../api/profileSummary.service";
import type { ICV, GenerateCVPayload } from "../../types/cvTypes";
import type { IHeader } from "../../types/headerTypes";
import type { IProfileSummary } from "../../types/profileSummaryTypes";

/* ---------------- CV PREVIEW CARD ---------------- */
function CVPreview({
  cv,
  onEdit,
  onDelete,
  onDownload,
}: {
  cv: ICV;
  onEdit: () => void;
  onDelete: () => void;
  onDownload: () => void;
}) {
  return (
    <div className="bg-white rounded-xl shadow border p-6 space-y-4">
      <div className="flex justify-between items-start border-b pb-3">
        <div>
          <h2 className="text-xl font-bold">{cv.role || "Untitled CV"}</h2>
          <p className="text-sm text-gray-500">
            {cv.mainCV ? "Main CV" : "Secondary CV"}
          </p>
        </div>
      </div>

      {cv.professional_summary && (
        <div>
          <h3 className="font-semibold text-gray-700">Summary</h3>
          <p className="text-sm text-gray-600">{cv.professional_summary}</p>
        </div>
      )}

      {cv.skills?.length ? (
        <div>
          <h3 className="font-semibold text-gray-700">Skills</h3>
          <div className="flex flex-wrap gap-2 mt-1">
            {cv.skills.map((s: any, idx: number) => (
              <span
                key={s._id || idx}
                className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm"
              >
                {s.mainskillname || s}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {cv.experience?.length ? (
        <div>
          <h3 className="font-semibold text-gray-700">Experience</h3>
          <ul className="list-disc list-inside text-sm text-gray-600">
            {cv.experience.map((e: any, idx: number) => (
              <li key={e._id || idx}>{e.companyname || e}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {cv.education?.length ? (
        <div>
          <h3 className="font-semibold text-gray-700">Education</h3>
          <ul className="list-disc list-inside text-sm text-gray-600">
            {cv.education.map((e: any, idx: number) => (
              <li key={e._id || idx}>{e.degreename || e}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {cv.projects?.length ? (
        <div>
          <h3 className="font-semibold text-gray-700">Projects</h3>
          <ul className="list-disc list-inside text-sm text-gray-600">
            {cv.projects.map((p: any, idx: number) => (
              <li key={p._id || idx}>{p.projectname || p}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex gap-2 pt-4 border-t">
        <Button size="sm" label="Download" onClick={onDownload} />
        <Button size="sm" variant="danger" label="Edit" onClick={onEdit} />
        <Button size="sm" variant="danger" label="Delete" onClick={onDelete} />
      </div>
    </div>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */
export default function CV() {
  const [isLoading, setIsLoading] = useState(false);
  const [cvs, setCVs] = useState<ICV[]>([]);
  const [profileSummaries, setProfileSummaries] = useState<IProfileSummary[]>(
    []
  );
  const [editingId, setEditingId] = useState<string | null>(null);

  const [header, setHeader] = useState<IHeader | null>(null);
  const [skills, setSkills] = useState<any[]>([]);
  const [education, setEducation] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [experience, setExperience] = useState<any[]>([]);
  const [certifications, setCertifications] = useState<any[]>([]);

  const { control, handleSubmit, reset, setValue, watch } =
    useForm<GenerateCVPayload>({
      defaultValues: {
        professional_summary: "",
        role: "",
        mainCV: false,
        headerId: "",
        skillIds: [],
        educationIds: [],
        projectIds: [],
        experienceIds: [],
        certificationIds: [],
        languages: [],
        interests: [],
      },
    });

  const selectedRole = watch("role");

  /* ---------------- FETCH DATA ---------------- */
  const fetchCVs = async () => {
    try {
      const res = await getAllCVs();
      setCVs(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast.error("Failed to load CVs");
    }
  };

  const fetchOptions = async () => {
    try {
      const [
        headerRes,
        skillsRes,
        eduRes,
        projRes,
        expRes,
        certRes,
        summaries,
      ] = await Promise.all([
        getHeader(),
        getAllSkills(),
        getAllEducations(),
        getAllProjects(),
        getAllExperiences(),
        getAllCertificates(),
        getAllProfileSummaries(),
      ]);

      setHeader(headerRes.data);
      setSkills(Array.isArray(skillsRes.data) ? skillsRes.data : []);
      setEducation(Array.isArray(eduRes.data) ? eduRes.data : []);
      setProjects(Array.isArray(projRes.data) ? projRes.data : []);
      setExperience(Array.isArray(expRes.data) ? expRes.data : []);
      setCertifications(Array.isArray(certRes.data) ? certRes.data : []);
      setProfileSummaries(Array.isArray(summaries) ? summaries : []);
    } catch {
      toast.error("Failed to load options");
    }
  };

  useEffect(() => {
    fetchCVs();
    fetchOptions();
  }, []);

  /* ---------------- UPDATE SUMMARY WHEN ROLE CHANGES ---------------- */
  useEffect(() => {
    if (!selectedRole) return;
    const summary = profileSummaries.find((s) => s.role === selectedRole);
    if (summary) setValue("professional_summary", summary.summary);
  }, [selectedRole, profileSummaries, setValue]);

  /* ---------------- SUBMIT ---------------- */
  const handleGenerateCV = async (data: GenerateCVPayload) => {
    try {
      setIsLoading(true);
      editingId ? await updateCVById(editingId, data) : await generateCV(data);
      toast.success(editingId ? "CV updated" : "CV created");
      reset();
      setEditingId(null);
      fetchCVs();
    } catch {
      toast.error("Failed to save CV");
    } finally {
      setIsLoading(false);
    }
  };

  /* ---------------- EDIT / DELETE / DOWNLOAD ---------------- */
  const handleEditCV = (cv: ICV) => {
    setEditingId(cv._id ?? null);
    setValue("professional_summary", cv.professional_summary ?? "");
    setValue("role", cv.role ?? "");
    setValue("mainCV", !!cv.mainCV);
    setValue("headerId", (cv.headers as string) ?? "");
    setValue("skillIds", cv.skills ?? []);
    setValue("educationIds", cv.education ?? []);
    setValue("projectIds", cv.projects ?? []);
    setValue("experienceIds", cv.experience ?? []);
    setValue("certificationIds", cv.certifications_achievements ?? []);
    setValue("languages", cv.languages ?? []);
    setValue("interests", cv.interests ?? []);
  };

  const handleDeleteCV = async (id: string) => {
    if (!confirm("Delete this CV?")) return;
    try {
      await deleteCVById(id);
      toast.success("CV deleted");
      fetchCVs();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleDownloadCV = async (cv: ICV) => {
    try {
      const blob = cv.mainCV
        ? await downloadCV()
        : await downloadCVByRole(cv.role ?? "");
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement("a");
      a.href = url;
      a.download = `${cv.role ?? "CV"}.pdf`;
      a.click();
    } catch {
      toast.error("Download failed");
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <PageWrapper title="Manage CV">
      <form onSubmit={handleSubmit(handleGenerateCV)} className="space-y-4">
        {/* Role Dropdown */}
        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <select {...field} className="w-full border p-2 rounded">
              <option value="">Select Role</option>
              {profileSummaries.map((s) => (
                <option key={s._id} value={s.role}>
                  {s.role}
                </option>
              ))}
            </select>
          )}
        />

        {/* Professional Summary */}
        <Controller
          name="professional_summary"
          control={control}
          render={({ field }) => (
            <InputBox {...field} label="Professional Summary" />
          )}
        />

        {header && (
          <Controller
            name="headerId"
            control={control}
            render={({ field }) => (
              <select {...field} className="w-full border p-2 rounded">
                <option value="">Select Header</option>
                <option value={header._id}>{header.fullname}</option>
              </select>
            )}
          />
        )}

        {/* Skills */}
        <Controller
          name="skillIds"
          control={control}
          render={({ field }) => (
            <MultiSelectBox
              options={skills.map((s) => ({
                label: s.mainskillname,
                value: s._id,
              }))}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Skills"
            />
          )}
        />

        {/* Education */}
        <Controller
          name="educationIds"
          control={control}
          render={({ field }) => (
            <MultiSelectBox
              options={education.map((e) => ({
                label: e.degreename,
                value: e._id,
              }))}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Education"
            />
          )}
        />

        {/* Projects */}
        <Controller
          name="projectIds"
          control={control}
          render={({ field }) => (
            <MultiSelectBox
              options={projects.map((p) => ({
                label: p.projectname,
                value: p._id,
              }))}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Projects"
            />
          )}
        />

        {/* Experience */}
        <Controller
          name="experienceIds"
          control={control}
          render={({ field }) => (
            <MultiSelectBox
              options={experience.map((e) => ({
                label: e.companyname,
                value: e._id,
              }))}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Experience"
            />
          )}
        />

        {/* Certifications */}
        <Controller
          name="certificationIds"
          control={control}
          render={({ field }) => (
            <MultiSelectBox
              options={certifications.map((c) => ({
                label: c.certificatename,
                value: c._id,
              }))}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Certifications"
            />
          )}
        />

        <Controller
          name="languages"
          control={control}
          render={({ field }) => (
            <MultiSelectBox
              options={[
                { label: "English", value: "English" },
                { label: "Hindi", value: "Hindi" },
              ]}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Languages"
            />
          )}
        />

        {/* Interests */}
        <Controller
          name="interests"
          control={control}
          render={({ field }) => (
            <InputBox
              label="Interests"
              value={Array.isArray(field.value) ? field.value.join(", ") : ""}
              onChange={(val) =>
                field.onChange(
                  typeof val === "string"
                    ? val.split(",").map((v) => v.trim())
                    : []
                )
              }
            />
          )}
        />

        {/* Main CV */}
        <Controller
          name="mainCV"
          control={control}
          render={({ field }) => (
            <label className="flex gap-2 items-center">
              <input
                type="checkbox"
                checked={field.value ?? false}
                onChange={(e) => field.onChange(e.target.checked)}
              />
              Main CV
            </label>
          )}
        />

        <Button
          label={editingId ? "Update CV" : "Create CV"}
          variant="submit"
          loading={isLoading}
        />
      </form>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {cvs.map((cv) => (
          <CVPreview
            key={cv._id ?? Math.random()}
            cv={cv}
            onDownload={() => handleDownloadCV(cv)}
            onEdit={() => handleEditCV(cv)}
            onDelete={() => handleDeleteCV(cv._id ?? "")}
          />
        ))}
      </div>
    </PageWrapper>
  );
}
