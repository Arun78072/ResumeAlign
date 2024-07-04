import Loader from "@/components/Loader";
import { baseUrl, formateDate } from "@/utils";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Home() {
  const [postData, setPostData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getAllPosts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${baseUrl}/api/post?sparkId=All`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.status == 200) {
        const data = response.data;
        setPostData(data.data);
        setLoading(false);
      } else {
        toast.error("Something went wrong");
        setLoading(false);
      }
    } catch (e) {
      console.log("Error fetching posts:", e);
      setLoading(false);
      toast.error("Something went wrong");
    }
  };
  useEffect(() => {
    getAllPosts();
  }, []);

  console.log("postData ====== > ", postData);
  return (
    <main>
      <Loader loading={loading} />
      {/*  Hero */}
      <section className="w-full">
        <div className="max-w-screen-lg flex-1 flex justify-center h-[470px] mx-auto lg:h-[700px] lg:items-center">
          {/* Heading & Button */}
          <div className="flex flex-col justify-center items-center w-[570px] p-6 lg:block  xl:w-[700px]">
            <h2 className="mb-10 text-center mt-6  text-3xl font-semibold md:text-4xl md:mt-8 lg:text-6xl lg:text-left">
              Spark, Evolve, Conquer: Path to Personal Excellence
            </h2>
            <h3 className="text-center text-xl mb-5 md:text-2xl lg:text-left">
              In this engaging blog, embark on a transformative adventure to
              uncover the secrets of self-inspiration and empowerment.
            </h3>
            <div>
              <button className=" font-medium border rounded-3xl text-white bg-black py-2.5 px-3.5 hover:bg-gray-800">
                Subscribe
              </button>
            </div>
          </div>
          {/* Hero image */}
          <div>
            <Image
              src="/assets/8300697189feeb4e0a2ebfc6074be8c9.png"
              alt="Being with nature"
              width={445}
              height={374}
              className="object-cover h-full w-[445px] hidden lg:block"
            />
          </div>
        </div>
      </section>

      {/* ======================  Dynamic section ================== */}
      <section className="w-full">
        <div className="max-w-screen-lg mx-auto mt-8">
          {/* Topic */}
          <div className="flex justify-center items-center lg:justify-between">
            <h2 className="font-medium text-3xl text-center">
              Self-improvement
            </h2>
            <p className="text-gray-400 font-medium hidden lg:flex">
              View self-improvement{" "}
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="ml-1 w-5 h-5 inline"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </span>
            </p>
          </div>
          {/* Articles */}
          <div className="grid place-items-center gap-12 py-3 md:grid-cols-2 lg:pt-8 lg:grid-cols-3">
            {postData?.map((item, index) => {
              return (
                <div className="grid gap-2.5 w-80 h-[579px]">
                  {/* Image */}
                  <div className="">
                    <Image
                      src={item?.image}
                      alt="woman portrait"
                      width={308}
                      height={374}
                      className="object-cover w-[308px] h-[374px] rounded-xl"
                    />
                  </div>
                  {/* Tag */}
                  <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                      />
                    </svg>
                    <div className="text-gray-400">Self-improvement</div>
                  </div>
                  {/* Heading */}
                  <Link
                    href= {item?._id}
                    className="text-2xl h-28 hover:text-gray-400 duration-200"
                  >
                   {item?.title}
                  </Link>
                  {/* Date */}
                  <p className="text-sm text-gray-400">{formateDate(item.createdAt)}</p>
                </div>
              );
            })}

            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <Image
                  src="/assets/c466ff18e9adf7e9fa4f4dfd062dcb6b.png"
                  alt="woman portrait"
                  width={308}
                  height={374}
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                  />
                </svg>
                <div className="text-gray-400">Self-improvement</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Navigating the path of self-discovery: unveiling your true self
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">August 26, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <Image
                  src="/assets/bd8363db9370588124261a790c64b4ef.png"
                  alt="Being with nature"
                  width={308}
                  height={374}
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Self-improvement</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Exploring within: The quest for self- discovery{" "}
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">January 6, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <Image
                  src="/assets/85b7e887ae3f58196304869664939482.png"
                  alt="Being with nature"
                  width={308}
                  height={374}
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Self-improvement</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Journey to self-understanding: embracing yourself
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">December 25, 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* Self-improvement */}
      <section className="w-full">
        <div className="max-w-screen-lg mx-auto mt-8">
          {/* Topic */}
          <div className="flex justify-center items-center lg:justify-between">
            <h2 className="font-medium text-3xl text-center">
              Self-improvement
            </h2>
            <p className="text-gray-400 font-medium hidden lg:flex">
              View self-improvement{" "}
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="ml-1 w-5 h-5 inline"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </span>
            </p>
          </div>
          {/* Articles */}
          <div className="grid place-items-center gap-12 py-3 md:grid-cols-2 lg:pt-8 lg:grid-cols-3">
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <Image
                  src="/assets/c466ff18e9adf7e9fa4f4dfd062dcb6b.png"
                  alt="woman portrait"
                  width={308}
                  height={374}
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                  />
                </svg>
                <div className="text-gray-400">Self-improvement</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Navigating the path of self-discovery: unveiling your true self
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">August 26, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <Image
                  src="/assets/bd8363db9370588124261a790c64b4ef.png"
                  alt="Being with nature"
                  width={308}
                  height={374}
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Self-improvement</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Exploring within: The quest for self- discovery{" "}
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">January 6, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <Image
                  src="/assets/85b7e887ae3f58196304869664939482.png"
                  alt="Being with nature"
                  width={308}
                  height={374}
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Self-improvement</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Journey to self-understanding: embracing yourself
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">December 25, 2023</p>
            </div>
          </div>
        </div>
      </section>
      {/* Productivity */}
      <section className="w-full">
        <div className="max-w-screen-lg mx-auto mt-8">
          {/* Topic */}
          <div className="flex justify-center items-center lg:justify-between">
            <h2 className="font-medium text-3xl text-center">Productivity</h2>
            <p className="text-gray-400 font-medium hidden lg:flex">
              View productivity
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="ml-1 w-5 h-5 inline"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </span>
            </p>
          </div>
          {/* Articles */}
          <div className="grid place-items-center gap-12  py-3 md:grid-cols-2 lg:pt-8 lg:grid-cols-3">
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <img
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                  src="/assets/507818cf581b7a8038aa0fe2b1c685d9.png"
                  alt="woman portrait"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                  />
                </svg>
                <div className="text-gray-400">Productivity</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Mastering productivity: unleash your full efficiency potential
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">February 12, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <img
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                  src="/assets/dd50b9f8474f049297b8af354d159c27.png"
                  alt="woman portrait"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Productivity</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                The art of getting things done: A guide to boosting productivity
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">June 6, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-2.5 w-80 h-[579px]">
              {/* Image */}
              <div className="">
                <img
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                  src="/assets/4c52a07fb6b3203f26a985b72a4df16b.png"
                  alt="woman portrait"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Productivity</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Productivity unleashed: strategies for achieving more in less
                time
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">April 10, 2023</p>
            </div>
          </div>
        </div>
      </section>
      {/* Work-life balance */}
      <section className="w-full">
        <div className="max-w-screen-lg mx-auto mt-8">
          {/* Topic */}
          <div className="flex justify-center items-center lg:justify-between">
            <h2 className="font-medium text-3xl text-center">
              Work-life balance
            </h2>
            <p className="text-gray-400 font-medium hidden lg:flex">
              View work-life balance
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="ml-1 w-5 h-5 inline"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </span>
            </p>
          </div>
          {/* Articles */}
          <div className="grid place-items-center gap-12 py-3 md:grid-cols-3 lg:pt-8 lg:grid-cols-4">
            {/* Article */}
            <div className="grid gap-6 w-56">
              {/* Image */}
              <div className="">
                <img
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                  src="/assets/b5bb5056d08fe1118f64d9fa2073396a.png"
                  alt="woman portrait"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                  />
                </svg>
                <div className="text-gray-400">Work-life balance</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Harmonizing work and life: strategies for a fulfilling balance
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">April 11, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-6 w-56">
              {/* Image */}
              <div className="">
                <img
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                  src="/assets/5ecbb1ef866851d709a6c925ac05e9d6.png"
                  alt="woman portrait"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Work-life balance</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Thriving in equilibrium: navigating the work-life balance
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">March 22, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-6 w-56">
              {/* Image */}
              <div className="">
                <img
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                  src="/assets/f54bd4703606394aa1bc0af59ce806cb.png"
                  alt="woman portrait"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Work-life balance</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Balancing act: crafting a life of achievement and well-being
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">May 26, 2023</p>
            </div>
            {/* Article */}
            <div className="grid gap-6 w-56">
              {/* Image */}
              <div className="">
                <img
                  className="object-cover w-[308px] h-[374px] rounded-xl"
                  src="/assets/cc05ecde04dcfba9361ea321a661737e.png"
                  alt="woman portrait"
                />
              </div>
              {/* Tag */}
              <div className="flex gap-1 items-center w-max bg-gray-200 px-2.5 py-1 rounded-xl">
                <div className="text-gray-400">Work-life balance</div>
              </div>
              {/* Heading */}
              <Link
                href="/this-is-the-dummy-blog-page"
                className="text-2xl h-28 hover:text-gray-400 duration-200"
              >
                Balancing act: crafting a life of achievement and well-being
              </Link>
              {/* Date */}
              <p className="text-sm text-gray-400">May 26, 2023</p>
            </div>
          </div>
        </div>
      </section>
      {/* Latest */}
      <section className="w-full">
        <div className="max-w-screen-lg mx-auto mt-8">
          <div className="flex justify-center items-center lg:justify-start">
            <h2 className="font-medium text-3xl text-center">Latest</h2>
          </div>
          {/* Articles row 1*/}
          <div className="grid place-items-center gap-5 grid-cols-1 py-3 px-2  md:grid-cols-2 lg:px-0 lg:border-b">
            {/* Article */}
            <div className="flex gap-3">
              {/* Image */}
              <div>
                <img
                  className="w-[297px] h-[170px] object-cover rounded-xl"
                  src="/assets/b5bb5056d08fe1118f64d9fa2073396a.png"
                  alt=""
                />
              </div>
              {/* Tag / Heading / Date */}
              <div className="grid gap-3 content-center">
                <div className="flex items-center justify-center w-max bg-gray-200 text-[9px] px-1.5 py-0.5 rounded-md text-gray-400">
                  Work-life balance
                </div>
                <Link
                  href="/this-is-the-dummy-blog-page"
                  className="font-medium hover:text-gray-400 duration-200 w-48"
                >
                  Harmonizing work and life: strategies for a fulfilling balance
                </Link>
                <div className="text-[9px] text-gray-400">April 11, 2023</div>
              </div>
            </div>
            {/* Article */}
            <div className="flex gap-3">
              {/* Image */}
              <div>
                <img
                  className="w-[297px] h-[170px] object-cover rounded-xl"
                  src="/assets/dd50b9f8474f049297b8af354d159c27.png"
                  alt=""
                />
              </div>
              {/* Tag / Heading / Date */}
              <div className="grid gap-3 content-center">
                <div className="flex items-center justify-center w-max bg-gray-200 text-[9px] px-1.5 py-0.5 rounded-md text-gray-400">
                  Productivity
                </div>
                <Link
                  href="/this-is-the-dummy-blog-page"
                  className="font-medium hover:text-gray-400 duration-200 w-48"
                >
                  The art of getting things done: A guide to boosting
                  productivity
                </Link>
                <div className="text-[9px] text-gray-400">June 6, 2023</div>
              </div>
            </div>
          </div>
          {/* Articles row 2*/}
          <div className="grid place-items-center gap-5 grid-cols-1 py-3 px-2  md:grid-cols-2 lg:px-0">
            {/* Article */}
            <div className="flex gap-3">
              {/* Image */}
              <div>
                <img
                  className="w-[297px] h-[170px] object-cover rounded-xl"
                  src="/assets/85b7e887ae3f58196304869664939482.png"
                  alt=""
                />
              </div>
              {/* Tag / Heading / Date */}
              <div className="grid gap-3 content-center">
                <div className="flex items-center justify-center w-max bg-gray-200 text-[9px] px-1.5 py-0.5 rounded-md text-gray-400">
                  Self-improvement
                </div>
                <Link
                  href="/this-is-the-dummy-blog-page"
                  className="font-medium hover:text-gray-400 duration-200 w-48"
                >
                  Journey to self-understanding: embracing yourself
                </Link>
                <div className="text-[9px] text-gray-400">
                  December 25, 2023
                </div>
              </div>
            </div>
            {/* Article */}
            <div className="flex gap-3">
              {/* Image */}
              <div>
                <img
                  className="w-[297px] h-[170px] object-cover rounded-xl"
                  src="/assets/5ecbb1ef866851d709a6c925ac05e9d6.png"
                  alt=""
                />
              </div>
              {/* Tag / Heading / Date */}
              <div className="grid gap-3 content-center">
                <div className="flex items-center justify-center w-max bg-gray-200 text-[9px] px-1.5 py-0.5 rounded-md text-gray-400">
                  Work-life balance
                </div>
                <Link
                  href="/this-is-the-dummy-blog-page"
                  className="font-medium hover:text-gray-400 duration-200 w-48"
                >
                  Thriving in equilibrium: navigating the work-life balance
                </Link>
                <div className="text-[9px] text-gray-400">March 22, 2023</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Subscribe */}
      <section className="w-full bg-custom1 mt-28 lg:h-[318px]">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex justify-center p-10 lg:grid-cols-2 lg:p-0 lg:justify-between">
            {/* Text & button */}
            <div className="text-center grid grid-cols-1 gap-4 content-center lg:text-left lg:gap-5">
              <div className="text-lg font-medium lg:text-[40px]">
                Subscribe for more
              </div>
              <div className="text-md text-gray-400 lg:w-96 lg:text-xl">
                {` Don't miss the opportunity to delve deeper into the subjects you
                care about.`}
              </div>
              <div>
                <button className="font-medium text-sm border rounded-3xl text-white bg-black py-2.5 px-3.5 hover:bg-gray-800 lg:text-medium">
                  Subscribe
                </button>
              </div>
            </div>
            {/* Image */}
            <div>
              <img
                className="hidden flex 2-[506px] h-[318px] object-cover lg:flex"
                src="/assets/0008e29291bcbe9e7f44dd8b802451e6.png"
                alt="indoor pool "
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
