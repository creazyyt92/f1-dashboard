import Link from "next/link";
export const instant = false;

type DriverStanding = {
  position: string;
  points: string;
  Driver: {
    driverId: string;
    givenName: string;
    familyName: string;
  };
};

type ApiResponse = {
  MRData: {
    StandingsTable: {
      StandingsLists: {
        DriverStandings: DriverStanding[];
      }[];
    };
  };
};

export default async function ClassementPage() {
  const response = await fetch(
    "https://api.jolpi.ca/ergast/f1/current/driverstandings.json",
    {
    headers: {
    "User-Agent": "F1Dashboard/1.0.0",
  },
  next: {
    revalidate: 3600,
  },
}
  );

  if (!response.ok) {
    throw new Error("Impossible de récupérer le classement.");
  }

  const data: ApiResponse = await response.json();
  const standings =
    data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings ?? [];

  return (
    <main>
      <h1>Classement des pilotes</h1>

      <ol>
        {standings.map((standing) => (
          <Link key={standing.Driver.driverId} href={`/pilote/${standing.Driver.driverId}`}>
            {standing.Driver.givenName} {standing.Driver.familyName}
            <br />
          </Link>
        ))}
      </ol>
    </main>
  );
}
