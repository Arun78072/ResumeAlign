import { baseUrl } from "@/utils";
import axios from "axios";
import { useState } from "react";

export default function Chat() {
  const [resume, setResume] = useState({
    sampleResume: null,
    originalResume: null,
  });

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      setResume((prev) => ({ ...prev, [type]: file }));
    }
  };

  const handleApiCall = async () => {
    try {
      const formData = new FormData();
      if (resume.sampleResume) {
        formData.append("sampleResume", resume.sampleResume);
      }
      if (resume.originalResume) {
        formData.append("originalResume", resume.originalResume);
      }
      const res = await axios.post(
        `${baseUrl}/api/resumeFormat/process_resume`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      console.log(res.data);
    } catch (e) {
      console.error(e);
    }
  };
  
  
  const resumeTypes = [
    { key: "sampleResume", label: "Sample Resume" },
    { key: "originalResume", label: "Original Resume" },
  ];
console.log('resume =====>',resume)
  return (
    <main className="relative">
      <section className="w-full px-3">
        <div className="h-full">

          <div className="flex flex-col md:flex-row justify-center gap-6">
            {resumeTypes.map(({ key, label }) => (
              <div key={key} className="w-full">
                <h2 className="text-lg font-semibold mb-3 text-center">{label}</h2>
                <div className="relative h-[200px] rounded-xl border-2 border-dashed border-gray-400">
                  <label className="absolute flex w-full h-full items-center justify-center text-gray-600 cursor-pointer text-sm font-medium text-center px-3">
                    {resume[key]
                      ? `Uploaded: ${resume[key].name}`
                      : "Click to upload your resume (PDF, Word, etc.)"}
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, key)}
                      className="absolute z-[9] w-full h-full cursor-pointer opacity-0"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
          <button className="primary_button mt-4 m-auto block" onClick={()=>{handleApiCall()}}>Start Merging</button>
        </div>
      </section>
    </main>
  );
}
