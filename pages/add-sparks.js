import axios from "axios";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function AddBlog() {
  const { data: session } = useSession();

  const [newTitle, setNewTitle] = useState('title');
  const [newDescription, setNewDescription] = useState('description');

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    // image: "",
  });

  const SubmitBlog = async () => {
    try {
      // const data = new FormData();
      // data.append("title", formData.title);
      // data.append("category", formData.category);
      // data.append("description", formData.description);
      // data.append("image", formData.image);


      const res = await fetch("http://localhost:3000/api/post", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          title:formData.title,
          description:formData.description,
          category:"category",
          // category:formData.category,
        }),
      });


      console.log("res", res);

    } catch (e) {
      console.log("Error Submit blog ", e);
    }
  };
  const submitResponse = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/post", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          title:newTitle,
          description:newDescription,
        }),
      });

      console.log("res", res);
    } catch (e) {
      console.log("Error Submit blog ", e);
    }
  };

  return (
    <main>
      
      <section className="w-full mt-32 my-5">
        <div className="max-w-screen-lg mx-auto">

        <div>
        <input
          onChange={(e) => setNewTitle(e.target.value)}
          value={newTitle}
          className="border border-slate-500 px-8 py-2"
          type="text"
          placeholder="Topic Title"
        />

        <input
          onChange={(e) => setNewDescription(e.target.value)}
          value={newDescription}
          className="border border-slate-500 px-8 py-2"
          type="text"
          placeholder="Topic Description"
        />

        <button className="bg-green-600 font-bold text-white py-3 px-6 w-fit" onClick={()=>{submitResponse()}}>
          Update Topic
        </button>
      </div>



          <h1 className="font-semibold ml-6 text-3xl">Create / Edit Spark</h1>
          <div className="flex flex-col md:flex-row gap-6 p-5">
            <div className="relative p-[40px] w-full md:w-[308px] h-[374px] pt-10 pb-10 pl-5 pr-5 rounded-xl border-2 border-dashed border-[#000] bg-[#e5e7eb] overflow-hidden">
              <input
                type="file"
                accept="image/jpeg, image/jpg, image/png"
                onChange={(e) => {
                  setFormData({ ...formData, image: e.target.files[0] });
                }}
                className="absolute inset-0 w-full h-full opacity-0"
              />
              <p className="w-full h-full flex items-center justify-center">
                Upload Your Blog Image
              </p>
              {formData.image && (
                <img
                  src={`${URL.createObjectURL(formData.image)}`}
                  className="absolute h-full w-full left-0 top-0 object-cover"
                />
              )}
            </div>
            <div className="flex flex-col" style={{ flex: 1 }}>
              <div>
                <label className="block">Select Category</label>
                <select
                  className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="">Select Category</option>
                  <option value="selfImprovement">Self-improvement</option>
                  <option value="productivity">Productivity</option>
                  <option value="workLifeBalance">Work-life balance</option>
                </select>
              </div>
              <div>
                <label>Spark Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                  placeholder="Give your spark a title"
                />
              </div>
              <div>
                <label>Body</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full p-2 rounded-lg block my-2 border border-solid border-black"
                  placeholder="Body text for your Spark. You can use mark down"
                  rows="5"
                />
              </div>
              <button
                className="mt-auto w-fit py-2 px-4 font-medium text-sm border rounded-[8px] text-white bg-black hover:bg-gray-800 lg:text-medium"
                onClick={SubmitBlog}
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
