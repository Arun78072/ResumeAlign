import { CiFilter } from "react-icons/ci";
import { useRouter } from 'next/router';
export default function MySparks() {
    const router = useRouter();
  const data = [
    { id: 1, title: "Spark 1", votes: "120", comments: "3", views: "3" },
    { id: 2, title: "Spark 2", votes: "120", comments: "3", views: "3" },
    { id: 3, title: "Spark 3", votes: "120", comments: "3", views: "3" },
    { id: 4, title: "Spark 4", votes: "120", comments: "3", views: "3" },
    { id: 5, title: "Spark 5", votes: "120", comments: "3", views: "3" },
  ];

  return (
    <main>
      <section className="w-full mt-32 my-5">
        <div className="max-w-screen-lg mx-auto">
          <h1 className="font-semibold ml-6 text-3xl">My Sparks</h1>
          <div className="flex gap-3 items-center mt-5">
            <input
              type="text"
              className="grow border p-2 rounded-lg"
              placeholder="Search sparks..."
            />
            <button className="flex items-center border rounded-lg p-2">
              {" "}
              <CiFilter /> Filter
            </button>
            <button onClick={()=>{ router.push('/add-sparks')}} className="mt-auto w-fit py-2 px-4 font-medium text-sm border rounded-[8px] text-white bg-black hover:bg-gray-800 lg:text-medium">
              Create Spark
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white mt-5">
              <thead>
                <tr className="">
                  <th className="text-left py-2 px-4">Title</th>
                  <th className="text-left py-2 px-4">Votes</th>
                  <th className="text-left py-2 px-4">Comments</th>
                  <th className="text-left py-2 px-4">Views</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id} className="border-b">
                    <td className="text-left py-2 px-4">{row.title}</td>
                    <td className="text-left py-2 px-4">{row.votes}</td>
                    <td className="text-left py-2 px-4">{row.comments}</td>
                    <td className="text-left py-2 px-4">{row.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
