export const instant = false;

type Driver = {
  driverId: string;
  permanentNumber?: string;
  code?: string;
  givenName: string;
  familyName: string;
  dateOfBirth: string;
  nationality: string;
};

type DriverStanding = {
  points: string;
  position: string;
  Driver: {
    driverId: string;
  };
  Constructors: {
    name: string;
  }[];
};

type DriverApi = {
  MRData: {
    DriverTable: {
      Drivers: Driver[];
    };
  };
};

type StandingsApi = {
  MRData: {
    StandingsTable: {
      StandingsLists: {
        DriverStandings: DriverStanding[];
      }[];
    };
  };
};

export default async function PilotePage({
  params,
}: {
  params: Promise<{ driverId: string }>;
}) {
  const { driverId } = await params;
  const options = {
    headers: { "User-Agent": "F1Dashboard/1.0.0" },
    next: {
      revalidate: 3600,
    },
  };

  const [driverResponse, standingsResponse] = await Promise.all([
    fetch(`https://api.jolpi.ca/ergast/f1/drivers/${driverId}.json`, options),
    fetch(
      "https://api.jolpi.ca/ergast/f1/current/driverstandings.json",
      options
    ),
  ]);

  if (!driverResponse.ok || !standingsResponse.ok) {
    throw new Error(
      `Erreur API : pilote ${driverResponse.status}, classement ${standingsResponse.status}.`
    );
  }

  const driverData: DriverApi = await driverResponse.json();
  const standingsData: StandingsApi = await standingsResponse.json();

  const driver = driverData.MRData.DriverTable.Drivers[0];
  const standings = standingsData.MRData.StandingsTable.StandingsLists.flatMap(
    (list) => list.DriverStandings
  );
  const standing = standings.find(
    (item) => item.Driver.driverId === driverId
  );

  if (!driver) {
    return <main><p>Pilote introuvable.</p></main>;
  }

  const teams = standing?.Constructors.map((constructor) => constructor.name);

  return (
    <main>
      <h1>
        {driver.givenName} {driver.familyName}
      </h1>

      <p>Nationalité : {driver.nationality}</p>
      <p>Numéro : {driver.permanentNumber ?? "Non indiqué"}</p>
      <p>Position cette saison : {standing?.position ?? "Pas encore classé"}</p>
      <p>Points cette saison : {standing?.points ?? "0"}</p>
      <p>Écurie(s) : {teams?.join(", ") ?? "Pas encore indiquée"}</p>
    </main>
  );
}
