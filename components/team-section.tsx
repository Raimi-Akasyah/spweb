"use client";

import { team, teamProfiles } from "@/data/team";
import { useLanguage } from "@/components/language-provider";

export function TeamSection() {
  const { language } = useLanguage();
  const bm = language === "bm";

  return (
    <section className="team-section">
      <div className="w">
        <h2>{bm ? "Pasukan " : "Our "}<span className="ser mk">{bm ? "Acara Kami" : "Event Team"}</span></h2>
        <p className="team-intro">{bm
          ? "Event Planner, Event Coordinator, pengacara, Floor Manager, kru dan audioman menyelaras acara anda dari persediaan hingga acara tamat."
          : "Our event planners, coordinators, emcees, floor managers, crew and audio technicians coordinate your event from preparation through to completion."}</p>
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
