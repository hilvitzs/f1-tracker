import { PrismaClient } from '../generated/prisma'
import { PrismaPg } from '@prisma/adapter-pg'
import dotenv from 'dotenv'

dotenv.config()

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})

const prisma = new PrismaClient({ adapter })

const BASE_URL = 'https://api.jolpi.ca/ergast/f1/2026'

async function fetchDrivers() {
  const res = await fetch(`${BASE_URL}/drivers.json?limit=100`)
  const data = await res.json() as any
  return data.MRData.DriverTable.Drivers
}

async function seedDrivers() {
  const drivers = await fetchDrivers()

  for (const driver of drivers) {
    await prisma.driver.upsert({
      where: { externalId: driver.driverId },
      update: {},
      create: {
        externalId: driver.driverId,
        code: driver.code ?? 'UNK',
        firstName: driver.givenName,
        lastName: driver.familyName,
        nationality: driver.nationality ?? 'Unknown',
        dateOfBirth: driver.dateOfBirth ? new Date(driver.dateOfBirth) : new Date('1900-01-01'),
        number: driver.permanentNumber ? parseInt(driver.permanentNumber) : null,
      },
    })
  }

  console.log(`Seeded ${drivers.length} drivers`)
}

async function fetchConstructors() {
  const res = await fetch(`${BASE_URL}/constructors.json?limit=100`)
  const data = await res.json() as any
  return data.MRData.ConstructorTable.Constructors
}

async function seedConstructors() {
  const constructors = await fetchConstructors()

  for (const constructor of constructors) {
    await prisma.constructor.upsert({
      where: { externalId: constructor.constructorId},
      update: {},
      create: {
        externalId: constructor.constructorId,
        name: constructor.name,
        nationality: constructor.nationality ?? 'Unknown',
      },
    })
  }

  console.log(`Seeded ${constructors.length} constructors`)
}

async function fetchCircuits() {
  const res = await fetch(`${BASE_URL}/circuits.json?limit=100`)
  const data = await res.json() as any
  return data.MRData.CircuitTable.Circuits
}

async function seedCircuits() {
  const circuits = await fetchCircuits()

  for (const circuit of circuits) {
    await prisma.circuit.upsert({
      where: { externalId: circuit.circuitId },
      update: {},
      create: {
        externalId: circuit.circuitId,
        name: circuit.circuitName,
        locality: circuit.Location.locality,
        country: circuit.Location.country,
        lat: parseFloat(circuit.Location.lat),
        lng: parseFloat(circuit.Location.long)
      }
    })
  }

  console.log(`Seeded ${circuits.length} circuits`)
}

async function fetchRaces() {
  const res = await fetch(`${BASE_URL}/races.json`)
  const data = await res.json() as any
  return data.MRData.RaceTable.Races
}

async function seedRaces() {
  const races = await fetchRaces()

  for (const race of races) {
    const circuit = await prisma.circuit.findUnique({
      where: { externalId: race.Circuit.circuitId }
    })

    if (!circuit) {
      console.warn(`Circuit not found for ${race.raceName}, skipping`)
      continue
    }

    await prisma.race.upsert({
      where: { externalId: `${race.season}-${race.round}`},
      update: {},
      create: {
        externalId: `${race.season}-${race.round}`,
        season: race.season,
        round: race.round,
        name: race.raceName,
        date: new Date(race.date),
        circuitId: circuit.id,
      }
    })
  }

  console.log(`Seeded ${races.length} races`)
}

async function fetchResults() {
  const res = await fetch(`${BASE_URL}/results.json?limit=1000`)
  const data = await res.json() as any
  return data.MRData.RaceTable.Races
}

async function seedResults() {
  const races = await fetchResults()

  for (const race of races) {
    const dbRace = await prisma.race.findUnique({
      where: { externalId: `${race.season}-${race.round}`}
    })

    if (!dbRace) {
      console.warn(`Race not found for round ${race.round}, skipping`)
      continue
    }

    for (const result of race.Results) {
      const dbDriver = await prisma.driver.findUnique({
        where: { externalId: result.Driver.driverId}
      })

      const dbConstructor = await prisma.constructor.findUnique({
        where: {externalId: result.Constructor.constructorId }
      })

      if (!dbDriver || !dbConstructor) {
        console.warn(`Driver or constructor not found for ${result.Driver.givenName} ${result.Driver.familyName}, skipping`)
        continue
      }

      await prisma.result.upsert({
        where: { raceId_driverId: { raceId: dbRace.id, driverId: dbDriver.id } },
        update: {},
        create: {
          raceId: dbRace.id,
          driverId: dbDriver.id,
          constructorId: dbConstructor.id,
          grid: parseInt(result.grid),
          position: result.position ? parseInt(result.position) : null,
          positionText: result.positionText,
          points: parseInt(result.points),
          status: result.status,
          fastestLapTime: result.FastestLap ? result.FastestLap.Time.time : null,
        }
      })
    }
  }

        console.log(`Seeded results`)
}

async function main() {
  await seedDrivers()
  await seedConstructors()
  await seedCircuits()
  await seedRaces()
  await seedResults()
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })