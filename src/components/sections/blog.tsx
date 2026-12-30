import Image from "next/image";
import { formatDate, posts } from "@/lib/content";

export function Blog() {
  return (
    <section id="blog" className="land:scroll-mt-6 pt-[var(--section)]">
      <div className="shell">
        <div data-reveal className="mb-[var(--head-gap)] flex items-end justify-between land:flex-col land:items-center land:gap-5 land:text-center">
          <h2 className="text-h3 max-w-[300px] text-snow land:max-w-none">Insights that <span className="accent">Drive</span> Growth</h2>
          <p className="text-body max-w-[380px] text-snow/60 land:max-w-none">Practical tips on SEO, paid ads, social media and the digital tactics we use with clients every week</p>
        </div>
        <BlogGrid />
      </div>
    </section>
  );
}

export function BlogGrid() {
  return (
    <div className="grid grid-cols-3 gap-5 tab:grid-cols-2 land:grid-cols-1 land:gap-10 mob:gap-[30px]">
      {posts.map((p) => (
        <div key={p.slug} data-reveal>
          <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[20px] bg-card">
            <div className="flex-1 px-6 pt-[53px] pr-9 pb-6 tab:px-5 tab:pt-[50px] tab:pb-5 land:px-[15px] land:pt-10">
              <time dateTime={p.date} className="inline-block rounded-full border-[.8px] border-blue px-4 py-2 text-[16px] leading-none text-snow">{formatDate(p.date)}</time>
              <h3 className="text-h5 mt-6 text-snow">{p.title}</h3>
              <p className="text-body mt-4 text-mist">{p.excerpt}</p>
            </div>
            <div className="relative aspect-[380/274] overflow-hidden rounded-2xl mob:rounded-xl">
              <Image src={p.image} alt={p.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 380px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 h-0 bg-[linear-gradient(#4555fd00,#4555fd)] opacity-30 transition-[height] duration-500 ease-out group-hover:h-full" />
            </div>
            <span className="orb -top-[548px] left-0 size-[419px] transition-transform duration-700 ease-out group-hover:translate-y-[210px]" />
          </article>
        </div>
      ))}
    </div>
  );
}
