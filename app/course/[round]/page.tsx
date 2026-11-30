export const instant = false;
import Link from "next/link";

type RaceResult = {
  position: string;
  points: string;
  status: string;
  Driver: {
    driverId: string;
    givenName: string;
    familyName: string;
  };
  Constructor: {
    name: string;
  };
};

type ApiResponse = {
  MRData: {
    RaceTable: {
      Races: {
        raceName: string;
        Results: RaceResult[];
      }[];
    };
  };
};

export default async function CoursePage({
  params,
}: {
  params: Promise<{ round: string }>;
}) {
  const { round } = await params;

  const response = await fetch(
    `https://api.jolpi.ca/ergast/f1/current/${round}/results.json`,
    {
      headers: {
        "User-Agent": "F1Dashboard/1.0.0",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`L'API a répondu avec le statut ${response.status}.`);
  }

  const data: ApiResponse = await response.json();
  const race = data.MRData.RaceTable.Races[0];
  const results = race?.Results ?? [];

  return (
    <main>
      <h1>{race?.raceName ?? `Classement de la manche ${round}`}</h1>

      {results.length === 0 ? (
        <p>Les résultats de cette course ne sont pas encore disponibles.</p>
      ) : (
        <ol>
          {results.map((result) => (
            <li key={result.Driver.driverId}>
                {result.position}.{" "}
                <Link href={`/pilote/${result.Driver.driverId}`}>
                    {result.Driver.givenName} {result.Driver.familyName}
                </Link>{" "}
  —             {result.Constructor.name} — {result.points} points — {result.status}
            </li>

          ))}
        </ol>
      )}
    </main>
  );
}
