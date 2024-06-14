import { useRouter } from "next/router";
import { BiDislike, BiLike } from "react-icons/bi";
import { AiOutlineDollarCircle } from "react-icons/ai";

export default function Post() {
  const router = useRouter();
  const { "post-slug": slug } = router.query;

  return (
    <main>
      <section className="w-full mt-32 my-5 max-w-screen-lg mx-auto">
        <div>
          <h1 className="font-medium text-6xl">This is a spark detail page</h1>
        </div>

        <div className="flex gap-4 mt-7">
          <div style={{ flex: 2 }}>
            <div className="flex items-center justify-end gap-2 mb-3">
              <img src="/assets/Avatar.png" />
              <h4 className="mr-auto">Oscar Davis</h4>

              <span className="flex items-center gap-2">
                <BiLike />
                780
              </span>
              <span className="flex items-center gap-2">
                {" "}
                <BiDislike /> 20
              </span>
              <span className="flex items-center gap-2">
                {" "}
                <AiOutlineDollarCircle /> 201343
              </span>
            </div>
            <p>
              Body text for your whole article or post. We’ll put in some lorem
              ipsum to show how a filled-out page might look:
            </p>
            <p>
              Excepteur efficient emerging, minim veniam anim aute carefully
              curated Ginza conversation exquisite perfect nostrud nisi
              intricate Content. Qui international first-class nulla ut.
              Punctual adipisicing, essential lovely queen tempor eiusmod irure.
              Exclusive izakaya charming Scandinavian impeccable aute quality of
              life soft power pariatur Melbourne occaecat discerning. Qui
              wardrobe aliquip, et Porter destination Toto remarkable officia
              Helsinki excepteur Basset hound. Zürich sleepy perfect
              consectetur.
            </p>
            <p>
              Exquisite sophisticated iconic cutting-edge laborum deserunt Addis
              Ababa esse bureaux cupidatat id minim. Sharp classic the best
              commodo nostrud delightful. Conversation aute Rochester id. Qui
              sunt remarkable deserunt intricate airport handsome K-pop
              excepteur classic esse Asia-Pacific laboris.
            </p>
          </div>
          <div style={{ flex: 1 }}>
            <img
              src={"assets/c466ff18e9adf7e9fa4f4dfd062dcb6b.png"}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
