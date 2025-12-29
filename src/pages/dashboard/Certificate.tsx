import { useEffect, useState } from "react";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useForm, Controller } from "react-hook-form";

import {
  getAllCertificates,
  createNewCertificate,
  updateCertificate,
  deleteCertificate,
} from "../../api/certificate.service";

import type {
  ICertificate,
  CreateCertificatePayload,
  UpdateCertificatePayload,
} from "../../types/certificateTypes";

type FormValues = {
  certificatename: string;
  startdate: string;
  institutionname: string;
  description: string;
  certificateimg: File | null;
};

export default function Certificate() {
  const [certificates, setCertificates] = useState<ICertificate[]>([]);
  const [editId, setEditId] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      certificatename: "",
      startdate: "",
      institutionname: "",
      description: "",
      certificateimg: null,
    },
  });

 
  const fetchCertificates = async () => {
    const res = await getAllCertificates();
    setCertificates(res.data);
  };

  useEffect(() => {
    fetchCertificates();
  }, []);


  const onSubmit = async (data: FormValues) => {
    try {
      if (editId) {
        const payload: UpdateCertificatePayload = {
          certificatename: data.certificatename,
          startdate: data.startdate,
          institutionname: data.institutionname,
          description: data.description,
          certificateimg: data.certificateimg || undefined,
        };

        await updateCertificate(editId, payload);
      } else {
        const payload: CreateCertificatePayload = {
          certificatename: data.certificatename,
          startdate: data.startdate,
          institutionname: data.institutionname,
          description: data.description,
          certificateimg: data.certificateimg || undefined,
        };

        await createNewCertificate(payload);
      }

      reset();
      setEditId(null);
      fetchCertificates();
    } catch (error) {
      console.error(error);
    }
  };


  const handleEdit = (cert: ICertificate) => {
    setEditId(cert._id);
    setValue("certificatename", cert.certificatename);
    setValue("startdate", cert.startdate);
    setValue("institutionname", cert.institutionname);
    setValue("description", cert.description);
    setValue("certificateimg", null);
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    await deleteCertificate(id);
    fetchCertificates();
  };

  return (
    <PageWrapper title="Certificate Page">
      {/* ---------------- FORM ---------------- */}
      <form onSubmit={handleSubmit(onSubmit)} className="mb-10">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Controller
            name="certificatename"
            control={control}
            rules={{ required: "Certificate name is required" }}
            render={({ field }) => (
              <InputBox
                {...field}
                label="Certificate Name"
                error={errors.certificatename?.message}
              />
            )}
          />

          <Controller
            name="startdate"
            control={control}
            rules={{ required: "Start date is required" }}
            render={({ field }) => (
              <InputBox
                {...field}
                type="date"
                label="Start Date"
                error={errors.startdate?.message}
              />
            )}
          />

          <Controller
            name="institutionname"
            control={control}
            rules={{ required: "Institution name is required" }}
            render={({ field }) => (
              <InputBox
                {...field}
                label="Institution Name"
                error={errors.institutionname?.message}
              />
            )}
          />

          <Controller
            name="description"
            control={control}
            rules={{ required: "Description is required" }}
            render={({ field }) => (
              <InputBox
                {...field}
                label="Description"
                error={errors.description?.message}
              />
            )}
          />
        </div>

        {/* FILE INPUT */}
        <Controller
          name="certificateimg"
          control={control}
          rules={!editId ? { required: "Image is required" } : {}}
          render={({ field }) => (
            <InputBox
              type="file"
              label="Certificate Image"
              error={errors.certificateimg?.message}
              onChange={(file) => field.onChange(file)}
            />
          )}
        />

        <div className="mt-5">
          <Button
            label={editId ? "Update Certificate" : "Create Certificate"}
            variant="submit"
            size="lg"
            loading={isSubmitting}
          />
        </div>
      </form>

      {/* ---------------- LIST ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {certificates.map((cert) => (
          <div
            key={cert._id}
            className="border rounded p-4 flex flex-col gap-2"
          >
            <img
              src={cert.certificateimg}
              alt={cert.certificatename}
              className="h-40 object-cover rounded"
            />

            <h3 className="font-semibold">{cert.certificatename}</h3>
            <p>{cert.institutionname}</p>
            <p>{cert.startdate}</p>
            <p className="text-sm text-gray-600">{cert.description}</p>

            <div className="flex gap-2 mt-3">
              <Button
                label="Edit"
                size="sm"
                variant="secondary"
                onClick={() => handleEdit(cert)}
              />
              <Button
                label="Delete"
                size="sm"
                variant="danger"
                onClick={() => handleDelete(cert._id)}
              />
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
