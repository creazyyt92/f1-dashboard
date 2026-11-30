export const instant = false;
import Link from "next/link";


type Race = {
  round: string;
  raceName: string;
  date: string;
  Circuit: {
    circuitName: string;
    Location: {
      country: string;
    };
  };
};

type ApiResponse = {
  MRData: {
    RaceTable: {
      Races: Race[];
    };
  };
};

export default async function CalendrierPage() {
  const response = await fetch(
  "https://api.jolpi.ca/ergast/f1/current/races.json",
  {
    headers: {
      "User-Agent": "F1Dashboard/1.0.0",
    },
  }
);


  const data: ApiResponse = await response.json();
  const races = data.MRData.RaceTable.Races;

  return (
    <main>
      <h1>Calendrier F1</h1>

      <ul>
        {races.map((race) => (
          <li key={race.round}>
            {race.round}. {race.raceName} — {race.Circuit.Location.country} — {race.date}{" "}
            <Link href={`/course/${race.round}`}>Voir le classement</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
