import { prisma } from '../db/client';

export const resolvers = {
  Query: {
    races: async (_parent: any, args: { season: number }, context: any) => {
      return context.prisma.race.findMany({
        where: { season: args.season.toString() },
      });
    },
    race: async (_parent: any, args: { id: string }, context: any) => {
      return context.prisma.race.findUnique({
        where: { id: args.id },
      });
    },
    drivers: async (_parent: any, _args: {}, context: any) => {
      return context.prisma.driver.findMany();
    },
    driver: async (_parent: any, args: { id: string }, context: any) => {
      return context.prisma.driver.findUnique({
        where: { id: args.id },
      });
    },
    constructors: async (_parent: any, _args: {}, context: any) => {
      return context.prisma.constructor.findMany();
    },
    constructor: async (_parent: any, args: { id: string }, context: any) => {
      return context.prisma.constructor.findUnique({
        where: { id: args.id },
      });
    },
    lapTimes: async (_parent: any, args: { raceId: string }, context: any) => {
      return context.prisma.lapTime.findMany({
        where: { raceId: args.raceId },
      });
    },
    driverStandings: async (
      _parent: any,
      args: { season: number },
      context: any,
    ) => {
      return context.prisma.driverStanding.findMany({
        where: { season: args.season },
      });
    },
    constructorStandings: async (
      _parent: any,
      args: { season: number },
      context: any,
    ) => {
      return context.prisma.constructorStanding.findMany({
        where: { season: args.season },
      });
    },
  },
  Race: {
    circuit: async (parent: any, _args: {}, context: any) => {
      return context.prisma.circuit.findUnique({
        where: { id: parent.circuitId },
      });
    },
    results: async (parent: any, _args: {}, context: any) => {
      return context.prisma.result.findMany({
        where: { raceId: parent.id },
      });
    },
    lapTimes: async (parent: any, _args: {}, context: any) => {
      return context.prisma.lapTime.findMany({
        where: { raceId: parent.id },
      });
    },
  },
  Driver: {
    results: async (parent: any, _args: {}, context: any) => {
      return context.prisma.result.findMany({
        where: { driverId: parent.id },
      });
    },
  },
  Constructor: {
    results: async (parent: any, _args: {}, context: any) => {
      return context.prisma.result.findMany({
        where: { constructorId: parent.id },
      });
    },
  },
  Result: {
    driver: async (parent: any, _args: {}, context: any) => {
      return context.prisma.driver.findUnique({
        where: { id: parent.driverId },
      });
    },
    constructor: async (parent: any, _args: {}, context: any) => {
      return context.prisma.constructor.findUnique({
        where: { id: parent.constructorId },
      });
    },
    race: async (parent: any, _args: {}, context: any) => {
      return context.prisma.race.findUnique({
        where: { id: parent.raceId },
      });
    },
  },
  LapTime: {
    driver: async (parent: any, _args: {}, context: any) => {
      return context.prisma.driver.findUnique({
        where: { id: parent.driverId },
      });
    },
    race: async (parent: any, _args: {}, context: any) => {
      return context.prisma.race.findUnique({
        where: { id: parent.raceId },
      });
    },
  },
  DriverStanding: {
    driver: async (parent: any, _args: {}, context: any) => {
      return context.prisma.driver.findUnique({
        where: { id: parent.driverId },
      });
    },
  },
  ConstructorStanding: {
    constructor: async (parent: any, _args: {}, context: any) => {
      return context.prisma.constructor.findUnique({
        where: { id: parent.constructorId },
      });
    },
  },
};
