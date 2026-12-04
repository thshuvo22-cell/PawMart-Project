import React, { useMemo, useState } from "react";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiCalendar,
  FiSearch,
  FiX,
} from "react-icons/fi";
import "./Blog.css";
import healthyPetsHero from "../assets/blog-healthy-pets.webp";

const blogPosts = [
  {
    title: "5 Tips for Healthy Pets",
    excerpt: "Learn how to keep your furry friends happy and healthy with these simple tips.",
    date: "Jan 1, 2026",
    image: healthyPetsHero, // Local PawMart featured image
  },
  {
    title: "Choosing the Right Pet Food",
    excerpt: "A complete guide to selecting nutritious food for your pets.",
    date: "Feb 12, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6_m8Fd3Ffc9c4Pim_UF3cVzG1VG2caNOIOQ&s", // cat
  },
  {
    title: "Pet Training Basics",
    excerpt: "Effective techniques for training your pets and improving behavior.",
    date: "Mar 5, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5nJDYA1wF5wd-uCABxt-4wFw2zPqzxffcGA&s", // puppy training
  },
  {
    title: "Grooming Your Pet at Home",
    excerpt: "Step-by-step guide to keeping your pets clean and happy.",
    date: "Apr 20, 2026",
    image: "https://assets.elanco.com/8e0bf1c2-1ae4-001f-9257-f2be3c683fb1/cadab6ed-c380-4151-ac27-26355e96d2eb/istock-1220737701_unrestricted_1110x800.jpg?w=3840&q=75&auto=format", // dog grooming
  },
  {
    title: "Traveling with Pets",
    excerpt: "Tips to ensure safe and comfortable travel for you and your pets.",
    date: "May 15, 2026",
    image: "https://d3544la1u8djza.cloudfront.net/APHI/Blog/2024/May/air-safety-hero.jpg",
  },
  {
    title: "Pet-Friendly Home Design",
    excerpt: "Design your home to be safe and comfortable for your furry friends.",
    date: "Jun 2, 2026",
    image: "https://www.petfoodinstitute.org/wp-content/uploads/2020/12/pet-food-types.jpg",
  },
  {
    title: "Understanding Pet Behavior",
    excerpt: "Learn to decode your pet’s actions and emotions effectively.",
    date: "Jun 18, 2026",
    image: "https://www.thesprucepets.com/thmb/dRSUmdaZQ3ZyZ2bkupxxr_XKy1o=/1500x0/filters:no_upscale():strip_icc()/common-dog-behavior-problems-1118278-FINAL-ded95d80436a49cebd5261298dd593c0.png",
  },
  {
    title: "Pet Vaccination Guide",
    excerpt: "Everything you need to know about keeping your pets vaccinated.",
    date: "Jul 5, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQis5MdFF_QkR43FT24wvQWY1djyEUa2UBV5w&s",
  },
  {
    title: "DIY Pet Toys",
    excerpt: "Fun and safe toys you can make at home for your pets.",
    date: "Jul 20, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0E-T0B6Y4Y_QKe8AoSQNW8JzLugpVzNvoRQ&s",
  },
  {
    title: "Pet Nutrition Myths Debunked",
    excerpt: "Common misconceptions about pet food and nutrition explained.",
    date: "Aug 8, 2026",
    image: "https://openfarmpet.com/cdn/shop/articles/Open-Farm-Blog-Post-Photo-Pet-Nutrition-Myths-Debunked.jpg?v=1731388835&width=1100",
  },
  {
    title: "Exercising Your Pet",
    excerpt: "Creative ways to keep your pets active and healthy.",
    date: "Aug 25, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMIfIr7Ob34Zcfgz6Jg_T8KaTA4fvkSXpExg&s",
  },
  {
    title: "Pet Dental Care",
    excerpt: "Tips to maintain your pet’s dental health and prevent problems.",
    date: "Sep 10, 2026",
    image: "https://www.vets4pets.com/contentassets/224473fbdf994330afebae80432fb815/dental-care-for-your-pet.jpg",
  },
  {
    title: "Adopting a Rescue Pet",
    excerpt: "Things to consider and how to prepare for a rescue pet adoption.",
    date: "Sep 28, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJgkMQpEJvfSREwx3M728457NIJ2vLQhxIpQ&s",
  },
  {
    title: "Seasonal Pet Care",
    excerpt: "How to take care of your pets during different seasons.",
    date: "Oct 12, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUFPa4iB4x7b7o1oah2UgCAMpx5anOMT5Fig&s",
  },
  {
    title: "Pet First Aid Basics",
    excerpt: "Essential first aid knowledge every pet owner should have.",
    date: "Oct 30, 2026",
    image: "https://www.americanhumane.org/wp-content/uploads/2025/04/dog-holding-first-aid-bag-1440x900.png",
  },
  {
    title: "Socializing Your Pet",
    excerpt: "Why and how to socialize your pets with others.",
    date: "Nov 15, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzxgiiXDGLEp1pEvbCc6UC2Y3uCjjNxz5Dvg&s",
  },
  {
    title: "Understanding Senior Pets",
    excerpt: "Caring for your older pets and addressing their special needs.",
    date: "Nov 30, 2026",
    image: "https://cdn.prod.website-files.com/631f9b86c3ddc94efce98b69/64f7e132956c303e96345866_AdobeStock_136579225.webp",
  },
  {
    title: "Pet Photography Tips",
    excerpt: "Capture amazing photos of your pets with these simple tips.",
    date: "Dec 10, 2026",
    image: "https://d3544la1u8djza.cloudfront.net/APHI/Blog/2024/July-August/take-better-photos-of-pets-hero.jpg",
  },
  {
    title: "Common Pet Health Problems",
    excerpt: "Learn to identify and prevent frequent health issues in pets.",
    date: "Dec 22, 2026",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdFEq4S6My2dUvTVfdoi7wPmA45k_7go7hnA&s",
  },
  {
    title: "Creating a Pet Routine",
    excerpt: "How to establish a daily routine for your pet’s wellbeing.",
    date: "Dec 28, 2026",
    image: "https://pupford.b-cdn.net/assets%2Fpages%2Fpup-parent-101%2F1652465831293-5%20reasons%20you%20need%20a%20daily%20dog%20routine.png?alt=media&token=9eb39d7d-877e-451b-83f0-2d6e3d38103a",
  },
  {
    title: "Eco-Friendly Pet Products",
    excerpt: "Sustainable and safe products for your pets and the environment.",
    date: "Dec 31, 2026",
    image: "https://www.farmerpetes.com.au/cdn/shop/articles/eco-friendly_dog_products.png?v=1736184725",
  },
  {
  title: "Pet Mental Health",
  excerpt: "Learn how to keep your pets mentally stimulated and emotionally happy.",
  date: "Jan 5, 2027",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCfuNjM3iI9KNuXN_R83N3n2FpySZIqrqU5g&s",
},
{
  title: "Homemade Pet Treats",
  excerpt: "Simple and healthy recipes to make delicious treats for your pets at home.",
  date: "Jan 12, 2027",
  image: "https://www.tasteofhome.com/wp-content/uploads/2018/12/Peanut-Butter-Dog-Treats.-Coconut-Oil-Dog-Treats.-Live-Laugh-Rowe.jpg",
},
{
  title: "Pet Safety at Home",
  excerpt: "Important tips to make your home a safe environment for your pets.",
  date: "Jan 20, 2027",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjIyBoYMpT1N9vGNK0hPQNfYOa79wKUGI1kw&s",
},

];

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return blogPosts;

    return blogPosts.filter((post) =>
      `${post.title} ${post.excerpt} ${post.date}`.toLowerCase().includes(query)
    );
  }, [searchTerm]);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  const renderImage = (post, className = "") => (
    <div className={`paw-blog-image-wrap ${className}`}>
      <img
        src={post.image}
        alt={post.title}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = "none";
          event.currentTarget.parentElement.classList.add("paw-blog-image-fallback");
        }}
      />
      <span className="paw-blog-image-shade" aria-hidden="true" />
      <span className="paw-blog-image-mark" aria-hidden="true"><FiBookOpen /></span>
    </div>
  );

  return (
    <main className="paw-blog-page">
      <div className="paw-blog-orb paw-blog-orb-one" aria-hidden="true" />
      <div className="paw-blog-orb paw-blog-orb-two" aria-hidden="true" />
      <div className="paw-blog-shell">
        <header className="paw-blog-header">
          <div className="paw-blog-eyebrow"><span className="paw-blog-eyebrow-dot" /> THE PAWMART JOURNAL</div>
          <h1>Good care begins with <span>good knowledge.</span></h1>
          <p>Thoughtful tips, practical guides, and stories to help every pet live a happier, healthier life.</p>
          <div className="paw-blog-header-rule"><span /><b>✦</b><span /></div>
        </header>

        <section className="paw-blog-tools" aria-label="Blog search">
          <div className="paw-blog-search">
            <FiSearch aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search pet care guides..."
              aria-label="Search pet care guides"
            />
            {searchTerm && (
              <button type="button" className="paw-blog-clear" onClick={() => setSearchTerm("")} aria-label="Clear search">
                <FiX />
              </button>
            )}
          </div>
          <div className="paw-blog-result-count">
            <FiBookOpen aria-hidden="true" />
            <span>{filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}</span>
          </div>
        </section>

        {featuredPost ? (
          <>
            <section className="paw-blog-featured" aria-label="Featured article">
              {renderImage(featuredPost, "paw-blog-featured-media")}
              <div className="paw-blog-featured-content">
                <div className="paw-blog-featured-topline">
                  <span className="paw-blog-featured-badge">FEATURED GUIDE</span>
                  <span className="paw-blog-date"><FiCalendar /> {featuredPost.date}</span>
                </div>
                <p className="paw-blog-overline">A LITTLE MORE KNOW-HOW FOR A LOT MORE TAIL WAGS</p>
                <h2>{featuredPost.title}</h2>
                <p className="paw-blog-featured-excerpt">{featuredPost.excerpt}</p>
                <div className="paw-blog-featured-bottom">
                  <span className="paw-blog-read-label">A PawMart care note</span>
                  <span className="paw-blog-featured-icon"><FiArrowUpRight /></span>
                </div>
              </div>
            </section>

            <section className="paw-blog-library" aria-label="All blog articles">
              <div className="paw-blog-section-heading">
                <div>
                  <span className="paw-blog-section-kicker">EXPLORE & LEARN</span>
                  <h2>More from the journal</h2>
                </div>
                <p>Small steps, informed choices, and more confident pet parenting.</p>
              </div>

              {remainingPosts.length > 0 ? (
                <div className="paw-blog-grid">
                  {remainingPosts.map((post) => (
                    <article className="paw-blog-card" key={`${post.title}-${post.date}`}>
                      {renderImage(post, "paw-blog-card-media")}
                      <div className="paw-blog-card-content">
                        <div className="paw-blog-card-meta">
                          <span className="paw-blog-topic">PET CARE GUIDE</span>
                          <span className="paw-blog-date"><FiCalendar /> {post.date}</span>
                        </div>
                        <h3>{post.title}</h3>
                        <p>{post.excerpt}</p>
                        <div className="paw-blog-card-footer">
                          <span>PAWMART JOURNAL</span>
                          <span className="paw-blog-card-arrow" aria-hidden="true"><FiArrowUpRight /></span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="paw-blog-single-result">
                  <span className="paw-blog-single-icon"><FiBookOpen /></span>
                  <h3>You’re all caught up.</h3>
                  <p>There are no more matching articles. Try another search to explore the journal.</p>
                </div>
              )}
            </section>
          </>
        ) : (
          <section className="paw-blog-empty" role="status">
            <span className="paw-blog-empty-icon"><FiSearch /></span>
            <h2>No guides found</h2>
            <p>We couldn’t find an article matching “{searchTerm}”. Try a different search term.</p>
            <button type="button" onClick={() => setSearchTerm("")}>Show all articles <FiArrowUpRight /></button>
          </section>
        )}

        <div className="paw-blog-bottom-note">
          <span className="paw-blog-bottom-paw">🐾</span>
          <p>Better days for pets start with caring people who keep learning.</p>
          <span className="paw-blog-bottom-caption">PAWMART · PET CARE & ADOPTION</span>
        </div>
      </div>
    </main>
  );
};

export default BlogPage;
