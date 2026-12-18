import Navbar from "../components/Navbar";
import CompetitionTeams from "../components/CompetitionTeams";
import { TECH_TEAMS } from "../js/techTeams";

export default function TechTeamsPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0f] text-white">
      <div className="pointer-events-none fixed -top-40 -left-40 h-96 w-96 rounded-full bg-[#FD6E59]/20 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col">
        <Navbar />

        <section id="tech-teams" className="scroll-mt-24 px-6 pb-10 pt-10 md:px-16">
          <h1 className="text-center text-4xl font-extrabold tracking-wide sm:text-6xl">
            TECH <span className="text-[#FD6E59]">TEAMS</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-gray-400">
            Students driven by curiosity and innovation, building ambitious
            projects, learning from one another and pushing the boundaries of
            what's possible.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_TEAMS.map((team) => (
              <div
                key={team.name}
                className="rounded-xl bg-[#585A72]/50 p-6 shadow-md shadow-black/10 transition-all duration-200 hover:-translate-y-1 hover:bg-[#585A72]/70 hover:shadow-lg hover:shadow-black/25"
              >
                <h3 className="text-lg font-extrabold leading-snug text-white">{team.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">{team.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mx-6 border-t border-[#FD6E59]/40 md:mx-16" />

        {/* Separate section for the competition squads */}
        <CompetitionTeams showEmptyState />
      </div>
    </div>
  );
}
