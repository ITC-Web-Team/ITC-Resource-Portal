import { useEffect, useState } from "react";
import { ArrowRight, Trophy } from "lucide-react";
import { fetchCompetitionTeams } from "../js/teamsApi";

/**
 * Competition teams grid. Used on the landing page (compact) and the
 * tech teams page. Renders nothing on the landing page if the API fails.
 */
export default function CompetitionTeams({ id = "competition-teams", showEmptyState = false }) {
  const [teams, setTeams] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    let cancelled = false;
    fetchCompetitionTeams()
      .then((data) => {
        if (!cancelled) {
          setTeams(Array.isArray(data) ? data : []);
          setStatus("ready");
        }
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  if (!showEmptyState && (status !== "ready" || teams.length === 0)) return null;

  return (
    <section id={id} className="scroll-mt-24 px-6 py-20 md:px-16">
      <h2 className="text-center text-3xl font-extrabold tracking-wide sm:text-5xl">
        COMPETITION <span className="text-[#FD6E59]">TEAMS</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-gray-400">
        Year-round squads on national and international circuits, backed by ITC
        with resources, registration and travel funding.
      </p>

      {status === "loading" && (
        <p className="mt-10 text-center text-sm text-gray-400">Loading teams...</p>
      )}
      {status === "error" && (
        <p className="mt-10 text-center text-sm text-red-400">
          Couldn't load competition teams. Please try again later.
        </p>
      )}
      {status === "ready" && teams.length === 0 && (
        <p className="mt-10 text-center text-sm text-gray-400">No competition teams yet.</p>
      )}

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {teams.map((team) => (
          <div
            key={team.id}
            className="flex flex-col rounded-xl bg-[#585A72]/50 p-6 shadow-md shadow-black/10 transition-all duration-200 hover:-translate-y-1 hover:bg-[#585A72]/70 hover:shadow-lg hover:shadow-black/25"
          >
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#FD6E59]/20 text-[#FD6E59]">
              {team.logo_url ? (
                <img src={team.logo_url} alt="" className="h-full w-full object-cover" />
              ) : (
                <Trophy size={22} />
              )}
            </div>
            <h3 className="mt-4 text-lg font-extrabold leading-snug text-white">
              {team.name}
            </h3>
            <p className="mt-2 text-sm font-semibold text-[#FC9D44]">{team.focus}</p>
            {team.description && (
              <p className="mt-2 text-sm leading-relaxed text-gray-300">{team.description}</p>
            )}
            <p className="mt-auto pt-4 text-xs text-gray-400">
              Recruitment by{" "}
              <span className="font-semibold text-gray-200">{team.recruitment_club}</span>
            </p>
            {team.is_recruiting && team.application_url && (
              <a
                href={team.application_url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#FD6E59] hover:underline"
              >
                APPLY <ArrowRight size={12} strokeWidth={3} />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
