import { avatarUrl, photoUrl } from "../../images";
import type { Friend } from "../../types";
import "./profileCardGeneral.css";

/* A friend's card, as shown from the friends list. */
export default function ProfileCardGeneral({ user }: { user: Friend }) {
  const photos = user.photos ?? [];
  const interests = [user.likes_one, user.likes_two, user.likes_three].filter(
    (like): like is string => Boolean(like),
  );

  return (
    <div className="profile-card-parent drop-shadow-none">
      <div className="card w-96 bg-base-100 shadow-xl profileCard drop-shadow-none">
        <div className="card-header">
          <div className="card-header-title">
            <div className="avatar">
              <div className="w-24 rounded-contain profile-image drop-shadow-none">
                <img
                  src={avatarUrl(photos[0], 96)}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  alt="Dog profile"
                />
              </div>
            </div>

            <div className="profile-details">
              <div className="card-body-top">
                <div className="names-parent">
                  <h2 className="card-title-text">{user.dog_name}</h2>
                  <div className="badge badge-secondary owner">
                    {user.owner_name}
                    &apos;s best friend
                  </div>
                </div>
                <p className="profile-card-details">
                  {user.age} • {user.dog_breed}
                </p>
                {user.vaccination ? (
                  <div className="badge badge-secondary">
                    &#10004; Vaccinated
                  </div>
                ) : null}
              </div>
            </div>
          </div>
          <div className="card-actions justify-start">
            {interests.map((interest) => (
              <div key={interest} className="badge badge-outline">
                {interest}
              </div>
            ))}
          </div>
        </div>
        <div className="carousel-container">
          <figure className="figure-carousel">
            <div className="carousel w-full">
              {photos.map((url, index) => (
                <div
                  key={url}
                  id={`item${user.user_id}${index}`}
                  className="carousel-item w-full"
                >
                  <img
                    className="w-full"
                    src={photoUrl(url)}
                    width={500}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    alt="Doggy"
                  />
                </div>
              ))}
            </div>
          </figure>
          <div className="flex justify-center w-full py-2 gap-2 carousel-buttons">
            {photos.map((url, index) => (
              <a
                key={url}
                href={`#item${user.user_id}${index}`}
                className="btn btn-xs"
              >
                {index}
              </a>
            ))}
          </div>
        </div>
        <div className="card-body card-bottom">
          <p className="card-p">{user.bio}</p>
        </div>
      </div>
    </div>
  );
}
