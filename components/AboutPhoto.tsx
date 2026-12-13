import { profile } from "@/data/profile";

export function AboutPhoto() {
  return (
    <figure>
      <div className="aspect-[4/5] overflow-hidden rounded-md bg-bg-raised">
        <img
          src={profile.photo.primary}
          alt={`Foto ${profile.name}`}
          className="h-full w-full object-cover"
        />
      </div>

      {profile.photo.candid.length > 0 && (
        <div className="mt-2 grid grid-cols-2 gap-2">
          {profile.photo.candid.map((src) => (
            <div key={src} className="aspect-square overflow-hidden rounded-md bg-bg-raised">
              <img
                src={src}
                alt={`Momen candid ${profile.name}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}
