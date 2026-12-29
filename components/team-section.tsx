"use client";

import { team, teamProfiles } from "@/data/team";
import { useLanguage } from "@/components/language-provider";

export function TeamSection() {
  const { language } = useLanguage();
  const bm = language === "bm";

  return (
    <section className="team-section">
      <div className="w">
        <h2>{bm ? "Pasukan " : "Our "}<span className="ser mk">{bm ? "Kami" : "Team"}</span></h2>
        <p className="team-intro">{bm
          ? "Satu pasukan, pelbagai kepakaran. Kami merealisasikan setiap majlis dengan sentuhan profesional, daripada perancangan hingga pelaksanaan."
          : "One team, many skills. We bring every event to life with a professional touch, from planning to execution."}</p>
        <div className="tm">
          {team.map((member, index) => (
            <article className="mb" key={member.role}>
              <span className="team-role-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="role-content">
                <h3>{bm ? member.role : member.roleEn}</h3>
                <p className="bio">{bm ? member.description : member.descriptionEn}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="team-profiles" aria-label="Profil emcee dari Linktree Senang Planners">
          {teamProfiles.map((profile) => (
            <a className="team-profile" href={profile.url} key={profile.name} target="_blank" rel="noopener noreferrer">
              <div>
                <h3>{profile.name}</h3>
                <span>TikTok {profile.handle}</span>
              </div>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
