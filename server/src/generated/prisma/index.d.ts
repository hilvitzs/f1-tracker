
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Driver
 * 
 */
export type Driver = $Result.DefaultSelection<Prisma.$DriverPayload>
/**
 * Model Constructor
 * 
 */
export type Constructor = $Result.DefaultSelection<Prisma.$ConstructorPayload>
/**
 * Model Circuit
 * 
 */
export type Circuit = $Result.DefaultSelection<Prisma.$CircuitPayload>
/**
 * Model Race
 * 
 */
export type Race = $Result.DefaultSelection<Prisma.$RacePayload>
/**
 * Model Result
 * 
 */
export type Result = $Result.DefaultSelection<Prisma.$ResultPayload>
/**
 * Model LapTime
 * 
 */
export type LapTime = $Result.DefaultSelection<Prisma.$LapTimePayload>
/**
 * Model DriverStanding
 * 
 */
export type DriverStanding = $Result.DefaultSelection<Prisma.$DriverStandingPayload>
/**
 * Model ConstructorStanding
 * 
 */
export type ConstructorStanding = $Result.DefaultSelection<Prisma.$ConstructorStandingPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Drivers
 * const drivers = await prisma.driver.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Drivers
   * const drivers = await prisma.driver.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.driver`: Exposes CRUD operations for the **Driver** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Drivers
    * const drivers = await prisma.driver.findMany()
    * ```
    */
  get driver(): Prisma.DriverDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.["constructor"]`: Exposes CRUD operations for the **Constructor** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Constructors
    * const constructors = await prisma.["constructor"].findMany()
    * ```
    */
  get ["constructor"](): Prisma.ConstructorDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.circuit`: Exposes CRUD operations for the **Circuit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Circuits
    * const circuits = await prisma.circuit.findMany()
    * ```
    */
  get circuit(): Prisma.CircuitDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.race`: Exposes CRUD operations for the **Race** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Races
    * const races = await prisma.race.findMany()
    * ```
    */
  get race(): Prisma.RaceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.result`: Exposes CRUD operations for the **Result** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Results
    * const results = await prisma.result.findMany()
    * ```
    */
  get result(): Prisma.ResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.lapTime`: Exposes CRUD operations for the **LapTime** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LapTimes
    * const lapTimes = await prisma.lapTime.findMany()
    * ```
    */
  get lapTime(): Prisma.LapTimeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.driverStanding`: Exposes CRUD operations for the **DriverStanding** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DriverStandings
    * const driverStandings = await prisma.driverStanding.findMany()
    * ```
    */
  get driverStanding(): Prisma.DriverStandingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.constructorStanding`: Exposes CRUD operations for the **ConstructorStanding** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ConstructorStandings
    * const constructorStandings = await prisma.constructorStanding.findMany()
    * ```
    */
  get constructorStanding(): Prisma.ConstructorStandingDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.6.0
   * Query Engine version: 75cbdc1eb7150937890ad5465d861175c6624711
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Driver: 'Driver',
    Constructor: 'Constructor',
    Circuit: 'Circuit',
    Race: 'Race',
    Result: 'Result',
    LapTime: 'LapTime',
    DriverStanding: 'DriverStanding',
    ConstructorStanding: 'ConstructorStanding'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "driver" | "constructor" | "circuit" | "race" | "result" | "lapTime" | "driverStanding" | "constructorStanding"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Driver: {
        payload: Prisma.$DriverPayload<ExtArgs>
        fields: Prisma.DriverFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DriverFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DriverFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          findFirst: {
            args: Prisma.DriverFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DriverFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          findMany: {
            args: Prisma.DriverFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>[]
          }
          create: {
            args: Prisma.DriverCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          createMany: {
            args: Prisma.DriverCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DriverCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>[]
          }
          delete: {
            args: Prisma.DriverDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          update: {
            args: Prisma.DriverUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          deleteMany: {
            args: Prisma.DriverDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DriverUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DriverUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>[]
          }
          upsert: {
            args: Prisma.DriverUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverPayload>
          }
          aggregate: {
            args: Prisma.DriverAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDriver>
          }
          groupBy: {
            args: Prisma.DriverGroupByArgs<ExtArgs>
            result: $Utils.Optional<DriverGroupByOutputType>[]
          }
          count: {
            args: Prisma.DriverCountArgs<ExtArgs>
            result: $Utils.Optional<DriverCountAggregateOutputType> | number
          }
        }
      }
      Constructor: {
        payload: Prisma.$ConstructorPayload<ExtArgs>
        fields: Prisma.ConstructorFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConstructorFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConstructorFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>
          }
          findFirst: {
            args: Prisma.ConstructorFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConstructorFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>
          }
          findMany: {
            args: Prisma.ConstructorFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>[]
          }
          create: {
            args: Prisma.ConstructorCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>
          }
          createMany: {
            args: Prisma.ConstructorCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConstructorCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>[]
          }
          delete: {
            args: Prisma.ConstructorDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>
          }
          update: {
            args: Prisma.ConstructorUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>
          }
          deleteMany: {
            args: Prisma.ConstructorDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConstructorUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConstructorUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>[]
          }
          upsert: {
            args: Prisma.ConstructorUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorPayload>
          }
          aggregate: {
            args: Prisma.ConstructorAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConstructor>
          }
          groupBy: {
            args: Prisma.ConstructorGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConstructorGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConstructorCountArgs<ExtArgs>
            result: $Utils.Optional<ConstructorCountAggregateOutputType> | number
          }
        }
      }
      Circuit: {
        payload: Prisma.$CircuitPayload<ExtArgs>
        fields: Prisma.CircuitFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CircuitFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CircuitFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>
          }
          findFirst: {
            args: Prisma.CircuitFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CircuitFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>
          }
          findMany: {
            args: Prisma.CircuitFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>[]
          }
          create: {
            args: Prisma.CircuitCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>
          }
          createMany: {
            args: Prisma.CircuitCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CircuitCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>[]
          }
          delete: {
            args: Prisma.CircuitDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>
          }
          update: {
            args: Prisma.CircuitUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>
          }
          deleteMany: {
            args: Prisma.CircuitDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CircuitUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CircuitUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>[]
          }
          upsert: {
            args: Prisma.CircuitUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CircuitPayload>
          }
          aggregate: {
            args: Prisma.CircuitAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCircuit>
          }
          groupBy: {
            args: Prisma.CircuitGroupByArgs<ExtArgs>
            result: $Utils.Optional<CircuitGroupByOutputType>[]
          }
          count: {
            args: Prisma.CircuitCountArgs<ExtArgs>
            result: $Utils.Optional<CircuitCountAggregateOutputType> | number
          }
        }
      }
      Race: {
        payload: Prisma.$RacePayload<ExtArgs>
        fields: Prisma.RaceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RaceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RaceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          findFirst: {
            args: Prisma.RaceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RaceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          findMany: {
            args: Prisma.RaceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>[]
          }
          create: {
            args: Prisma.RaceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          createMany: {
            args: Prisma.RaceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RaceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>[]
          }
          delete: {
            args: Prisma.RaceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          update: {
            args: Prisma.RaceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          deleteMany: {
            args: Prisma.RaceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RaceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RaceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>[]
          }
          upsert: {
            args: Prisma.RaceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RacePayload>
          }
          aggregate: {
            args: Prisma.RaceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRace>
          }
          groupBy: {
            args: Prisma.RaceGroupByArgs<ExtArgs>
            result: $Utils.Optional<RaceGroupByOutputType>[]
          }
          count: {
            args: Prisma.RaceCountArgs<ExtArgs>
            result: $Utils.Optional<RaceCountAggregateOutputType> | number
          }
        }
      }
      Result: {
        payload: Prisma.$ResultPayload<ExtArgs>
        fields: Prisma.ResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>
          }
          findFirst: {
            args: Prisma.ResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>
          }
          findMany: {
            args: Prisma.ResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>[]
          }
          create: {
            args: Prisma.ResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>
          }
          createMany: {
            args: Prisma.ResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>[]
          }
          delete: {
            args: Prisma.ResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>
          }
          update: {
            args: Prisma.ResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>
          }
          deleteMany: {
            args: Prisma.ResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>[]
          }
          upsert: {
            args: Prisma.ResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ResultPayload>
          }
          aggregate: {
            args: Prisma.ResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateResult>
          }
          groupBy: {
            args: Prisma.ResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<ResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.ResultCountArgs<ExtArgs>
            result: $Utils.Optional<ResultCountAggregateOutputType> | number
          }
        }
      }
      LapTime: {
        payload: Prisma.$LapTimePayload<ExtArgs>
        fields: Prisma.LapTimeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LapTimeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LapTimeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>
          }
          findFirst: {
            args: Prisma.LapTimeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LapTimeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>
          }
          findMany: {
            args: Prisma.LapTimeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>[]
          }
          create: {
            args: Prisma.LapTimeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>
          }
          createMany: {
            args: Prisma.LapTimeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LapTimeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>[]
          }
          delete: {
            args: Prisma.LapTimeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>
          }
          update: {
            args: Prisma.LapTimeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>
          }
          deleteMany: {
            args: Prisma.LapTimeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LapTimeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LapTimeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>[]
          }
          upsert: {
            args: Prisma.LapTimeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LapTimePayload>
          }
          aggregate: {
            args: Prisma.LapTimeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLapTime>
          }
          groupBy: {
            args: Prisma.LapTimeGroupByArgs<ExtArgs>
            result: $Utils.Optional<LapTimeGroupByOutputType>[]
          }
          count: {
            args: Prisma.LapTimeCountArgs<ExtArgs>
            result: $Utils.Optional<LapTimeCountAggregateOutputType> | number
          }
        }
      }
      DriverStanding: {
        payload: Prisma.$DriverStandingPayload<ExtArgs>
        fields: Prisma.DriverStandingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DriverStandingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DriverStandingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>
          }
          findFirst: {
            args: Prisma.DriverStandingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DriverStandingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>
          }
          findMany: {
            args: Prisma.DriverStandingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>[]
          }
          create: {
            args: Prisma.DriverStandingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>
          }
          createMany: {
            args: Prisma.DriverStandingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DriverStandingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>[]
          }
          delete: {
            args: Prisma.DriverStandingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>
          }
          update: {
            args: Prisma.DriverStandingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>
          }
          deleteMany: {
            args: Prisma.DriverStandingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DriverStandingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DriverStandingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>[]
          }
          upsert: {
            args: Prisma.DriverStandingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DriverStandingPayload>
          }
          aggregate: {
            args: Prisma.DriverStandingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDriverStanding>
          }
          groupBy: {
            args: Prisma.DriverStandingGroupByArgs<ExtArgs>
            result: $Utils.Optional<DriverStandingGroupByOutputType>[]
          }
          count: {
            args: Prisma.DriverStandingCountArgs<ExtArgs>
            result: $Utils.Optional<DriverStandingCountAggregateOutputType> | number
          }
        }
      }
      ConstructorStanding: {
        payload: Prisma.$ConstructorStandingPayload<ExtArgs>
        fields: Prisma.ConstructorStandingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ConstructorStandingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ConstructorStandingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>
          }
          findFirst: {
            args: Prisma.ConstructorStandingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ConstructorStandingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>
          }
          findMany: {
            args: Prisma.ConstructorStandingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>[]
          }
          create: {
            args: Prisma.ConstructorStandingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>
          }
          createMany: {
            args: Prisma.ConstructorStandingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ConstructorStandingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>[]
          }
          delete: {
            args: Prisma.ConstructorStandingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>
          }
          update: {
            args: Prisma.ConstructorStandingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>
          }
          deleteMany: {
            args: Prisma.ConstructorStandingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ConstructorStandingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ConstructorStandingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>[]
          }
          upsert: {
            args: Prisma.ConstructorStandingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ConstructorStandingPayload>
          }
          aggregate: {
            args: Prisma.ConstructorStandingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateConstructorStanding>
          }
          groupBy: {
            args: Prisma.ConstructorStandingGroupByArgs<ExtArgs>
            result: $Utils.Optional<ConstructorStandingGroupByOutputType>[]
          }
          count: {
            args: Prisma.ConstructorStandingCountArgs<ExtArgs>
            result: $Utils.Optional<ConstructorStandingCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    driver?: DriverOmit
    constructor?: ConstructorOmit
    circuit?: CircuitOmit
    race?: RaceOmit
    result?: ResultOmit
    lapTime?: LapTimeOmit
    driverStanding?: DriverStandingOmit
    constructorStanding?: ConstructorStandingOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type DriverCountOutputType
   */

  export type DriverCountOutputType = {
    results: number
    lapTimes: number
    standings: number
  }

  export type DriverCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | DriverCountOutputTypeCountResultsArgs
    lapTimes?: boolean | DriverCountOutputTypeCountLapTimesArgs
    standings?: boolean | DriverCountOutputTypeCountStandingsArgs
  }

  // Custom InputTypes
  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverCountOutputType
     */
    select?: DriverCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResultWhereInput
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountLapTimesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LapTimeWhereInput
  }

  /**
   * DriverCountOutputType without action
   */
  export type DriverCountOutputTypeCountStandingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DriverStandingWhereInput
  }


  /**
   * Count Type ConstructorCountOutputType
   */

  export type ConstructorCountOutputType = {
    results: number
    constructorStandings: number
  }

  export type ConstructorCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | ConstructorCountOutputTypeCountResultsArgs
    constructorStandings?: boolean | ConstructorCountOutputTypeCountConstructorStandingsArgs
  }

  // Custom InputTypes
  /**
   * ConstructorCountOutputType without action
   */
  export type ConstructorCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorCountOutputType
     */
    select?: ConstructorCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ConstructorCountOutputType without action
   */
  export type ConstructorCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResultWhereInput
  }

  /**
   * ConstructorCountOutputType without action
   */
  export type ConstructorCountOutputTypeCountConstructorStandingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConstructorStandingWhereInput
  }


  /**
   * Count Type CircuitCountOutputType
   */

  export type CircuitCountOutputType = {
    races: number
  }

  export type CircuitCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    races?: boolean | CircuitCountOutputTypeCountRacesArgs
  }

  // Custom InputTypes
  /**
   * CircuitCountOutputType without action
   */
  export type CircuitCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CircuitCountOutputType
     */
    select?: CircuitCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CircuitCountOutputType without action
   */
  export type CircuitCountOutputTypeCountRacesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceWhereInput
  }


  /**
   * Count Type RaceCountOutputType
   */

  export type RaceCountOutputType = {
    results: number
    lapTimes: number
  }

  export type RaceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | RaceCountOutputTypeCountResultsArgs
    lapTimes?: boolean | RaceCountOutputTypeCountLapTimesArgs
  }

  // Custom InputTypes
  /**
   * RaceCountOutputType without action
   */
  export type RaceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RaceCountOutputType
     */
    select?: RaceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RaceCountOutputType without action
   */
  export type RaceCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResultWhereInput
  }

  /**
   * RaceCountOutputType without action
   */
  export type RaceCountOutputTypeCountLapTimesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LapTimeWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Driver
   */

  export type AggregateDriver = {
    _count: DriverCountAggregateOutputType | null
    _avg: DriverAvgAggregateOutputType | null
    _sum: DriverSumAggregateOutputType | null
    _min: DriverMinAggregateOutputType | null
    _max: DriverMaxAggregateOutputType | null
  }

  export type DriverAvgAggregateOutputType = {
    number: number | null
  }

  export type DriverSumAggregateOutputType = {
    number: number | null
  }

  export type DriverMinAggregateOutputType = {
    id: string | null
    externalId: string | null
    code: string | null
    firstName: string | null
    lastName: string | null
    nationality: string | null
    dateOfBirth: Date | null
    number: number | null
  }

  export type DriverMaxAggregateOutputType = {
    id: string | null
    externalId: string | null
    code: string | null
    firstName: string | null
    lastName: string | null
    nationality: string | null
    dateOfBirth: Date | null
    number: number | null
  }

  export type DriverCountAggregateOutputType = {
    id: number
    externalId: number
    code: number
    firstName: number
    lastName: number
    nationality: number
    dateOfBirth: number
    number: number
    _all: number
  }


  export type DriverAvgAggregateInputType = {
    number?: true
  }

  export type DriverSumAggregateInputType = {
    number?: true
  }

  export type DriverMinAggregateInputType = {
    id?: true
    externalId?: true
    code?: true
    firstName?: true
    lastName?: true
    nationality?: true
    dateOfBirth?: true
    number?: true
  }

  export type DriverMaxAggregateInputType = {
    id?: true
    externalId?: true
    code?: true
    firstName?: true
    lastName?: true
    nationality?: true
    dateOfBirth?: true
    number?: true
  }

  export type DriverCountAggregateInputType = {
    id?: true
    externalId?: true
    code?: true
    firstName?: true
    lastName?: true
    nationality?: true
    dateOfBirth?: true
    number?: true
    _all?: true
  }

  export type DriverAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Driver to aggregate.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Drivers
    **/
    _count?: true | DriverCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DriverAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DriverSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DriverMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DriverMaxAggregateInputType
  }

  export type GetDriverAggregateType<T extends DriverAggregateArgs> = {
        [P in keyof T & keyof AggregateDriver]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDriver[P]>
      : GetScalarType<T[P], AggregateDriver[P]>
  }




  export type DriverGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DriverWhereInput
    orderBy?: DriverOrderByWithAggregationInput | DriverOrderByWithAggregationInput[]
    by: DriverScalarFieldEnum[] | DriverScalarFieldEnum
    having?: DriverScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DriverCountAggregateInputType | true
    _avg?: DriverAvgAggregateInputType
    _sum?: DriverSumAggregateInputType
    _min?: DriverMinAggregateInputType
    _max?: DriverMaxAggregateInputType
  }

  export type DriverGroupByOutputType = {
    id: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date
    number: number | null
    _count: DriverCountAggregateOutputType | null
    _avg: DriverAvgAggregateOutputType | null
    _sum: DriverSumAggregateOutputType | null
    _min: DriverMinAggregateOutputType | null
    _max: DriverMaxAggregateOutputType | null
  }

  type GetDriverGroupByPayload<T extends DriverGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DriverGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DriverGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DriverGroupByOutputType[P]>
            : GetScalarType<T[P], DriverGroupByOutputType[P]>
        }
      >
    >


  export type DriverSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    code?: boolean
    firstName?: boolean
    lastName?: boolean
    nationality?: boolean
    dateOfBirth?: boolean
    number?: boolean
    results?: boolean | Driver$resultsArgs<ExtArgs>
    lapTimes?: boolean | Driver$lapTimesArgs<ExtArgs>
    standings?: boolean | Driver$standingsArgs<ExtArgs>
    _count?: boolean | DriverCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["driver"]>

  export type DriverSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    code?: boolean
    firstName?: boolean
    lastName?: boolean
    nationality?: boolean
    dateOfBirth?: boolean
    number?: boolean
  }, ExtArgs["result"]["driver"]>

  export type DriverSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    code?: boolean
    firstName?: boolean
    lastName?: boolean
    nationality?: boolean
    dateOfBirth?: boolean
    number?: boolean
  }, ExtArgs["result"]["driver"]>

  export type DriverSelectScalar = {
    id?: boolean
    externalId?: boolean
    code?: boolean
    firstName?: boolean
    lastName?: boolean
    nationality?: boolean
    dateOfBirth?: boolean
    number?: boolean
  }

  export type DriverOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "externalId" | "code" | "firstName" | "lastName" | "nationality" | "dateOfBirth" | "number", ExtArgs["result"]["driver"]>
  export type DriverInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | Driver$resultsArgs<ExtArgs>
    lapTimes?: boolean | Driver$lapTimesArgs<ExtArgs>
    standings?: boolean | Driver$standingsArgs<ExtArgs>
    _count?: boolean | DriverCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DriverIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type DriverIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $DriverPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Driver"
    objects: {
      results: Prisma.$ResultPayload<ExtArgs>[]
      lapTimes: Prisma.$LapTimePayload<ExtArgs>[]
      standings: Prisma.$DriverStandingPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalId: string
      code: string
      firstName: string
      lastName: string
      nationality: string
      dateOfBirth: Date
      number: number | null
    }, ExtArgs["result"]["driver"]>
    composites: {}
  }

  type DriverGetPayload<S extends boolean | null | undefined | DriverDefaultArgs> = $Result.GetResult<Prisma.$DriverPayload, S>

  type DriverCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DriverFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DriverCountAggregateInputType | true
    }

  export interface DriverDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Driver'], meta: { name: 'Driver' } }
    /**
     * Find zero or one Driver that matches the filter.
     * @param {DriverFindUniqueArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DriverFindUniqueArgs>(args: SelectSubset<T, DriverFindUniqueArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Driver that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DriverFindUniqueOrThrowArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DriverFindUniqueOrThrowArgs>(args: SelectSubset<T, DriverFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Driver that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverFindFirstArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DriverFindFirstArgs>(args?: SelectSubset<T, DriverFindFirstArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Driver that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverFindFirstOrThrowArgs} args - Arguments to find a Driver
     * @example
     * // Get one Driver
     * const driver = await prisma.driver.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DriverFindFirstOrThrowArgs>(args?: SelectSubset<T, DriverFindFirstOrThrowArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Drivers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Drivers
     * const drivers = await prisma.driver.findMany()
     * 
     * // Get first 10 Drivers
     * const drivers = await prisma.driver.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const driverWithIdOnly = await prisma.driver.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DriverFindManyArgs>(args?: SelectSubset<T, DriverFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Driver.
     * @param {DriverCreateArgs} args - Arguments to create a Driver.
     * @example
     * // Create one Driver
     * const Driver = await prisma.driver.create({
     *   data: {
     *     // ... data to create a Driver
     *   }
     * })
     * 
     */
    create<T extends DriverCreateArgs>(args: SelectSubset<T, DriverCreateArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Drivers.
     * @param {DriverCreateManyArgs} args - Arguments to create many Drivers.
     * @example
     * // Create many Drivers
     * const driver = await prisma.driver.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DriverCreateManyArgs>(args?: SelectSubset<T, DriverCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Drivers and returns the data saved in the database.
     * @param {DriverCreateManyAndReturnArgs} args - Arguments to create many Drivers.
     * @example
     * // Create many Drivers
     * const driver = await prisma.driver.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Drivers and only return the `id`
     * const driverWithIdOnly = await prisma.driver.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DriverCreateManyAndReturnArgs>(args?: SelectSubset<T, DriverCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Driver.
     * @param {DriverDeleteArgs} args - Arguments to delete one Driver.
     * @example
     * // Delete one Driver
     * const Driver = await prisma.driver.delete({
     *   where: {
     *     // ... filter to delete one Driver
     *   }
     * })
     * 
     */
    delete<T extends DriverDeleteArgs>(args: SelectSubset<T, DriverDeleteArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Driver.
     * @param {DriverUpdateArgs} args - Arguments to update one Driver.
     * @example
     * // Update one Driver
     * const driver = await prisma.driver.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DriverUpdateArgs>(args: SelectSubset<T, DriverUpdateArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Drivers.
     * @param {DriverDeleteManyArgs} args - Arguments to filter Drivers to delete.
     * @example
     * // Delete a few Drivers
     * const { count } = await prisma.driver.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DriverDeleteManyArgs>(args?: SelectSubset<T, DriverDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Drivers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Drivers
     * const driver = await prisma.driver.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DriverUpdateManyArgs>(args: SelectSubset<T, DriverUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Drivers and returns the data updated in the database.
     * @param {DriverUpdateManyAndReturnArgs} args - Arguments to update many Drivers.
     * @example
     * // Update many Drivers
     * const driver = await prisma.driver.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Drivers and only return the `id`
     * const driverWithIdOnly = await prisma.driver.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DriverUpdateManyAndReturnArgs>(args: SelectSubset<T, DriverUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Driver.
     * @param {DriverUpsertArgs} args - Arguments to update or create a Driver.
     * @example
     * // Update or create a Driver
     * const driver = await prisma.driver.upsert({
     *   create: {
     *     // ... data to create a Driver
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Driver we want to update
     *   }
     * })
     */
    upsert<T extends DriverUpsertArgs>(args: SelectSubset<T, DriverUpsertArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Drivers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverCountArgs} args - Arguments to filter Drivers to count.
     * @example
     * // Count the number of Drivers
     * const count = await prisma.driver.count({
     *   where: {
     *     // ... the filter for the Drivers we want to count
     *   }
     * })
    **/
    count<T extends DriverCountArgs>(
      args?: Subset<T, DriverCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DriverCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Driver.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DriverAggregateArgs>(args: Subset<T, DriverAggregateArgs>): Prisma.PrismaPromise<GetDriverAggregateType<T>>

    /**
     * Group by Driver.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DriverGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DriverGroupByArgs['orderBy'] }
        : { orderBy?: DriverGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DriverGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDriverGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Driver model
   */
  readonly fields: DriverFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Driver.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DriverClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    results<T extends Driver$resultsArgs<ExtArgs> = {}>(args?: Subset<T, Driver$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    lapTimes<T extends Driver$lapTimesArgs<ExtArgs> = {}>(args?: Subset<T, Driver$lapTimesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    standings<T extends Driver$standingsArgs<ExtArgs> = {}>(args?: Subset<T, Driver$standingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Driver model
   */
  interface DriverFieldRefs {
    readonly id: FieldRef<"Driver", 'String'>
    readonly externalId: FieldRef<"Driver", 'String'>
    readonly code: FieldRef<"Driver", 'String'>
    readonly firstName: FieldRef<"Driver", 'String'>
    readonly lastName: FieldRef<"Driver", 'String'>
    readonly nationality: FieldRef<"Driver", 'String'>
    readonly dateOfBirth: FieldRef<"Driver", 'DateTime'>
    readonly number: FieldRef<"Driver", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Driver findUnique
   */
  export type DriverFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver findUniqueOrThrow
   */
  export type DriverFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver findFirst
   */
  export type DriverFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Drivers.
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Drivers.
     */
    distinct?: DriverScalarFieldEnum | DriverScalarFieldEnum[]
  }

  /**
   * Driver findFirstOrThrow
   */
  export type DriverFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Driver to fetch.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Drivers.
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Drivers.
     */
    distinct?: DriverScalarFieldEnum | DriverScalarFieldEnum[]
  }

  /**
   * Driver findMany
   */
  export type DriverFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter, which Drivers to fetch.
     */
    where?: DriverWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Drivers to fetch.
     */
    orderBy?: DriverOrderByWithRelationInput | DriverOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Drivers.
     */
    cursor?: DriverWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Drivers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Drivers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Drivers.
     */
    distinct?: DriverScalarFieldEnum | DriverScalarFieldEnum[]
  }

  /**
   * Driver create
   */
  export type DriverCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * The data needed to create a Driver.
     */
    data: XOR<DriverCreateInput, DriverUncheckedCreateInput>
  }

  /**
   * Driver createMany
   */
  export type DriverCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Drivers.
     */
    data: DriverCreateManyInput | DriverCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Driver createManyAndReturn
   */
  export type DriverCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * The data used to create many Drivers.
     */
    data: DriverCreateManyInput | DriverCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Driver update
   */
  export type DriverUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * The data needed to update a Driver.
     */
    data: XOR<DriverUpdateInput, DriverUncheckedUpdateInput>
    /**
     * Choose, which Driver to update.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver updateMany
   */
  export type DriverUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Drivers.
     */
    data: XOR<DriverUpdateManyMutationInput, DriverUncheckedUpdateManyInput>
    /**
     * Filter which Drivers to update
     */
    where?: DriverWhereInput
    /**
     * Limit how many Drivers to update.
     */
    limit?: number
  }

  /**
   * Driver updateManyAndReturn
   */
  export type DriverUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * The data used to update Drivers.
     */
    data: XOR<DriverUpdateManyMutationInput, DriverUncheckedUpdateManyInput>
    /**
     * Filter which Drivers to update
     */
    where?: DriverWhereInput
    /**
     * Limit how many Drivers to update.
     */
    limit?: number
  }

  /**
   * Driver upsert
   */
  export type DriverUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * The filter to search for the Driver to update in case it exists.
     */
    where: DriverWhereUniqueInput
    /**
     * In case the Driver found by the `where` argument doesn't exist, create a new Driver with this data.
     */
    create: XOR<DriverCreateInput, DriverUncheckedCreateInput>
    /**
     * In case the Driver was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DriverUpdateInput, DriverUncheckedUpdateInput>
  }

  /**
   * Driver delete
   */
  export type DriverDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
    /**
     * Filter which Driver to delete.
     */
    where: DriverWhereUniqueInput
  }

  /**
   * Driver deleteMany
   */
  export type DriverDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Drivers to delete
     */
    where?: DriverWhereInput
    /**
     * Limit how many Drivers to delete.
     */
    limit?: number
  }

  /**
   * Driver.results
   */
  export type Driver$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    where?: ResultWhereInput
    orderBy?: ResultOrderByWithRelationInput | ResultOrderByWithRelationInput[]
    cursor?: ResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResultScalarFieldEnum | ResultScalarFieldEnum[]
  }

  /**
   * Driver.lapTimes
   */
  export type Driver$lapTimesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    where?: LapTimeWhereInput
    orderBy?: LapTimeOrderByWithRelationInput | LapTimeOrderByWithRelationInput[]
    cursor?: LapTimeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LapTimeScalarFieldEnum | LapTimeScalarFieldEnum[]
  }

  /**
   * Driver.standings
   */
  export type Driver$standingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    where?: DriverStandingWhereInput
    orderBy?: DriverStandingOrderByWithRelationInput | DriverStandingOrderByWithRelationInput[]
    cursor?: DriverStandingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DriverStandingScalarFieldEnum | DriverStandingScalarFieldEnum[]
  }

  /**
   * Driver without action
   */
  export type DriverDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Driver
     */
    select?: DriverSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Driver
     */
    omit?: DriverOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverInclude<ExtArgs> | null
  }


  /**
   * Model Constructor
   */

  export type AggregateConstructor = {
    _count: ConstructorCountAggregateOutputType | null
    _min: ConstructorMinAggregateOutputType | null
    _max: ConstructorMaxAggregateOutputType | null
  }

  export type ConstructorMinAggregateOutputType = {
    id: string | null
    externalId: string | null
    name: string | null
    nationality: string | null
  }

  export type ConstructorMaxAggregateOutputType = {
    id: string | null
    externalId: string | null
    name: string | null
    nationality: string | null
  }

  export type ConstructorCountAggregateOutputType = {
    id: number
    externalId: number
    name: number
    nationality: number
    _all: number
  }


  export type ConstructorMinAggregateInputType = {
    id?: true
    externalId?: true
    name?: true
    nationality?: true
  }

  export type ConstructorMaxAggregateInputType = {
    id?: true
    externalId?: true
    name?: true
    nationality?: true
  }

  export type ConstructorCountAggregateInputType = {
    id?: true
    externalId?: true
    name?: true
    nationality?: true
    _all?: true
  }

  export type ConstructorAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Constructor to aggregate.
     */
    where?: ConstructorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Constructors to fetch.
     */
    orderBy?: ConstructorOrderByWithRelationInput | ConstructorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConstructorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Constructors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Constructors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Constructors
    **/
    _count?: true | ConstructorCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConstructorMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConstructorMaxAggregateInputType
  }

  export type GetConstructorAggregateType<T extends ConstructorAggregateArgs> = {
        [P in keyof T & keyof AggregateConstructor]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConstructor[P]>
      : GetScalarType<T[P], AggregateConstructor[P]>
  }




  export type ConstructorGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConstructorWhereInput
    orderBy?: ConstructorOrderByWithAggregationInput | ConstructorOrderByWithAggregationInput[]
    by: ConstructorScalarFieldEnum[] | ConstructorScalarFieldEnum
    having?: ConstructorScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConstructorCountAggregateInputType | true
    _min?: ConstructorMinAggregateInputType
    _max?: ConstructorMaxAggregateInputType
  }

  export type ConstructorGroupByOutputType = {
    id: string
    externalId: string
    name: string
    nationality: string
    _count: ConstructorCountAggregateOutputType | null
    _min: ConstructorMinAggregateOutputType | null
    _max: ConstructorMaxAggregateOutputType | null
  }

  type GetConstructorGroupByPayload<T extends ConstructorGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConstructorGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConstructorGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConstructorGroupByOutputType[P]>
            : GetScalarType<T[P], ConstructorGroupByOutputType[P]>
        }
      >
    >


  export type ConstructorSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    name?: boolean
    nationality?: boolean
    results?: boolean | Constructor$resultsArgs<ExtArgs>
    constructorStandings?: boolean | Constructor$constructorStandingsArgs<ExtArgs>
    _count?: boolean | ConstructorCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["constructor"]>

  export type ConstructorSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    name?: boolean
    nationality?: boolean
  }, ExtArgs["result"]["constructor"]>

  export type ConstructorSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    name?: boolean
    nationality?: boolean
  }, ExtArgs["result"]["constructor"]>

  export type ConstructorSelectScalar = {
    id?: boolean
    externalId?: boolean
    name?: boolean
    nationality?: boolean
  }

  export type ConstructorOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "externalId" | "name" | "nationality", ExtArgs["result"]["constructor"]>
  export type ConstructorInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | Constructor$resultsArgs<ExtArgs>
    constructorStandings?: boolean | Constructor$constructorStandingsArgs<ExtArgs>
    _count?: boolean | ConstructorCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ConstructorIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ConstructorIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ConstructorPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Constructor"
    objects: {
      results: Prisma.$ResultPayload<ExtArgs>[]
      constructorStandings: Prisma.$ConstructorStandingPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalId: string
      name: string
      nationality: string
    }, ExtArgs["result"]["constructor"]>
    composites: {}
  }

  type ConstructorGetPayload<S extends boolean | null | undefined | ConstructorDefaultArgs> = $Result.GetResult<Prisma.$ConstructorPayload, S>

  type ConstructorCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConstructorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConstructorCountAggregateInputType | true
    }

  export interface ConstructorDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Constructor'], meta: { name: 'Constructor' } }
    /**
     * Find zero or one Constructor that matches the filter.
     * @param {ConstructorFindUniqueArgs} args - Arguments to find a Constructor
     * @example
     * // Get one Constructor
     * const constructor = await prisma.constructor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConstructorFindUniqueArgs>(args: SelectSubset<T, ConstructorFindUniqueArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Constructor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConstructorFindUniqueOrThrowArgs} args - Arguments to find a Constructor
     * @example
     * // Get one Constructor
     * const constructor = await prisma.constructor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConstructorFindUniqueOrThrowArgs>(args: SelectSubset<T, ConstructorFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Constructor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorFindFirstArgs} args - Arguments to find a Constructor
     * @example
     * // Get one Constructor
     * const constructor = await prisma.constructor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConstructorFindFirstArgs>(args?: SelectSubset<T, ConstructorFindFirstArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Constructor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorFindFirstOrThrowArgs} args - Arguments to find a Constructor
     * @example
     * // Get one Constructor
     * const constructor = await prisma.constructor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConstructorFindFirstOrThrowArgs>(args?: SelectSubset<T, ConstructorFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Constructors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Constructors
     * const constructors = await prisma.constructor.findMany()
     * 
     * // Get first 10 Constructors
     * const constructors = await prisma.constructor.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const constructorWithIdOnly = await prisma.constructor.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConstructorFindManyArgs>(args?: SelectSubset<T, ConstructorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Constructor.
     * @param {ConstructorCreateArgs} args - Arguments to create a Constructor.
     * @example
     * // Create one Constructor
     * const Constructor = await prisma.constructor.create({
     *   data: {
     *     // ... data to create a Constructor
     *   }
     * })
     * 
     */
    create<T extends ConstructorCreateArgs>(args: SelectSubset<T, ConstructorCreateArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Constructors.
     * @param {ConstructorCreateManyArgs} args - Arguments to create many Constructors.
     * @example
     * // Create many Constructors
     * const constructor = await prisma.constructor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConstructorCreateManyArgs>(args?: SelectSubset<T, ConstructorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Constructors and returns the data saved in the database.
     * @param {ConstructorCreateManyAndReturnArgs} args - Arguments to create many Constructors.
     * @example
     * // Create many Constructors
     * const constructor = await prisma.constructor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Constructors and only return the `id`
     * const constructorWithIdOnly = await prisma.constructor.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConstructorCreateManyAndReturnArgs>(args?: SelectSubset<T, ConstructorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Constructor.
     * @param {ConstructorDeleteArgs} args - Arguments to delete one Constructor.
     * @example
     * // Delete one Constructor
     * const Constructor = await prisma.constructor.delete({
     *   where: {
     *     // ... filter to delete one Constructor
     *   }
     * })
     * 
     */
    delete<T extends ConstructorDeleteArgs>(args: SelectSubset<T, ConstructorDeleteArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Constructor.
     * @param {ConstructorUpdateArgs} args - Arguments to update one Constructor.
     * @example
     * // Update one Constructor
     * const constructor = await prisma.constructor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConstructorUpdateArgs>(args: SelectSubset<T, ConstructorUpdateArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Constructors.
     * @param {ConstructorDeleteManyArgs} args - Arguments to filter Constructors to delete.
     * @example
     * // Delete a few Constructors
     * const { count } = await prisma.constructor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConstructorDeleteManyArgs>(args?: SelectSubset<T, ConstructorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Constructors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Constructors
     * const constructor = await prisma.constructor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConstructorUpdateManyArgs>(args: SelectSubset<T, ConstructorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Constructors and returns the data updated in the database.
     * @param {ConstructorUpdateManyAndReturnArgs} args - Arguments to update many Constructors.
     * @example
     * // Update many Constructors
     * const constructor = await prisma.constructor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Constructors and only return the `id`
     * const constructorWithIdOnly = await prisma.constructor.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ConstructorUpdateManyAndReturnArgs>(args: SelectSubset<T, ConstructorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Constructor.
     * @param {ConstructorUpsertArgs} args - Arguments to update or create a Constructor.
     * @example
     * // Update or create a Constructor
     * const constructor = await prisma.constructor.upsert({
     *   create: {
     *     // ... data to create a Constructor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Constructor we want to update
     *   }
     * })
     */
    upsert<T extends ConstructorUpsertArgs>(args: SelectSubset<T, ConstructorUpsertArgs<ExtArgs>>): Prisma__ConstructorClient<$Result.GetResult<Prisma.$ConstructorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Constructors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorCountArgs} args - Arguments to filter Constructors to count.
     * @example
     * // Count the number of Constructors
     * const count = await prisma.constructor.count({
     *   where: {
     *     // ... the filter for the Constructors we want to count
     *   }
     * })
    **/
    count<T extends ConstructorCountArgs>(
      args?: Subset<T, ConstructorCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConstructorCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Constructor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConstructorAggregateArgs>(args: Subset<T, ConstructorAggregateArgs>): Prisma.PrismaPromise<GetConstructorAggregateType<T>>

    /**
     * Group by Constructor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ConstructorGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConstructorGroupByArgs['orderBy'] }
        : { orderBy?: ConstructorGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConstructorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConstructorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Constructor model
   */
  readonly fields: ConstructorFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Constructor.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConstructorClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    results<T extends Constructor$resultsArgs<ExtArgs> = {}>(args?: Subset<T, Constructor$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    constructorStandings<T extends Constructor$constructorStandingsArgs<ExtArgs> = {}>(args?: Subset<T, Constructor$constructorStandingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Constructor model
   */
  interface ConstructorFieldRefs {
    readonly id: FieldRef<"Constructor", 'String'>
    readonly externalId: FieldRef<"Constructor", 'String'>
    readonly name: FieldRef<"Constructor", 'String'>
    readonly nationality: FieldRef<"Constructor", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Constructor findUnique
   */
  export type ConstructorFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * Filter, which Constructor to fetch.
     */
    where: ConstructorWhereUniqueInput
  }

  /**
   * Constructor findUniqueOrThrow
   */
  export type ConstructorFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * Filter, which Constructor to fetch.
     */
    where: ConstructorWhereUniqueInput
  }

  /**
   * Constructor findFirst
   */
  export type ConstructorFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * Filter, which Constructor to fetch.
     */
    where?: ConstructorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Constructors to fetch.
     */
    orderBy?: ConstructorOrderByWithRelationInput | ConstructorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Constructors.
     */
    cursor?: ConstructorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Constructors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Constructors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Constructors.
     */
    distinct?: ConstructorScalarFieldEnum | ConstructorScalarFieldEnum[]
  }

  /**
   * Constructor findFirstOrThrow
   */
  export type ConstructorFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * Filter, which Constructor to fetch.
     */
    where?: ConstructorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Constructors to fetch.
     */
    orderBy?: ConstructorOrderByWithRelationInput | ConstructorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Constructors.
     */
    cursor?: ConstructorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Constructors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Constructors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Constructors.
     */
    distinct?: ConstructorScalarFieldEnum | ConstructorScalarFieldEnum[]
  }

  /**
   * Constructor findMany
   */
  export type ConstructorFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * Filter, which Constructors to fetch.
     */
    where?: ConstructorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Constructors to fetch.
     */
    orderBy?: ConstructorOrderByWithRelationInput | ConstructorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Constructors.
     */
    cursor?: ConstructorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Constructors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Constructors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Constructors.
     */
    distinct?: ConstructorScalarFieldEnum | ConstructorScalarFieldEnum[]
  }

  /**
   * Constructor create
   */
  export type ConstructorCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * The data needed to create a Constructor.
     */
    data: XOR<ConstructorCreateInput, ConstructorUncheckedCreateInput>
  }

  /**
   * Constructor createMany
   */
  export type ConstructorCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Constructors.
     */
    data: ConstructorCreateManyInput | ConstructorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Constructor createManyAndReturn
   */
  export type ConstructorCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * The data used to create many Constructors.
     */
    data: ConstructorCreateManyInput | ConstructorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Constructor update
   */
  export type ConstructorUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * The data needed to update a Constructor.
     */
    data: XOR<ConstructorUpdateInput, ConstructorUncheckedUpdateInput>
    /**
     * Choose, which Constructor to update.
     */
    where: ConstructorWhereUniqueInput
  }

  /**
   * Constructor updateMany
   */
  export type ConstructorUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Constructors.
     */
    data: XOR<ConstructorUpdateManyMutationInput, ConstructorUncheckedUpdateManyInput>
    /**
     * Filter which Constructors to update
     */
    where?: ConstructorWhereInput
    /**
     * Limit how many Constructors to update.
     */
    limit?: number
  }

  /**
   * Constructor updateManyAndReturn
   */
  export type ConstructorUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * The data used to update Constructors.
     */
    data: XOR<ConstructorUpdateManyMutationInput, ConstructorUncheckedUpdateManyInput>
    /**
     * Filter which Constructors to update
     */
    where?: ConstructorWhereInput
    /**
     * Limit how many Constructors to update.
     */
    limit?: number
  }

  /**
   * Constructor upsert
   */
  export type ConstructorUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * The filter to search for the Constructor to update in case it exists.
     */
    where: ConstructorWhereUniqueInput
    /**
     * In case the Constructor found by the `where` argument doesn't exist, create a new Constructor with this data.
     */
    create: XOR<ConstructorCreateInput, ConstructorUncheckedCreateInput>
    /**
     * In case the Constructor was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConstructorUpdateInput, ConstructorUncheckedUpdateInput>
  }

  /**
   * Constructor delete
   */
  export type ConstructorDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
    /**
     * Filter which Constructor to delete.
     */
    where: ConstructorWhereUniqueInput
  }

  /**
   * Constructor deleteMany
   */
  export type ConstructorDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Constructors to delete
     */
    where?: ConstructorWhereInput
    /**
     * Limit how many Constructors to delete.
     */
    limit?: number
  }

  /**
   * Constructor.results
   */
  export type Constructor$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    where?: ResultWhereInput
    orderBy?: ResultOrderByWithRelationInput | ResultOrderByWithRelationInput[]
    cursor?: ResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResultScalarFieldEnum | ResultScalarFieldEnum[]
  }

  /**
   * Constructor.constructorStandings
   */
  export type Constructor$constructorStandingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    where?: ConstructorStandingWhereInput
    orderBy?: ConstructorStandingOrderByWithRelationInput | ConstructorStandingOrderByWithRelationInput[]
    cursor?: ConstructorStandingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ConstructorStandingScalarFieldEnum | ConstructorStandingScalarFieldEnum[]
  }

  /**
   * Constructor without action
   */
  export type ConstructorDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Constructor
     */
    select?: ConstructorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Constructor
     */
    omit?: ConstructorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorInclude<ExtArgs> | null
  }


  /**
   * Model Circuit
   */

  export type AggregateCircuit = {
    _count: CircuitCountAggregateOutputType | null
    _avg: CircuitAvgAggregateOutputType | null
    _sum: CircuitSumAggregateOutputType | null
    _min: CircuitMinAggregateOutputType | null
    _max: CircuitMaxAggregateOutputType | null
  }

  export type CircuitAvgAggregateOutputType = {
    lat: number | null
    lng: number | null
  }

  export type CircuitSumAggregateOutputType = {
    lat: number | null
    lng: number | null
  }

  export type CircuitMinAggregateOutputType = {
    id: string | null
    externalId: string | null
    name: string | null
    locality: string | null
    country: string | null
    lat: number | null
    lng: number | null
  }

  export type CircuitMaxAggregateOutputType = {
    id: string | null
    externalId: string | null
    name: string | null
    locality: string | null
    country: string | null
    lat: number | null
    lng: number | null
  }

  export type CircuitCountAggregateOutputType = {
    id: number
    externalId: number
    name: number
    locality: number
    country: number
    lat: number
    lng: number
    _all: number
  }


  export type CircuitAvgAggregateInputType = {
    lat?: true
    lng?: true
  }

  export type CircuitSumAggregateInputType = {
    lat?: true
    lng?: true
  }

  export type CircuitMinAggregateInputType = {
    id?: true
    externalId?: true
    name?: true
    locality?: true
    country?: true
    lat?: true
    lng?: true
  }

  export type CircuitMaxAggregateInputType = {
    id?: true
    externalId?: true
    name?: true
    locality?: true
    country?: true
    lat?: true
    lng?: true
  }

  export type CircuitCountAggregateInputType = {
    id?: true
    externalId?: true
    name?: true
    locality?: true
    country?: true
    lat?: true
    lng?: true
    _all?: true
  }

  export type CircuitAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Circuit to aggregate.
     */
    where?: CircuitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Circuits to fetch.
     */
    orderBy?: CircuitOrderByWithRelationInput | CircuitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CircuitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Circuits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Circuits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Circuits
    **/
    _count?: true | CircuitCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CircuitAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CircuitSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CircuitMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CircuitMaxAggregateInputType
  }

  export type GetCircuitAggregateType<T extends CircuitAggregateArgs> = {
        [P in keyof T & keyof AggregateCircuit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCircuit[P]>
      : GetScalarType<T[P], AggregateCircuit[P]>
  }




  export type CircuitGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CircuitWhereInput
    orderBy?: CircuitOrderByWithAggregationInput | CircuitOrderByWithAggregationInput[]
    by: CircuitScalarFieldEnum[] | CircuitScalarFieldEnum
    having?: CircuitScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CircuitCountAggregateInputType | true
    _avg?: CircuitAvgAggregateInputType
    _sum?: CircuitSumAggregateInputType
    _min?: CircuitMinAggregateInputType
    _max?: CircuitMaxAggregateInputType
  }

  export type CircuitGroupByOutputType = {
    id: string
    externalId: string
    name: string
    locality: string
    country: string
    lat: number
    lng: number
    _count: CircuitCountAggregateOutputType | null
    _avg: CircuitAvgAggregateOutputType | null
    _sum: CircuitSumAggregateOutputType | null
    _min: CircuitMinAggregateOutputType | null
    _max: CircuitMaxAggregateOutputType | null
  }

  type GetCircuitGroupByPayload<T extends CircuitGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CircuitGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CircuitGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CircuitGroupByOutputType[P]>
            : GetScalarType<T[P], CircuitGroupByOutputType[P]>
        }
      >
    >


  export type CircuitSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    name?: boolean
    locality?: boolean
    country?: boolean
    lat?: boolean
    lng?: boolean
    races?: boolean | Circuit$racesArgs<ExtArgs>
    _count?: boolean | CircuitCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["circuit"]>

  export type CircuitSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    name?: boolean
    locality?: boolean
    country?: boolean
    lat?: boolean
    lng?: boolean
  }, ExtArgs["result"]["circuit"]>

  export type CircuitSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    name?: boolean
    locality?: boolean
    country?: boolean
    lat?: boolean
    lng?: boolean
  }, ExtArgs["result"]["circuit"]>

  export type CircuitSelectScalar = {
    id?: boolean
    externalId?: boolean
    name?: boolean
    locality?: boolean
    country?: boolean
    lat?: boolean
    lng?: boolean
  }

  export type CircuitOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "externalId" | "name" | "locality" | "country" | "lat" | "lng", ExtArgs["result"]["circuit"]>
  export type CircuitInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    races?: boolean | Circuit$racesArgs<ExtArgs>
    _count?: boolean | CircuitCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CircuitIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CircuitIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CircuitPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Circuit"
    objects: {
      races: Prisma.$RacePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalId: string
      name: string
      locality: string
      country: string
      lat: number
      lng: number
    }, ExtArgs["result"]["circuit"]>
    composites: {}
  }

  type CircuitGetPayload<S extends boolean | null | undefined | CircuitDefaultArgs> = $Result.GetResult<Prisma.$CircuitPayload, S>

  type CircuitCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CircuitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CircuitCountAggregateInputType | true
    }

  export interface CircuitDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Circuit'], meta: { name: 'Circuit' } }
    /**
     * Find zero or one Circuit that matches the filter.
     * @param {CircuitFindUniqueArgs} args - Arguments to find a Circuit
     * @example
     * // Get one Circuit
     * const circuit = await prisma.circuit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CircuitFindUniqueArgs>(args: SelectSubset<T, CircuitFindUniqueArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Circuit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CircuitFindUniqueOrThrowArgs} args - Arguments to find a Circuit
     * @example
     * // Get one Circuit
     * const circuit = await prisma.circuit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CircuitFindUniqueOrThrowArgs>(args: SelectSubset<T, CircuitFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Circuit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CircuitFindFirstArgs} args - Arguments to find a Circuit
     * @example
     * // Get one Circuit
     * const circuit = await prisma.circuit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CircuitFindFirstArgs>(args?: SelectSubset<T, CircuitFindFirstArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Circuit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CircuitFindFirstOrThrowArgs} args - Arguments to find a Circuit
     * @example
     * // Get one Circuit
     * const circuit = await prisma.circuit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CircuitFindFirstOrThrowArgs>(args?: SelectSubset<T, CircuitFindFirstOrThrowArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Circuits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CircuitFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Circuits
     * const circuits = await prisma.circuit.findMany()
     * 
     * // Get first 10 Circuits
     * const circuits = await prisma.circuit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const circuitWithIdOnly = await prisma.circuit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CircuitFindManyArgs>(args?: SelectSubset<T, CircuitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Circuit.
     * @param {CircuitCreateArgs} args - Arguments to create a Circuit.
     * @example
     * // Create one Circuit
     * const Circuit = await prisma.circuit.create({
     *   data: {
     *     // ... data to create a Circuit
     *   }
     * })
     * 
     */
    create<T extends CircuitCreateArgs>(args: SelectSubset<T, CircuitCreateArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Circuits.
     * @param {CircuitCreateManyArgs} args - Arguments to create many Circuits.
     * @example
     * // Create many Circuits
     * const circuit = await prisma.circuit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CircuitCreateManyArgs>(args?: SelectSubset<T, CircuitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Circuits and returns the data saved in the database.
     * @param {CircuitCreateManyAndReturnArgs} args - Arguments to create many Circuits.
     * @example
     * // Create many Circuits
     * const circuit = await prisma.circuit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Circuits and only return the `id`
     * const circuitWithIdOnly = await prisma.circuit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CircuitCreateManyAndReturnArgs>(args?: SelectSubset<T, CircuitCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Circuit.
     * @param {CircuitDeleteArgs} args - Arguments to delete one Circuit.
     * @example
     * // Delete one Circuit
     * const Circuit = await prisma.circuit.delete({
     *   where: {
     *     // ... filter to delete one Circuit
     *   }
     * })
     * 
     */
    delete<T extends CircuitDeleteArgs>(args: SelectSubset<T, CircuitDeleteArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Circuit.
     * @param {CircuitUpdateArgs} args - Arguments to update one Circuit.
     * @example
     * // Update one Circuit
     * const circuit = await prisma.circuit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CircuitUpdateArgs>(args: SelectSubset<T, CircuitUpdateArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Circuits.
     * @param {CircuitDeleteManyArgs} args - Arguments to filter Circuits to delete.
     * @example
     * // Delete a few Circuits
     * const { count } = await prisma.circuit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CircuitDeleteManyArgs>(args?: SelectSubset<T, CircuitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Circuits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CircuitUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Circuits
     * const circuit = await prisma.circuit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CircuitUpdateManyArgs>(args: SelectSubset<T, CircuitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Circuits and returns the data updated in the database.
     * @param {CircuitUpdateManyAndReturnArgs} args - Arguments to update many Circuits.
     * @example
     * // Update many Circuits
     * const circuit = await prisma.circuit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Circuits and only return the `id`
     * const circuitWithIdOnly = await prisma.circuit.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CircuitUpdateManyAndReturnArgs>(args: SelectSubset<T, CircuitUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Circuit.
     * @param {CircuitUpsertArgs} args - Arguments to update or create a Circuit.
     * @example
     * // Update or create a Circuit
     * const circuit = await prisma.circuit.upsert({
     *   create: {
     *     // ... data to create a Circuit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Circuit we want to update
     *   }
     * })
     */
    upsert<T extends CircuitUpsertArgs>(args: SelectSubset<T, CircuitUpsertArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Circuits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CircuitCountArgs} args - Arguments to filter Circuits to count.
     * @example
     * // Count the number of Circuits
     * const count = await prisma.circuit.count({
     *   where: {
     *     // ... the filter for the Circuits we want to count
     *   }
     * })
    **/
    count<T extends CircuitCountArgs>(
      args?: Subset<T, CircuitCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CircuitCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Circuit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CircuitAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CircuitAggregateArgs>(args: Subset<T, CircuitAggregateArgs>): Prisma.PrismaPromise<GetCircuitAggregateType<T>>

    /**
     * Group by Circuit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CircuitGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CircuitGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CircuitGroupByArgs['orderBy'] }
        : { orderBy?: CircuitGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CircuitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCircuitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Circuit model
   */
  readonly fields: CircuitFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Circuit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CircuitClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    races<T extends Circuit$racesArgs<ExtArgs> = {}>(args?: Subset<T, Circuit$racesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Circuit model
   */
  interface CircuitFieldRefs {
    readonly id: FieldRef<"Circuit", 'String'>
    readonly externalId: FieldRef<"Circuit", 'String'>
    readonly name: FieldRef<"Circuit", 'String'>
    readonly locality: FieldRef<"Circuit", 'String'>
    readonly country: FieldRef<"Circuit", 'String'>
    readonly lat: FieldRef<"Circuit", 'Float'>
    readonly lng: FieldRef<"Circuit", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * Circuit findUnique
   */
  export type CircuitFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * Filter, which Circuit to fetch.
     */
    where: CircuitWhereUniqueInput
  }

  /**
   * Circuit findUniqueOrThrow
   */
  export type CircuitFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * Filter, which Circuit to fetch.
     */
    where: CircuitWhereUniqueInput
  }

  /**
   * Circuit findFirst
   */
  export type CircuitFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * Filter, which Circuit to fetch.
     */
    where?: CircuitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Circuits to fetch.
     */
    orderBy?: CircuitOrderByWithRelationInput | CircuitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Circuits.
     */
    cursor?: CircuitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Circuits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Circuits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Circuits.
     */
    distinct?: CircuitScalarFieldEnum | CircuitScalarFieldEnum[]
  }

  /**
   * Circuit findFirstOrThrow
   */
  export type CircuitFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * Filter, which Circuit to fetch.
     */
    where?: CircuitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Circuits to fetch.
     */
    orderBy?: CircuitOrderByWithRelationInput | CircuitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Circuits.
     */
    cursor?: CircuitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Circuits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Circuits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Circuits.
     */
    distinct?: CircuitScalarFieldEnum | CircuitScalarFieldEnum[]
  }

  /**
   * Circuit findMany
   */
  export type CircuitFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * Filter, which Circuits to fetch.
     */
    where?: CircuitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Circuits to fetch.
     */
    orderBy?: CircuitOrderByWithRelationInput | CircuitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Circuits.
     */
    cursor?: CircuitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Circuits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Circuits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Circuits.
     */
    distinct?: CircuitScalarFieldEnum | CircuitScalarFieldEnum[]
  }

  /**
   * Circuit create
   */
  export type CircuitCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * The data needed to create a Circuit.
     */
    data: XOR<CircuitCreateInput, CircuitUncheckedCreateInput>
  }

  /**
   * Circuit createMany
   */
  export type CircuitCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Circuits.
     */
    data: CircuitCreateManyInput | CircuitCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Circuit createManyAndReturn
   */
  export type CircuitCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * The data used to create many Circuits.
     */
    data: CircuitCreateManyInput | CircuitCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Circuit update
   */
  export type CircuitUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * The data needed to update a Circuit.
     */
    data: XOR<CircuitUpdateInput, CircuitUncheckedUpdateInput>
    /**
     * Choose, which Circuit to update.
     */
    where: CircuitWhereUniqueInput
  }

  /**
   * Circuit updateMany
   */
  export type CircuitUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Circuits.
     */
    data: XOR<CircuitUpdateManyMutationInput, CircuitUncheckedUpdateManyInput>
    /**
     * Filter which Circuits to update
     */
    where?: CircuitWhereInput
    /**
     * Limit how many Circuits to update.
     */
    limit?: number
  }

  /**
   * Circuit updateManyAndReturn
   */
  export type CircuitUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * The data used to update Circuits.
     */
    data: XOR<CircuitUpdateManyMutationInput, CircuitUncheckedUpdateManyInput>
    /**
     * Filter which Circuits to update
     */
    where?: CircuitWhereInput
    /**
     * Limit how many Circuits to update.
     */
    limit?: number
  }

  /**
   * Circuit upsert
   */
  export type CircuitUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * The filter to search for the Circuit to update in case it exists.
     */
    where: CircuitWhereUniqueInput
    /**
     * In case the Circuit found by the `where` argument doesn't exist, create a new Circuit with this data.
     */
    create: XOR<CircuitCreateInput, CircuitUncheckedCreateInput>
    /**
     * In case the Circuit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CircuitUpdateInput, CircuitUncheckedUpdateInput>
  }

  /**
   * Circuit delete
   */
  export type CircuitDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
    /**
     * Filter which Circuit to delete.
     */
    where: CircuitWhereUniqueInput
  }

  /**
   * Circuit deleteMany
   */
  export type CircuitDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Circuits to delete
     */
    where?: CircuitWhereInput
    /**
     * Limit how many Circuits to delete.
     */
    limit?: number
  }

  /**
   * Circuit.races
   */
  export type Circuit$racesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    where?: RaceWhereInput
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    cursor?: RaceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RaceScalarFieldEnum | RaceScalarFieldEnum[]
  }

  /**
   * Circuit without action
   */
  export type CircuitDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Circuit
     */
    select?: CircuitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Circuit
     */
    omit?: CircuitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CircuitInclude<ExtArgs> | null
  }


  /**
   * Model Race
   */

  export type AggregateRace = {
    _count: RaceCountAggregateOutputType | null
    _min: RaceMinAggregateOutputType | null
    _max: RaceMaxAggregateOutputType | null
  }

  export type RaceMinAggregateOutputType = {
    id: string | null
    externalId: string | null
    season: string | null
    round: string | null
    name: string | null
    date: Date | null
    circuitId: string | null
  }

  export type RaceMaxAggregateOutputType = {
    id: string | null
    externalId: string | null
    season: string | null
    round: string | null
    name: string | null
    date: Date | null
    circuitId: string | null
  }

  export type RaceCountAggregateOutputType = {
    id: number
    externalId: number
    season: number
    round: number
    name: number
    date: number
    circuitId: number
    _all: number
  }


  export type RaceMinAggregateInputType = {
    id?: true
    externalId?: true
    season?: true
    round?: true
    name?: true
    date?: true
    circuitId?: true
  }

  export type RaceMaxAggregateInputType = {
    id?: true
    externalId?: true
    season?: true
    round?: true
    name?: true
    date?: true
    circuitId?: true
  }

  export type RaceCountAggregateInputType = {
    id?: true
    externalId?: true
    season?: true
    round?: true
    name?: true
    date?: true
    circuitId?: true
    _all?: true
  }

  export type RaceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Race to aggregate.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Races
    **/
    _count?: true | RaceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RaceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RaceMaxAggregateInputType
  }

  export type GetRaceAggregateType<T extends RaceAggregateArgs> = {
        [P in keyof T & keyof AggregateRace]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRace[P]>
      : GetScalarType<T[P], AggregateRace[P]>
  }




  export type RaceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RaceWhereInput
    orderBy?: RaceOrderByWithAggregationInput | RaceOrderByWithAggregationInput[]
    by: RaceScalarFieldEnum[] | RaceScalarFieldEnum
    having?: RaceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RaceCountAggregateInputType | true
    _min?: RaceMinAggregateInputType
    _max?: RaceMaxAggregateInputType
  }

  export type RaceGroupByOutputType = {
    id: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date
    circuitId: string
    _count: RaceCountAggregateOutputType | null
    _min: RaceMinAggregateOutputType | null
    _max: RaceMaxAggregateOutputType | null
  }

  type GetRaceGroupByPayload<T extends RaceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RaceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RaceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RaceGroupByOutputType[P]>
            : GetScalarType<T[P], RaceGroupByOutputType[P]>
        }
      >
    >


  export type RaceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    season?: boolean
    round?: boolean
    name?: boolean
    date?: boolean
    circuitId?: boolean
    circuit?: boolean | CircuitDefaultArgs<ExtArgs>
    results?: boolean | Race$resultsArgs<ExtArgs>
    lapTimes?: boolean | Race$lapTimesArgs<ExtArgs>
    _count?: boolean | RaceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["race"]>

  export type RaceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    season?: boolean
    round?: boolean
    name?: boolean
    date?: boolean
    circuitId?: boolean
    circuit?: boolean | CircuitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["race"]>

  export type RaceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalId?: boolean
    season?: boolean
    round?: boolean
    name?: boolean
    date?: boolean
    circuitId?: boolean
    circuit?: boolean | CircuitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["race"]>

  export type RaceSelectScalar = {
    id?: boolean
    externalId?: boolean
    season?: boolean
    round?: boolean
    name?: boolean
    date?: boolean
    circuitId?: boolean
  }

  export type RaceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "externalId" | "season" | "round" | "name" | "date" | "circuitId", ExtArgs["result"]["race"]>
  export type RaceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    circuit?: boolean | CircuitDefaultArgs<ExtArgs>
    results?: boolean | Race$resultsArgs<ExtArgs>
    lapTimes?: boolean | Race$lapTimesArgs<ExtArgs>
    _count?: boolean | RaceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RaceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    circuit?: boolean | CircuitDefaultArgs<ExtArgs>
  }
  export type RaceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    circuit?: boolean | CircuitDefaultArgs<ExtArgs>
  }

  export type $RacePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Race"
    objects: {
      circuit: Prisma.$CircuitPayload<ExtArgs>
      results: Prisma.$ResultPayload<ExtArgs>[]
      lapTimes: Prisma.$LapTimePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalId: string
      season: string
      round: string
      name: string
      date: Date
      circuitId: string
    }, ExtArgs["result"]["race"]>
    composites: {}
  }

  type RaceGetPayload<S extends boolean | null | undefined | RaceDefaultArgs> = $Result.GetResult<Prisma.$RacePayload, S>

  type RaceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RaceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RaceCountAggregateInputType | true
    }

  export interface RaceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Race'], meta: { name: 'Race' } }
    /**
     * Find zero or one Race that matches the filter.
     * @param {RaceFindUniqueArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RaceFindUniqueArgs>(args: SelectSubset<T, RaceFindUniqueArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Race that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RaceFindUniqueOrThrowArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RaceFindUniqueOrThrowArgs>(args: SelectSubset<T, RaceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Race that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceFindFirstArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RaceFindFirstArgs>(args?: SelectSubset<T, RaceFindFirstArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Race that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceFindFirstOrThrowArgs} args - Arguments to find a Race
     * @example
     * // Get one Race
     * const race = await prisma.race.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RaceFindFirstOrThrowArgs>(args?: SelectSubset<T, RaceFindFirstOrThrowArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Races that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Races
     * const races = await prisma.race.findMany()
     * 
     * // Get first 10 Races
     * const races = await prisma.race.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const raceWithIdOnly = await prisma.race.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RaceFindManyArgs>(args?: SelectSubset<T, RaceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Race.
     * @param {RaceCreateArgs} args - Arguments to create a Race.
     * @example
     * // Create one Race
     * const Race = await prisma.race.create({
     *   data: {
     *     // ... data to create a Race
     *   }
     * })
     * 
     */
    create<T extends RaceCreateArgs>(args: SelectSubset<T, RaceCreateArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Races.
     * @param {RaceCreateManyArgs} args - Arguments to create many Races.
     * @example
     * // Create many Races
     * const race = await prisma.race.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RaceCreateManyArgs>(args?: SelectSubset<T, RaceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Races and returns the data saved in the database.
     * @param {RaceCreateManyAndReturnArgs} args - Arguments to create many Races.
     * @example
     * // Create many Races
     * const race = await prisma.race.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Races and only return the `id`
     * const raceWithIdOnly = await prisma.race.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RaceCreateManyAndReturnArgs>(args?: SelectSubset<T, RaceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Race.
     * @param {RaceDeleteArgs} args - Arguments to delete one Race.
     * @example
     * // Delete one Race
     * const Race = await prisma.race.delete({
     *   where: {
     *     // ... filter to delete one Race
     *   }
     * })
     * 
     */
    delete<T extends RaceDeleteArgs>(args: SelectSubset<T, RaceDeleteArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Race.
     * @param {RaceUpdateArgs} args - Arguments to update one Race.
     * @example
     * // Update one Race
     * const race = await prisma.race.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RaceUpdateArgs>(args: SelectSubset<T, RaceUpdateArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Races.
     * @param {RaceDeleteManyArgs} args - Arguments to filter Races to delete.
     * @example
     * // Delete a few Races
     * const { count } = await prisma.race.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RaceDeleteManyArgs>(args?: SelectSubset<T, RaceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Races.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Races
     * const race = await prisma.race.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RaceUpdateManyArgs>(args: SelectSubset<T, RaceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Races and returns the data updated in the database.
     * @param {RaceUpdateManyAndReturnArgs} args - Arguments to update many Races.
     * @example
     * // Update many Races
     * const race = await prisma.race.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Races and only return the `id`
     * const raceWithIdOnly = await prisma.race.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RaceUpdateManyAndReturnArgs>(args: SelectSubset<T, RaceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Race.
     * @param {RaceUpsertArgs} args - Arguments to update or create a Race.
     * @example
     * // Update or create a Race
     * const race = await prisma.race.upsert({
     *   create: {
     *     // ... data to create a Race
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Race we want to update
     *   }
     * })
     */
    upsert<T extends RaceUpsertArgs>(args: SelectSubset<T, RaceUpsertArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Races.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceCountArgs} args - Arguments to filter Races to count.
     * @example
     * // Count the number of Races
     * const count = await prisma.race.count({
     *   where: {
     *     // ... the filter for the Races we want to count
     *   }
     * })
    **/
    count<T extends RaceCountArgs>(
      args?: Subset<T, RaceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RaceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Race.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RaceAggregateArgs>(args: Subset<T, RaceAggregateArgs>): Prisma.PrismaPromise<GetRaceAggregateType<T>>

    /**
     * Group by Race.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RaceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RaceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RaceGroupByArgs['orderBy'] }
        : { orderBy?: RaceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RaceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRaceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Race model
   */
  readonly fields: RaceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Race.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RaceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    circuit<T extends CircuitDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CircuitDefaultArgs<ExtArgs>>): Prisma__CircuitClient<$Result.GetResult<Prisma.$CircuitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    results<T extends Race$resultsArgs<ExtArgs> = {}>(args?: Subset<T, Race$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    lapTimes<T extends Race$lapTimesArgs<ExtArgs> = {}>(args?: Subset<T, Race$lapTimesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Race model
   */
  interface RaceFieldRefs {
    readonly id: FieldRef<"Race", 'String'>
    readonly externalId: FieldRef<"Race", 'String'>
    readonly season: FieldRef<"Race", 'String'>
    readonly round: FieldRef<"Race", 'String'>
    readonly name: FieldRef<"Race", 'String'>
    readonly date: FieldRef<"Race", 'DateTime'>
    readonly circuitId: FieldRef<"Race", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Race findUnique
   */
  export type RaceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race findUniqueOrThrow
   */
  export type RaceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race findFirst
   */
  export type RaceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Races.
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Races.
     */
    distinct?: RaceScalarFieldEnum | RaceScalarFieldEnum[]
  }

  /**
   * Race findFirstOrThrow
   */
  export type RaceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Race to fetch.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Races.
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Races.
     */
    distinct?: RaceScalarFieldEnum | RaceScalarFieldEnum[]
  }

  /**
   * Race findMany
   */
  export type RaceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter, which Races to fetch.
     */
    where?: RaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Races to fetch.
     */
    orderBy?: RaceOrderByWithRelationInput | RaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Races.
     */
    cursor?: RaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Races from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Races.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Races.
     */
    distinct?: RaceScalarFieldEnum | RaceScalarFieldEnum[]
  }

  /**
   * Race create
   */
  export type RaceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * The data needed to create a Race.
     */
    data: XOR<RaceCreateInput, RaceUncheckedCreateInput>
  }

  /**
   * Race createMany
   */
  export type RaceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Races.
     */
    data: RaceCreateManyInput | RaceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Race createManyAndReturn
   */
  export type RaceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * The data used to create many Races.
     */
    data: RaceCreateManyInput | RaceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Race update
   */
  export type RaceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * The data needed to update a Race.
     */
    data: XOR<RaceUpdateInput, RaceUncheckedUpdateInput>
    /**
     * Choose, which Race to update.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race updateMany
   */
  export type RaceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Races.
     */
    data: XOR<RaceUpdateManyMutationInput, RaceUncheckedUpdateManyInput>
    /**
     * Filter which Races to update
     */
    where?: RaceWhereInput
    /**
     * Limit how many Races to update.
     */
    limit?: number
  }

  /**
   * Race updateManyAndReturn
   */
  export type RaceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * The data used to update Races.
     */
    data: XOR<RaceUpdateManyMutationInput, RaceUncheckedUpdateManyInput>
    /**
     * Filter which Races to update
     */
    where?: RaceWhereInput
    /**
     * Limit how many Races to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Race upsert
   */
  export type RaceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * The filter to search for the Race to update in case it exists.
     */
    where: RaceWhereUniqueInput
    /**
     * In case the Race found by the `where` argument doesn't exist, create a new Race with this data.
     */
    create: XOR<RaceCreateInput, RaceUncheckedCreateInput>
    /**
     * In case the Race was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RaceUpdateInput, RaceUncheckedUpdateInput>
  }

  /**
   * Race delete
   */
  export type RaceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
    /**
     * Filter which Race to delete.
     */
    where: RaceWhereUniqueInput
  }

  /**
   * Race deleteMany
   */
  export type RaceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Races to delete
     */
    where?: RaceWhereInput
    /**
     * Limit how many Races to delete.
     */
    limit?: number
  }

  /**
   * Race.results
   */
  export type Race$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    where?: ResultWhereInput
    orderBy?: ResultOrderByWithRelationInput | ResultOrderByWithRelationInput[]
    cursor?: ResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ResultScalarFieldEnum | ResultScalarFieldEnum[]
  }

  /**
   * Race.lapTimes
   */
  export type Race$lapTimesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    where?: LapTimeWhereInput
    orderBy?: LapTimeOrderByWithRelationInput | LapTimeOrderByWithRelationInput[]
    cursor?: LapTimeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LapTimeScalarFieldEnum | LapTimeScalarFieldEnum[]
  }

  /**
   * Race without action
   */
  export type RaceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Race
     */
    select?: RaceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Race
     */
    omit?: RaceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RaceInclude<ExtArgs> | null
  }


  /**
   * Model Result
   */

  export type AggregateResult = {
    _count: ResultCountAggregateOutputType | null
    _avg: ResultAvgAggregateOutputType | null
    _sum: ResultSumAggregateOutputType | null
    _min: ResultMinAggregateOutputType | null
    _max: ResultMaxAggregateOutputType | null
  }

  export type ResultAvgAggregateOutputType = {
    grid: number | null
    position: number | null
    points: number | null
  }

  export type ResultSumAggregateOutputType = {
    grid: number | null
    position: number | null
    points: number | null
  }

  export type ResultMinAggregateOutputType = {
    id: string | null
    raceId: string | null
    driverId: string | null
    constructorId: string | null
    grid: number | null
    position: number | null
    positionText: string | null
    points: number | null
    status: string | null
    fastestLapTime: string | null
  }

  export type ResultMaxAggregateOutputType = {
    id: string | null
    raceId: string | null
    driverId: string | null
    constructorId: string | null
    grid: number | null
    position: number | null
    positionText: string | null
    points: number | null
    status: string | null
    fastestLapTime: string | null
  }

  export type ResultCountAggregateOutputType = {
    id: number
    raceId: number
    driverId: number
    constructorId: number
    grid: number
    position: number
    positionText: number
    points: number
    status: number
    fastestLapTime: number
    _all: number
  }


  export type ResultAvgAggregateInputType = {
    grid?: true
    position?: true
    points?: true
  }

  export type ResultSumAggregateInputType = {
    grid?: true
    position?: true
    points?: true
  }

  export type ResultMinAggregateInputType = {
    id?: true
    raceId?: true
    driverId?: true
    constructorId?: true
    grid?: true
    position?: true
    positionText?: true
    points?: true
    status?: true
    fastestLapTime?: true
  }

  export type ResultMaxAggregateInputType = {
    id?: true
    raceId?: true
    driverId?: true
    constructorId?: true
    grid?: true
    position?: true
    positionText?: true
    points?: true
    status?: true
    fastestLapTime?: true
  }

  export type ResultCountAggregateInputType = {
    id?: true
    raceId?: true
    driverId?: true
    constructorId?: true
    grid?: true
    position?: true
    positionText?: true
    points?: true
    status?: true
    fastestLapTime?: true
    _all?: true
  }

  export type ResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Result to aggregate.
     */
    where?: ResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Results to fetch.
     */
    orderBy?: ResultOrderByWithRelationInput | ResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Results from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Results.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Results
    **/
    _count?: true | ResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ResultMaxAggregateInputType
  }

  export type GetResultAggregateType<T extends ResultAggregateArgs> = {
        [P in keyof T & keyof AggregateResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateResult[P]>
      : GetScalarType<T[P], AggregateResult[P]>
  }




  export type ResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ResultWhereInput
    orderBy?: ResultOrderByWithAggregationInput | ResultOrderByWithAggregationInput[]
    by: ResultScalarFieldEnum[] | ResultScalarFieldEnum
    having?: ResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ResultCountAggregateInputType | true
    _avg?: ResultAvgAggregateInputType
    _sum?: ResultSumAggregateInputType
    _min?: ResultMinAggregateInputType
    _max?: ResultMaxAggregateInputType
  }

  export type ResultGroupByOutputType = {
    id: string
    raceId: string
    driverId: string
    constructorId: string
    grid: number
    position: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime: string | null
    _count: ResultCountAggregateOutputType | null
    _avg: ResultAvgAggregateOutputType | null
    _sum: ResultSumAggregateOutputType | null
    _min: ResultMinAggregateOutputType | null
    _max: ResultMaxAggregateOutputType | null
  }

  type GetResultGroupByPayload<T extends ResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ResultGroupByOutputType[P]>
            : GetScalarType<T[P], ResultGroupByOutputType[P]>
        }
      >
    >


  export type ResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    constructorId?: boolean
    grid?: boolean
    position?: boolean
    positionText?: boolean
    points?: boolean
    status?: boolean
    fastestLapTime?: boolean
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["result"]>

  export type ResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    constructorId?: boolean
    grid?: boolean
    position?: boolean
    positionText?: boolean
    points?: boolean
    status?: boolean
    fastestLapTime?: boolean
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["result"]>

  export type ResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    constructorId?: boolean
    grid?: boolean
    position?: boolean
    positionText?: boolean
    points?: boolean
    status?: boolean
    fastestLapTime?: boolean
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["result"]>

  export type ResultSelectScalar = {
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    constructorId?: boolean
    grid?: boolean
    position?: boolean
    positionText?: boolean
    points?: boolean
    status?: boolean
    fastestLapTime?: boolean
  }

  export type ResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "raceId" | "driverId" | "constructorId" | "grid" | "position" | "positionText" | "points" | "status" | "fastestLapTime", ExtArgs["result"]["result"]>
  export type ResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }
  export type ResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }
  export type ResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }

  export type $ResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Result"
    objects: {
      race: Prisma.$RacePayload<ExtArgs>
      driver: Prisma.$DriverPayload<ExtArgs>
      constructor: Prisma.$ConstructorPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      raceId: string
      driverId: string
      constructorId: string
      grid: number
      position: number | null
      positionText: string
      points: number
      status: string
      fastestLapTime: string | null
    }, ExtArgs["result"]["result"]>
    composites: {}
  }

  type ResultGetPayload<S extends boolean | null | undefined | ResultDefaultArgs> = $Result.GetResult<Prisma.$ResultPayload, S>

  type ResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ResultCountAggregateInputType | true
    }

  export interface ResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Result'], meta: { name: 'Result' } }
    /**
     * Find zero or one Result that matches the filter.
     * @param {ResultFindUniqueArgs} args - Arguments to find a Result
     * @example
     * // Get one Result
     * const result = await prisma.result.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ResultFindUniqueArgs>(args: SelectSubset<T, ResultFindUniqueArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Result that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ResultFindUniqueOrThrowArgs} args - Arguments to find a Result
     * @example
     * // Get one Result
     * const result = await prisma.result.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ResultFindUniqueOrThrowArgs>(args: SelectSubset<T, ResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Result that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultFindFirstArgs} args - Arguments to find a Result
     * @example
     * // Get one Result
     * const result = await prisma.result.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ResultFindFirstArgs>(args?: SelectSubset<T, ResultFindFirstArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Result that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultFindFirstOrThrowArgs} args - Arguments to find a Result
     * @example
     * // Get one Result
     * const result = await prisma.result.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ResultFindFirstOrThrowArgs>(args?: SelectSubset<T, ResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Results that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Results
     * const results = await prisma.result.findMany()
     * 
     * // Get first 10 Results
     * const results = await prisma.result.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const resultWithIdOnly = await prisma.result.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ResultFindManyArgs>(args?: SelectSubset<T, ResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Result.
     * @param {ResultCreateArgs} args - Arguments to create a Result.
     * @example
     * // Create one Result
     * const Result = await prisma.result.create({
     *   data: {
     *     // ... data to create a Result
     *   }
     * })
     * 
     */
    create<T extends ResultCreateArgs>(args: SelectSubset<T, ResultCreateArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Results.
     * @param {ResultCreateManyArgs} args - Arguments to create many Results.
     * @example
     * // Create many Results
     * const result = await prisma.result.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ResultCreateManyArgs>(args?: SelectSubset<T, ResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Results and returns the data saved in the database.
     * @param {ResultCreateManyAndReturnArgs} args - Arguments to create many Results.
     * @example
     * // Create many Results
     * const result = await prisma.result.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Results and only return the `id`
     * const resultWithIdOnly = await prisma.result.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ResultCreateManyAndReturnArgs>(args?: SelectSubset<T, ResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Result.
     * @param {ResultDeleteArgs} args - Arguments to delete one Result.
     * @example
     * // Delete one Result
     * const Result = await prisma.result.delete({
     *   where: {
     *     // ... filter to delete one Result
     *   }
     * })
     * 
     */
    delete<T extends ResultDeleteArgs>(args: SelectSubset<T, ResultDeleteArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Result.
     * @param {ResultUpdateArgs} args - Arguments to update one Result.
     * @example
     * // Update one Result
     * const result = await prisma.result.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ResultUpdateArgs>(args: SelectSubset<T, ResultUpdateArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Results.
     * @param {ResultDeleteManyArgs} args - Arguments to filter Results to delete.
     * @example
     * // Delete a few Results
     * const { count } = await prisma.result.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ResultDeleteManyArgs>(args?: SelectSubset<T, ResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Results.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Results
     * const result = await prisma.result.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ResultUpdateManyArgs>(args: SelectSubset<T, ResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Results and returns the data updated in the database.
     * @param {ResultUpdateManyAndReturnArgs} args - Arguments to update many Results.
     * @example
     * // Update many Results
     * const result = await prisma.result.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Results and only return the `id`
     * const resultWithIdOnly = await prisma.result.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ResultUpdateManyAndReturnArgs>(args: SelectSubset<T, ResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Result.
     * @param {ResultUpsertArgs} args - Arguments to update or create a Result.
     * @example
     * // Update or create a Result
     * const result = await prisma.result.upsert({
     *   create: {
     *     // ... data to create a Result
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Result we want to update
     *   }
     * })
     */
    upsert<T extends ResultUpsertArgs>(args: SelectSubset<T, ResultUpsertArgs<ExtArgs>>): Prisma__ResultClient<$Result.GetResult<Prisma.$ResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Results.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultCountArgs} args - Arguments to filter Results to count.
     * @example
     * // Count the number of Results
     * const count = await prisma.result.count({
     *   where: {
     *     // ... the filter for the Results we want to count
     *   }
     * })
    **/
    count<T extends ResultCountArgs>(
      args?: Subset<T, ResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Result.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ResultAggregateArgs>(args: Subset<T, ResultAggregateArgs>): Prisma.PrismaPromise<GetResultAggregateType<T>>

    /**
     * Group by Result.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ResultGroupByArgs['orderBy'] }
        : { orderBy?: ResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Result model
   */
  readonly fields: ResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Result.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    race<T extends RaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RaceDefaultArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    driver<T extends DriverDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DriverDefaultArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    constructor<T extends ConstructorDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ConstructorDefaultArgs<ExtArgs>>)
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Result model
   */
  interface ResultFieldRefs {
    readonly id: FieldRef<"Result", 'String'>
    readonly raceId: FieldRef<"Result", 'String'>
    readonly driverId: FieldRef<"Result", 'String'>
    readonly constructorId: FieldRef<"Result", 'String'>
    readonly grid: FieldRef<"Result", 'Int'>
    readonly position: FieldRef<"Result", 'Int'>
    readonly positionText: FieldRef<"Result", 'String'>
    readonly points: FieldRef<"Result", 'Float'>
    readonly status: FieldRef<"Result", 'String'>
    readonly fastestLapTime: FieldRef<"Result", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Result findUnique
   */
  export type ResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * Filter, which Result to fetch.
     */
    where: ResultWhereUniqueInput
  }

  /**
   * Result findUniqueOrThrow
   */
  export type ResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * Filter, which Result to fetch.
     */
    where: ResultWhereUniqueInput
  }

  /**
   * Result findFirst
   */
  export type ResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * Filter, which Result to fetch.
     */
    where?: ResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Results to fetch.
     */
    orderBy?: ResultOrderByWithRelationInput | ResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Results.
     */
    cursor?: ResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Results from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Results.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Results.
     */
    distinct?: ResultScalarFieldEnum | ResultScalarFieldEnum[]
  }

  /**
   * Result findFirstOrThrow
   */
  export type ResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * Filter, which Result to fetch.
     */
    where?: ResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Results to fetch.
     */
    orderBy?: ResultOrderByWithRelationInput | ResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Results.
     */
    cursor?: ResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Results from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Results.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Results.
     */
    distinct?: ResultScalarFieldEnum | ResultScalarFieldEnum[]
  }

  /**
   * Result findMany
   */
  export type ResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * Filter, which Results to fetch.
     */
    where?: ResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Results to fetch.
     */
    orderBy?: ResultOrderByWithRelationInput | ResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Results.
     */
    cursor?: ResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Results from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Results.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Results.
     */
    distinct?: ResultScalarFieldEnum | ResultScalarFieldEnum[]
  }

  /**
   * Result create
   */
  export type ResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * The data needed to create a Result.
     */
    data: XOR<ResultCreateInput, ResultUncheckedCreateInput>
  }

  /**
   * Result createMany
   */
  export type ResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Results.
     */
    data: ResultCreateManyInput | ResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Result createManyAndReturn
   */
  export type ResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * The data used to create many Results.
     */
    data: ResultCreateManyInput | ResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Result update
   */
  export type ResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * The data needed to update a Result.
     */
    data: XOR<ResultUpdateInput, ResultUncheckedUpdateInput>
    /**
     * Choose, which Result to update.
     */
    where: ResultWhereUniqueInput
  }

  /**
   * Result updateMany
   */
  export type ResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Results.
     */
    data: XOR<ResultUpdateManyMutationInput, ResultUncheckedUpdateManyInput>
    /**
     * Filter which Results to update
     */
    where?: ResultWhereInput
    /**
     * Limit how many Results to update.
     */
    limit?: number
  }

  /**
   * Result updateManyAndReturn
   */
  export type ResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * The data used to update Results.
     */
    data: XOR<ResultUpdateManyMutationInput, ResultUncheckedUpdateManyInput>
    /**
     * Filter which Results to update
     */
    where?: ResultWhereInput
    /**
     * Limit how many Results to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Result upsert
   */
  export type ResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * The filter to search for the Result to update in case it exists.
     */
    where: ResultWhereUniqueInput
    /**
     * In case the Result found by the `where` argument doesn't exist, create a new Result with this data.
     */
    create: XOR<ResultCreateInput, ResultUncheckedCreateInput>
    /**
     * In case the Result was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ResultUpdateInput, ResultUncheckedUpdateInput>
  }

  /**
   * Result delete
   */
  export type ResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
    /**
     * Filter which Result to delete.
     */
    where: ResultWhereUniqueInput
  }

  /**
   * Result deleteMany
   */
  export type ResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Results to delete
     */
    where?: ResultWhereInput
    /**
     * Limit how many Results to delete.
     */
    limit?: number
  }

  /**
   * Result without action
   */
  export type ResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Result
     */
    select?: ResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Result
     */
    omit?: ResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ResultInclude<ExtArgs> | null
  }


  /**
   * Model LapTime
   */

  export type AggregateLapTime = {
    _count: LapTimeCountAggregateOutputType | null
    _avg: LapTimeAvgAggregateOutputType | null
    _sum: LapTimeSumAggregateOutputType | null
    _min: LapTimeMinAggregateOutputType | null
    _max: LapTimeMaxAggregateOutputType | null
  }

  export type LapTimeAvgAggregateOutputType = {
    lap: number | null
    timeMs: number | null
  }

  export type LapTimeSumAggregateOutputType = {
    lap: number | null
    timeMs: number | null
  }

  export type LapTimeMinAggregateOutputType = {
    id: string | null
    raceId: string | null
    driverId: string | null
    lap: number | null
    timeMs: number | null
  }

  export type LapTimeMaxAggregateOutputType = {
    id: string | null
    raceId: string | null
    driverId: string | null
    lap: number | null
    timeMs: number | null
  }

  export type LapTimeCountAggregateOutputType = {
    id: number
    raceId: number
    driverId: number
    lap: number
    timeMs: number
    _all: number
  }


  export type LapTimeAvgAggregateInputType = {
    lap?: true
    timeMs?: true
  }

  export type LapTimeSumAggregateInputType = {
    lap?: true
    timeMs?: true
  }

  export type LapTimeMinAggregateInputType = {
    id?: true
    raceId?: true
    driverId?: true
    lap?: true
    timeMs?: true
  }

  export type LapTimeMaxAggregateInputType = {
    id?: true
    raceId?: true
    driverId?: true
    lap?: true
    timeMs?: true
  }

  export type LapTimeCountAggregateInputType = {
    id?: true
    raceId?: true
    driverId?: true
    lap?: true
    timeMs?: true
    _all?: true
  }

  export type LapTimeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LapTime to aggregate.
     */
    where?: LapTimeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LapTimes to fetch.
     */
    orderBy?: LapTimeOrderByWithRelationInput | LapTimeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LapTimeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LapTimes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LapTimes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LapTimes
    **/
    _count?: true | LapTimeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LapTimeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LapTimeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LapTimeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LapTimeMaxAggregateInputType
  }

  export type GetLapTimeAggregateType<T extends LapTimeAggregateArgs> = {
        [P in keyof T & keyof AggregateLapTime]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLapTime[P]>
      : GetScalarType<T[P], AggregateLapTime[P]>
  }




  export type LapTimeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LapTimeWhereInput
    orderBy?: LapTimeOrderByWithAggregationInput | LapTimeOrderByWithAggregationInput[]
    by: LapTimeScalarFieldEnum[] | LapTimeScalarFieldEnum
    having?: LapTimeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LapTimeCountAggregateInputType | true
    _avg?: LapTimeAvgAggregateInputType
    _sum?: LapTimeSumAggregateInputType
    _min?: LapTimeMinAggregateInputType
    _max?: LapTimeMaxAggregateInputType
  }

  export type LapTimeGroupByOutputType = {
    id: string
    raceId: string
    driverId: string
    lap: number
    timeMs: number
    _count: LapTimeCountAggregateOutputType | null
    _avg: LapTimeAvgAggregateOutputType | null
    _sum: LapTimeSumAggregateOutputType | null
    _min: LapTimeMinAggregateOutputType | null
    _max: LapTimeMaxAggregateOutputType | null
  }

  type GetLapTimeGroupByPayload<T extends LapTimeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LapTimeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LapTimeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LapTimeGroupByOutputType[P]>
            : GetScalarType<T[P], LapTimeGroupByOutputType[P]>
        }
      >
    >


  export type LapTimeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    lap?: boolean
    timeMs?: boolean
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["lapTime"]>

  export type LapTimeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    lap?: boolean
    timeMs?: boolean
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["lapTime"]>

  export type LapTimeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    lap?: boolean
    timeMs?: boolean
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["lapTime"]>

  export type LapTimeSelectScalar = {
    id?: boolean
    raceId?: boolean
    driverId?: boolean
    lap?: boolean
    timeMs?: boolean
  }

  export type LapTimeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "raceId" | "driverId" | "lap" | "timeMs", ExtArgs["result"]["lapTime"]>
  export type LapTimeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type LapTimeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type LapTimeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    race?: boolean | RaceDefaultArgs<ExtArgs>
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }

  export type $LapTimePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LapTime"
    objects: {
      race: Prisma.$RacePayload<ExtArgs>
      driver: Prisma.$DriverPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      raceId: string
      driverId: string
      lap: number
      timeMs: number
    }, ExtArgs["result"]["lapTime"]>
    composites: {}
  }

  type LapTimeGetPayload<S extends boolean | null | undefined | LapTimeDefaultArgs> = $Result.GetResult<Prisma.$LapTimePayload, S>

  type LapTimeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LapTimeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LapTimeCountAggregateInputType | true
    }

  export interface LapTimeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LapTime'], meta: { name: 'LapTime' } }
    /**
     * Find zero or one LapTime that matches the filter.
     * @param {LapTimeFindUniqueArgs} args - Arguments to find a LapTime
     * @example
     * // Get one LapTime
     * const lapTime = await prisma.lapTime.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LapTimeFindUniqueArgs>(args: SelectSubset<T, LapTimeFindUniqueArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LapTime that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LapTimeFindUniqueOrThrowArgs} args - Arguments to find a LapTime
     * @example
     * // Get one LapTime
     * const lapTime = await prisma.lapTime.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LapTimeFindUniqueOrThrowArgs>(args: SelectSubset<T, LapTimeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LapTime that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LapTimeFindFirstArgs} args - Arguments to find a LapTime
     * @example
     * // Get one LapTime
     * const lapTime = await prisma.lapTime.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LapTimeFindFirstArgs>(args?: SelectSubset<T, LapTimeFindFirstArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LapTime that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LapTimeFindFirstOrThrowArgs} args - Arguments to find a LapTime
     * @example
     * // Get one LapTime
     * const lapTime = await prisma.lapTime.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LapTimeFindFirstOrThrowArgs>(args?: SelectSubset<T, LapTimeFindFirstOrThrowArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LapTimes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LapTimeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LapTimes
     * const lapTimes = await prisma.lapTime.findMany()
     * 
     * // Get first 10 LapTimes
     * const lapTimes = await prisma.lapTime.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const lapTimeWithIdOnly = await prisma.lapTime.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LapTimeFindManyArgs>(args?: SelectSubset<T, LapTimeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LapTime.
     * @param {LapTimeCreateArgs} args - Arguments to create a LapTime.
     * @example
     * // Create one LapTime
     * const LapTime = await prisma.lapTime.create({
     *   data: {
     *     // ... data to create a LapTime
     *   }
     * })
     * 
     */
    create<T extends LapTimeCreateArgs>(args: SelectSubset<T, LapTimeCreateArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LapTimes.
     * @param {LapTimeCreateManyArgs} args - Arguments to create many LapTimes.
     * @example
     * // Create many LapTimes
     * const lapTime = await prisma.lapTime.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LapTimeCreateManyArgs>(args?: SelectSubset<T, LapTimeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LapTimes and returns the data saved in the database.
     * @param {LapTimeCreateManyAndReturnArgs} args - Arguments to create many LapTimes.
     * @example
     * // Create many LapTimes
     * const lapTime = await prisma.lapTime.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LapTimes and only return the `id`
     * const lapTimeWithIdOnly = await prisma.lapTime.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LapTimeCreateManyAndReturnArgs>(args?: SelectSubset<T, LapTimeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LapTime.
     * @param {LapTimeDeleteArgs} args - Arguments to delete one LapTime.
     * @example
     * // Delete one LapTime
     * const LapTime = await prisma.lapTime.delete({
     *   where: {
     *     // ... filter to delete one LapTime
     *   }
     * })
     * 
     */
    delete<T extends LapTimeDeleteArgs>(args: SelectSubset<T, LapTimeDeleteArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LapTime.
     * @param {LapTimeUpdateArgs} args - Arguments to update one LapTime.
     * @example
     * // Update one LapTime
     * const lapTime = await prisma.lapTime.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LapTimeUpdateArgs>(args: SelectSubset<T, LapTimeUpdateArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LapTimes.
     * @param {LapTimeDeleteManyArgs} args - Arguments to filter LapTimes to delete.
     * @example
     * // Delete a few LapTimes
     * const { count } = await prisma.lapTime.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LapTimeDeleteManyArgs>(args?: SelectSubset<T, LapTimeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LapTimes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LapTimeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LapTimes
     * const lapTime = await prisma.lapTime.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LapTimeUpdateManyArgs>(args: SelectSubset<T, LapTimeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LapTimes and returns the data updated in the database.
     * @param {LapTimeUpdateManyAndReturnArgs} args - Arguments to update many LapTimes.
     * @example
     * // Update many LapTimes
     * const lapTime = await prisma.lapTime.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LapTimes and only return the `id`
     * const lapTimeWithIdOnly = await prisma.lapTime.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LapTimeUpdateManyAndReturnArgs>(args: SelectSubset<T, LapTimeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LapTime.
     * @param {LapTimeUpsertArgs} args - Arguments to update or create a LapTime.
     * @example
     * // Update or create a LapTime
     * const lapTime = await prisma.lapTime.upsert({
     *   create: {
     *     // ... data to create a LapTime
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LapTime we want to update
     *   }
     * })
     */
    upsert<T extends LapTimeUpsertArgs>(args: SelectSubset<T, LapTimeUpsertArgs<ExtArgs>>): Prisma__LapTimeClient<$Result.GetResult<Prisma.$LapTimePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LapTimes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LapTimeCountArgs} args - Arguments to filter LapTimes to count.
     * @example
     * // Count the number of LapTimes
     * const count = await prisma.lapTime.count({
     *   where: {
     *     // ... the filter for the LapTimes we want to count
     *   }
     * })
    **/
    count<T extends LapTimeCountArgs>(
      args?: Subset<T, LapTimeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LapTimeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LapTime.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LapTimeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LapTimeAggregateArgs>(args: Subset<T, LapTimeAggregateArgs>): Prisma.PrismaPromise<GetLapTimeAggregateType<T>>

    /**
     * Group by LapTime.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LapTimeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LapTimeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LapTimeGroupByArgs['orderBy'] }
        : { orderBy?: LapTimeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LapTimeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLapTimeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LapTime model
   */
  readonly fields: LapTimeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LapTime.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LapTimeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    race<T extends RaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RaceDefaultArgs<ExtArgs>>): Prisma__RaceClient<$Result.GetResult<Prisma.$RacePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    driver<T extends DriverDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DriverDefaultArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LapTime model
   */
  interface LapTimeFieldRefs {
    readonly id: FieldRef<"LapTime", 'String'>
    readonly raceId: FieldRef<"LapTime", 'String'>
    readonly driverId: FieldRef<"LapTime", 'String'>
    readonly lap: FieldRef<"LapTime", 'Int'>
    readonly timeMs: FieldRef<"LapTime", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * LapTime findUnique
   */
  export type LapTimeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * Filter, which LapTime to fetch.
     */
    where: LapTimeWhereUniqueInput
  }

  /**
   * LapTime findUniqueOrThrow
   */
  export type LapTimeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * Filter, which LapTime to fetch.
     */
    where: LapTimeWhereUniqueInput
  }

  /**
   * LapTime findFirst
   */
  export type LapTimeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * Filter, which LapTime to fetch.
     */
    where?: LapTimeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LapTimes to fetch.
     */
    orderBy?: LapTimeOrderByWithRelationInput | LapTimeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LapTimes.
     */
    cursor?: LapTimeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LapTimes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LapTimes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LapTimes.
     */
    distinct?: LapTimeScalarFieldEnum | LapTimeScalarFieldEnum[]
  }

  /**
   * LapTime findFirstOrThrow
   */
  export type LapTimeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * Filter, which LapTime to fetch.
     */
    where?: LapTimeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LapTimes to fetch.
     */
    orderBy?: LapTimeOrderByWithRelationInput | LapTimeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LapTimes.
     */
    cursor?: LapTimeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LapTimes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LapTimes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LapTimes.
     */
    distinct?: LapTimeScalarFieldEnum | LapTimeScalarFieldEnum[]
  }

  /**
   * LapTime findMany
   */
  export type LapTimeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * Filter, which LapTimes to fetch.
     */
    where?: LapTimeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LapTimes to fetch.
     */
    orderBy?: LapTimeOrderByWithRelationInput | LapTimeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LapTimes.
     */
    cursor?: LapTimeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LapTimes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LapTimes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LapTimes.
     */
    distinct?: LapTimeScalarFieldEnum | LapTimeScalarFieldEnum[]
  }

  /**
   * LapTime create
   */
  export type LapTimeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * The data needed to create a LapTime.
     */
    data: XOR<LapTimeCreateInput, LapTimeUncheckedCreateInput>
  }

  /**
   * LapTime createMany
   */
  export type LapTimeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LapTimes.
     */
    data: LapTimeCreateManyInput | LapTimeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LapTime createManyAndReturn
   */
  export type LapTimeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * The data used to create many LapTimes.
     */
    data: LapTimeCreateManyInput | LapTimeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LapTime update
   */
  export type LapTimeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * The data needed to update a LapTime.
     */
    data: XOR<LapTimeUpdateInput, LapTimeUncheckedUpdateInput>
    /**
     * Choose, which LapTime to update.
     */
    where: LapTimeWhereUniqueInput
  }

  /**
   * LapTime updateMany
   */
  export type LapTimeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LapTimes.
     */
    data: XOR<LapTimeUpdateManyMutationInput, LapTimeUncheckedUpdateManyInput>
    /**
     * Filter which LapTimes to update
     */
    where?: LapTimeWhereInput
    /**
     * Limit how many LapTimes to update.
     */
    limit?: number
  }

  /**
   * LapTime updateManyAndReturn
   */
  export type LapTimeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * The data used to update LapTimes.
     */
    data: XOR<LapTimeUpdateManyMutationInput, LapTimeUncheckedUpdateManyInput>
    /**
     * Filter which LapTimes to update
     */
    where?: LapTimeWhereInput
    /**
     * Limit how many LapTimes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LapTime upsert
   */
  export type LapTimeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * The filter to search for the LapTime to update in case it exists.
     */
    where: LapTimeWhereUniqueInput
    /**
     * In case the LapTime found by the `where` argument doesn't exist, create a new LapTime with this data.
     */
    create: XOR<LapTimeCreateInput, LapTimeUncheckedCreateInput>
    /**
     * In case the LapTime was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LapTimeUpdateInput, LapTimeUncheckedUpdateInput>
  }

  /**
   * LapTime delete
   */
  export type LapTimeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
    /**
     * Filter which LapTime to delete.
     */
    where: LapTimeWhereUniqueInput
  }

  /**
   * LapTime deleteMany
   */
  export type LapTimeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LapTimes to delete
     */
    where?: LapTimeWhereInput
    /**
     * Limit how many LapTimes to delete.
     */
    limit?: number
  }

  /**
   * LapTime without action
   */
  export type LapTimeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LapTime
     */
    select?: LapTimeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LapTime
     */
    omit?: LapTimeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LapTimeInclude<ExtArgs> | null
  }


  /**
   * Model DriverStanding
   */

  export type AggregateDriverStanding = {
    _count: DriverStandingCountAggregateOutputType | null
    _avg: DriverStandingAvgAggregateOutputType | null
    _sum: DriverStandingSumAggregateOutputType | null
    _min: DriverStandingMinAggregateOutputType | null
    _max: DriverStandingMaxAggregateOutputType | null
  }

  export type DriverStandingAvgAggregateOutputType = {
    season: number | null
    round: number | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type DriverStandingSumAggregateOutputType = {
    season: number | null
    round: number | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type DriverStandingMinAggregateOutputType = {
    id: string | null
    season: number | null
    round: number | null
    driverId: string | null
    constructorId: string | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type DriverStandingMaxAggregateOutputType = {
    id: string | null
    season: number | null
    round: number | null
    driverId: string | null
    constructorId: string | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type DriverStandingCountAggregateOutputType = {
    id: number
    season: number
    round: number
    driverId: number
    constructorId: number
    points: number
    position: number
    wins: number
    _all: number
  }


  export type DriverStandingAvgAggregateInputType = {
    season?: true
    round?: true
    points?: true
    position?: true
    wins?: true
  }

  export type DriverStandingSumAggregateInputType = {
    season?: true
    round?: true
    points?: true
    position?: true
    wins?: true
  }

  export type DriverStandingMinAggregateInputType = {
    id?: true
    season?: true
    round?: true
    driverId?: true
    constructorId?: true
    points?: true
    position?: true
    wins?: true
  }

  export type DriverStandingMaxAggregateInputType = {
    id?: true
    season?: true
    round?: true
    driverId?: true
    constructorId?: true
    points?: true
    position?: true
    wins?: true
  }

  export type DriverStandingCountAggregateInputType = {
    id?: true
    season?: true
    round?: true
    driverId?: true
    constructorId?: true
    points?: true
    position?: true
    wins?: true
    _all?: true
  }

  export type DriverStandingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DriverStanding to aggregate.
     */
    where?: DriverStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DriverStandings to fetch.
     */
    orderBy?: DriverStandingOrderByWithRelationInput | DriverStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DriverStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DriverStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DriverStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DriverStandings
    **/
    _count?: true | DriverStandingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DriverStandingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DriverStandingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DriverStandingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DriverStandingMaxAggregateInputType
  }

  export type GetDriverStandingAggregateType<T extends DriverStandingAggregateArgs> = {
        [P in keyof T & keyof AggregateDriverStanding]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDriverStanding[P]>
      : GetScalarType<T[P], AggregateDriverStanding[P]>
  }




  export type DriverStandingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DriverStandingWhereInput
    orderBy?: DriverStandingOrderByWithAggregationInput | DriverStandingOrderByWithAggregationInput[]
    by: DriverStandingScalarFieldEnum[] | DriverStandingScalarFieldEnum
    having?: DriverStandingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DriverStandingCountAggregateInputType | true
    _avg?: DriverStandingAvgAggregateInputType
    _sum?: DriverStandingSumAggregateInputType
    _min?: DriverStandingMinAggregateInputType
    _max?: DriverStandingMaxAggregateInputType
  }

  export type DriverStandingGroupByOutputType = {
    id: string
    season: number
    round: number
    driverId: string
    constructorId: string
    points: number
    position: number
    wins: number
    _count: DriverStandingCountAggregateOutputType | null
    _avg: DriverStandingAvgAggregateOutputType | null
    _sum: DriverStandingSumAggregateOutputType | null
    _min: DriverStandingMinAggregateOutputType | null
    _max: DriverStandingMaxAggregateOutputType | null
  }

  type GetDriverStandingGroupByPayload<T extends DriverStandingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DriverStandingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DriverStandingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DriverStandingGroupByOutputType[P]>
            : GetScalarType<T[P], DriverStandingGroupByOutputType[P]>
        }
      >
    >


  export type DriverStandingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    season?: boolean
    round?: boolean
    driverId?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["driverStanding"]>

  export type DriverStandingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    season?: boolean
    round?: boolean
    driverId?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["driverStanding"]>

  export type DriverStandingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    season?: boolean
    round?: boolean
    driverId?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["driverStanding"]>

  export type DriverStandingSelectScalar = {
    id?: boolean
    season?: boolean
    round?: boolean
    driverId?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
  }

  export type DriverStandingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "season" | "round" | "driverId" | "constructorId" | "points" | "position" | "wins", ExtArgs["result"]["driverStanding"]>
  export type DriverStandingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type DriverStandingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }
  export type DriverStandingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    driver?: boolean | DriverDefaultArgs<ExtArgs>
  }

  export type $DriverStandingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DriverStanding"
    objects: {
      driver: Prisma.$DriverPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      season: number
      round: number
      driverId: string
      constructorId: string
      points: number
      position: number
      wins: number
    }, ExtArgs["result"]["driverStanding"]>
    composites: {}
  }

  type DriverStandingGetPayload<S extends boolean | null | undefined | DriverStandingDefaultArgs> = $Result.GetResult<Prisma.$DriverStandingPayload, S>

  type DriverStandingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DriverStandingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DriverStandingCountAggregateInputType | true
    }

  export interface DriverStandingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DriverStanding'], meta: { name: 'DriverStanding' } }
    /**
     * Find zero or one DriverStanding that matches the filter.
     * @param {DriverStandingFindUniqueArgs} args - Arguments to find a DriverStanding
     * @example
     * // Get one DriverStanding
     * const driverStanding = await prisma.driverStanding.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DriverStandingFindUniqueArgs>(args: SelectSubset<T, DriverStandingFindUniqueArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DriverStanding that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DriverStandingFindUniqueOrThrowArgs} args - Arguments to find a DriverStanding
     * @example
     * // Get one DriverStanding
     * const driverStanding = await prisma.driverStanding.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DriverStandingFindUniqueOrThrowArgs>(args: SelectSubset<T, DriverStandingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DriverStanding that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverStandingFindFirstArgs} args - Arguments to find a DriverStanding
     * @example
     * // Get one DriverStanding
     * const driverStanding = await prisma.driverStanding.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DriverStandingFindFirstArgs>(args?: SelectSubset<T, DriverStandingFindFirstArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DriverStanding that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverStandingFindFirstOrThrowArgs} args - Arguments to find a DriverStanding
     * @example
     * // Get one DriverStanding
     * const driverStanding = await prisma.driverStanding.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DriverStandingFindFirstOrThrowArgs>(args?: SelectSubset<T, DriverStandingFindFirstOrThrowArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DriverStandings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverStandingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DriverStandings
     * const driverStandings = await prisma.driverStanding.findMany()
     * 
     * // Get first 10 DriverStandings
     * const driverStandings = await prisma.driverStanding.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const driverStandingWithIdOnly = await prisma.driverStanding.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DriverStandingFindManyArgs>(args?: SelectSubset<T, DriverStandingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DriverStanding.
     * @param {DriverStandingCreateArgs} args - Arguments to create a DriverStanding.
     * @example
     * // Create one DriverStanding
     * const DriverStanding = await prisma.driverStanding.create({
     *   data: {
     *     // ... data to create a DriverStanding
     *   }
     * })
     * 
     */
    create<T extends DriverStandingCreateArgs>(args: SelectSubset<T, DriverStandingCreateArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DriverStandings.
     * @param {DriverStandingCreateManyArgs} args - Arguments to create many DriverStandings.
     * @example
     * // Create many DriverStandings
     * const driverStanding = await prisma.driverStanding.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DriverStandingCreateManyArgs>(args?: SelectSubset<T, DriverStandingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DriverStandings and returns the data saved in the database.
     * @param {DriverStandingCreateManyAndReturnArgs} args - Arguments to create many DriverStandings.
     * @example
     * // Create many DriverStandings
     * const driverStanding = await prisma.driverStanding.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DriverStandings and only return the `id`
     * const driverStandingWithIdOnly = await prisma.driverStanding.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DriverStandingCreateManyAndReturnArgs>(args?: SelectSubset<T, DriverStandingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DriverStanding.
     * @param {DriverStandingDeleteArgs} args - Arguments to delete one DriverStanding.
     * @example
     * // Delete one DriverStanding
     * const DriverStanding = await prisma.driverStanding.delete({
     *   where: {
     *     // ... filter to delete one DriverStanding
     *   }
     * })
     * 
     */
    delete<T extends DriverStandingDeleteArgs>(args: SelectSubset<T, DriverStandingDeleteArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DriverStanding.
     * @param {DriverStandingUpdateArgs} args - Arguments to update one DriverStanding.
     * @example
     * // Update one DriverStanding
     * const driverStanding = await prisma.driverStanding.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DriverStandingUpdateArgs>(args: SelectSubset<T, DriverStandingUpdateArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DriverStandings.
     * @param {DriverStandingDeleteManyArgs} args - Arguments to filter DriverStandings to delete.
     * @example
     * // Delete a few DriverStandings
     * const { count } = await prisma.driverStanding.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DriverStandingDeleteManyArgs>(args?: SelectSubset<T, DriverStandingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DriverStandings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverStandingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DriverStandings
     * const driverStanding = await prisma.driverStanding.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DriverStandingUpdateManyArgs>(args: SelectSubset<T, DriverStandingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DriverStandings and returns the data updated in the database.
     * @param {DriverStandingUpdateManyAndReturnArgs} args - Arguments to update many DriverStandings.
     * @example
     * // Update many DriverStandings
     * const driverStanding = await prisma.driverStanding.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DriverStandings and only return the `id`
     * const driverStandingWithIdOnly = await prisma.driverStanding.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DriverStandingUpdateManyAndReturnArgs>(args: SelectSubset<T, DriverStandingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DriverStanding.
     * @param {DriverStandingUpsertArgs} args - Arguments to update or create a DriverStanding.
     * @example
     * // Update or create a DriverStanding
     * const driverStanding = await prisma.driverStanding.upsert({
     *   create: {
     *     // ... data to create a DriverStanding
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DriverStanding we want to update
     *   }
     * })
     */
    upsert<T extends DriverStandingUpsertArgs>(args: SelectSubset<T, DriverStandingUpsertArgs<ExtArgs>>): Prisma__DriverStandingClient<$Result.GetResult<Prisma.$DriverStandingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DriverStandings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverStandingCountArgs} args - Arguments to filter DriverStandings to count.
     * @example
     * // Count the number of DriverStandings
     * const count = await prisma.driverStanding.count({
     *   where: {
     *     // ... the filter for the DriverStandings we want to count
     *   }
     * })
    **/
    count<T extends DriverStandingCountArgs>(
      args?: Subset<T, DriverStandingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DriverStandingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DriverStanding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverStandingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DriverStandingAggregateArgs>(args: Subset<T, DriverStandingAggregateArgs>): Prisma.PrismaPromise<GetDriverStandingAggregateType<T>>

    /**
     * Group by DriverStanding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DriverStandingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DriverStandingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DriverStandingGroupByArgs['orderBy'] }
        : { orderBy?: DriverStandingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DriverStandingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDriverStandingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DriverStanding model
   */
  readonly fields: DriverStandingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DriverStanding.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DriverStandingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    driver<T extends DriverDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DriverDefaultArgs<ExtArgs>>): Prisma__DriverClient<$Result.GetResult<Prisma.$DriverPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DriverStanding model
   */
  interface DriverStandingFieldRefs {
    readonly id: FieldRef<"DriverStanding", 'String'>
    readonly season: FieldRef<"DriverStanding", 'Int'>
    readonly round: FieldRef<"DriverStanding", 'Int'>
    readonly driverId: FieldRef<"DriverStanding", 'String'>
    readonly constructorId: FieldRef<"DriverStanding", 'String'>
    readonly points: FieldRef<"DriverStanding", 'Float'>
    readonly position: FieldRef<"DriverStanding", 'Int'>
    readonly wins: FieldRef<"DriverStanding", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * DriverStanding findUnique
   */
  export type DriverStandingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * Filter, which DriverStanding to fetch.
     */
    where: DriverStandingWhereUniqueInput
  }

  /**
   * DriverStanding findUniqueOrThrow
   */
  export type DriverStandingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * Filter, which DriverStanding to fetch.
     */
    where: DriverStandingWhereUniqueInput
  }

  /**
   * DriverStanding findFirst
   */
  export type DriverStandingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * Filter, which DriverStanding to fetch.
     */
    where?: DriverStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DriverStandings to fetch.
     */
    orderBy?: DriverStandingOrderByWithRelationInput | DriverStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DriverStandings.
     */
    cursor?: DriverStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DriverStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DriverStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DriverStandings.
     */
    distinct?: DriverStandingScalarFieldEnum | DriverStandingScalarFieldEnum[]
  }

  /**
   * DriverStanding findFirstOrThrow
   */
  export type DriverStandingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * Filter, which DriverStanding to fetch.
     */
    where?: DriverStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DriverStandings to fetch.
     */
    orderBy?: DriverStandingOrderByWithRelationInput | DriverStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DriverStandings.
     */
    cursor?: DriverStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DriverStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DriverStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DriverStandings.
     */
    distinct?: DriverStandingScalarFieldEnum | DriverStandingScalarFieldEnum[]
  }

  /**
   * DriverStanding findMany
   */
  export type DriverStandingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * Filter, which DriverStandings to fetch.
     */
    where?: DriverStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DriverStandings to fetch.
     */
    orderBy?: DriverStandingOrderByWithRelationInput | DriverStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DriverStandings.
     */
    cursor?: DriverStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DriverStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DriverStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DriverStandings.
     */
    distinct?: DriverStandingScalarFieldEnum | DriverStandingScalarFieldEnum[]
  }

  /**
   * DriverStanding create
   */
  export type DriverStandingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * The data needed to create a DriverStanding.
     */
    data: XOR<DriverStandingCreateInput, DriverStandingUncheckedCreateInput>
  }

  /**
   * DriverStanding createMany
   */
  export type DriverStandingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DriverStandings.
     */
    data: DriverStandingCreateManyInput | DriverStandingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DriverStanding createManyAndReturn
   */
  export type DriverStandingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * The data used to create many DriverStandings.
     */
    data: DriverStandingCreateManyInput | DriverStandingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DriverStanding update
   */
  export type DriverStandingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * The data needed to update a DriverStanding.
     */
    data: XOR<DriverStandingUpdateInput, DriverStandingUncheckedUpdateInput>
    /**
     * Choose, which DriverStanding to update.
     */
    where: DriverStandingWhereUniqueInput
  }

  /**
   * DriverStanding updateMany
   */
  export type DriverStandingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DriverStandings.
     */
    data: XOR<DriverStandingUpdateManyMutationInput, DriverStandingUncheckedUpdateManyInput>
    /**
     * Filter which DriverStandings to update
     */
    where?: DriverStandingWhereInput
    /**
     * Limit how many DriverStandings to update.
     */
    limit?: number
  }

  /**
   * DriverStanding updateManyAndReturn
   */
  export type DriverStandingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * The data used to update DriverStandings.
     */
    data: XOR<DriverStandingUpdateManyMutationInput, DriverStandingUncheckedUpdateManyInput>
    /**
     * Filter which DriverStandings to update
     */
    where?: DriverStandingWhereInput
    /**
     * Limit how many DriverStandings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DriverStanding upsert
   */
  export type DriverStandingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * The filter to search for the DriverStanding to update in case it exists.
     */
    where: DriverStandingWhereUniqueInput
    /**
     * In case the DriverStanding found by the `where` argument doesn't exist, create a new DriverStanding with this data.
     */
    create: XOR<DriverStandingCreateInput, DriverStandingUncheckedCreateInput>
    /**
     * In case the DriverStanding was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DriverStandingUpdateInput, DriverStandingUncheckedUpdateInput>
  }

  /**
   * DriverStanding delete
   */
  export type DriverStandingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
    /**
     * Filter which DriverStanding to delete.
     */
    where: DriverStandingWhereUniqueInput
  }

  /**
   * DriverStanding deleteMany
   */
  export type DriverStandingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DriverStandings to delete
     */
    where?: DriverStandingWhereInput
    /**
     * Limit how many DriverStandings to delete.
     */
    limit?: number
  }

  /**
   * DriverStanding without action
   */
  export type DriverStandingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DriverStanding
     */
    select?: DriverStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DriverStanding
     */
    omit?: DriverStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DriverStandingInclude<ExtArgs> | null
  }


  /**
   * Model ConstructorStanding
   */

  export type AggregateConstructorStanding = {
    _count: ConstructorStandingCountAggregateOutputType | null
    _avg: ConstructorStandingAvgAggregateOutputType | null
    _sum: ConstructorStandingSumAggregateOutputType | null
    _min: ConstructorStandingMinAggregateOutputType | null
    _max: ConstructorStandingMaxAggregateOutputType | null
  }

  export type ConstructorStandingAvgAggregateOutputType = {
    season: number | null
    round: number | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type ConstructorStandingSumAggregateOutputType = {
    season: number | null
    round: number | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type ConstructorStandingMinAggregateOutputType = {
    id: string | null
    season: number | null
    round: number | null
    constructorId: string | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type ConstructorStandingMaxAggregateOutputType = {
    id: string | null
    season: number | null
    round: number | null
    constructorId: string | null
    points: number | null
    position: number | null
    wins: number | null
  }

  export type ConstructorStandingCountAggregateOutputType = {
    id: number
    season: number
    round: number
    constructorId: number
    points: number
    position: number
    wins: number
    _all: number
  }


  export type ConstructorStandingAvgAggregateInputType = {
    season?: true
    round?: true
    points?: true
    position?: true
    wins?: true
  }

  export type ConstructorStandingSumAggregateInputType = {
    season?: true
    round?: true
    points?: true
    position?: true
    wins?: true
  }

  export type ConstructorStandingMinAggregateInputType = {
    id?: true
    season?: true
    round?: true
    constructorId?: true
    points?: true
    position?: true
    wins?: true
  }

  export type ConstructorStandingMaxAggregateInputType = {
    id?: true
    season?: true
    round?: true
    constructorId?: true
    points?: true
    position?: true
    wins?: true
  }

  export type ConstructorStandingCountAggregateInputType = {
    id?: true
    season?: true
    round?: true
    constructorId?: true
    points?: true
    position?: true
    wins?: true
    _all?: true
  }

  export type ConstructorStandingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConstructorStanding to aggregate.
     */
    where?: ConstructorStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConstructorStandings to fetch.
     */
    orderBy?: ConstructorStandingOrderByWithRelationInput | ConstructorStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ConstructorStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConstructorStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConstructorStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ConstructorStandings
    **/
    _count?: true | ConstructorStandingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ConstructorStandingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ConstructorStandingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ConstructorStandingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ConstructorStandingMaxAggregateInputType
  }

  export type GetConstructorStandingAggregateType<T extends ConstructorStandingAggregateArgs> = {
        [P in keyof T & keyof AggregateConstructorStanding]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateConstructorStanding[P]>
      : GetScalarType<T[P], AggregateConstructorStanding[P]>
  }




  export type ConstructorStandingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ConstructorStandingWhereInput
    orderBy?: ConstructorStandingOrderByWithAggregationInput | ConstructorStandingOrderByWithAggregationInput[]
    by: ConstructorStandingScalarFieldEnum[] | ConstructorStandingScalarFieldEnum
    having?: ConstructorStandingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ConstructorStandingCountAggregateInputType | true
    _avg?: ConstructorStandingAvgAggregateInputType
    _sum?: ConstructorStandingSumAggregateInputType
    _min?: ConstructorStandingMinAggregateInputType
    _max?: ConstructorStandingMaxAggregateInputType
  }

  export type ConstructorStandingGroupByOutputType = {
    id: string
    season: number
    round: number
    constructorId: string
    points: number
    position: number
    wins: number
    _count: ConstructorStandingCountAggregateOutputType | null
    _avg: ConstructorStandingAvgAggregateOutputType | null
    _sum: ConstructorStandingSumAggregateOutputType | null
    _min: ConstructorStandingMinAggregateOutputType | null
    _max: ConstructorStandingMaxAggregateOutputType | null
  }

  type GetConstructorStandingGroupByPayload<T extends ConstructorStandingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ConstructorStandingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ConstructorStandingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ConstructorStandingGroupByOutputType[P]>
            : GetScalarType<T[P], ConstructorStandingGroupByOutputType[P]>
        }
      >
    >


  export type ConstructorStandingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    season?: boolean
    round?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["constructorStanding"]>

  export type ConstructorStandingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    season?: boolean
    round?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["constructorStanding"]>

  export type ConstructorStandingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    season?: boolean
    round?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["constructorStanding"]>

  export type ConstructorStandingSelectScalar = {
    id?: boolean
    season?: boolean
    round?: boolean
    constructorId?: boolean
    points?: boolean
    position?: boolean
    wins?: boolean
  }

  export type ConstructorStandingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "season" | "round" | "constructorId" | "points" | "position" | "wins", ExtArgs["result"]["constructorStanding"]>
  export type ConstructorStandingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }
  export type ConstructorStandingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }
  export type ConstructorStandingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    constructor?: boolean | ConstructorDefaultArgs<ExtArgs>
  }

  export type $ConstructorStandingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ConstructorStanding"
    objects: {
      constructor: Prisma.$ConstructorPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      season: number
      round: number
      constructorId: string
      points: number
      position: number
      wins: number
    }, ExtArgs["result"]["constructorStanding"]>
    composites: {}
  }

  type ConstructorStandingGetPayload<S extends boolean | null | undefined | ConstructorStandingDefaultArgs> = $Result.GetResult<Prisma.$ConstructorStandingPayload, S>

  type ConstructorStandingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ConstructorStandingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ConstructorStandingCountAggregateInputType | true
    }

  export interface ConstructorStandingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ConstructorStanding'], meta: { name: 'ConstructorStanding' } }
    /**
     * Find zero or one ConstructorStanding that matches the filter.
     * @param {ConstructorStandingFindUniqueArgs} args - Arguments to find a ConstructorStanding
     * @example
     * // Get one ConstructorStanding
     * const constructorStanding = await prisma.constructorStanding.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ConstructorStandingFindUniqueArgs>(args: SelectSubset<T, ConstructorStandingFindUniqueArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ConstructorStanding that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ConstructorStandingFindUniqueOrThrowArgs} args - Arguments to find a ConstructorStanding
     * @example
     * // Get one ConstructorStanding
     * const constructorStanding = await prisma.constructorStanding.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ConstructorStandingFindUniqueOrThrowArgs>(args: SelectSubset<T, ConstructorStandingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConstructorStanding that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorStandingFindFirstArgs} args - Arguments to find a ConstructorStanding
     * @example
     * // Get one ConstructorStanding
     * const constructorStanding = await prisma.constructorStanding.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ConstructorStandingFindFirstArgs>(args?: SelectSubset<T, ConstructorStandingFindFirstArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ConstructorStanding that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorStandingFindFirstOrThrowArgs} args - Arguments to find a ConstructorStanding
     * @example
     * // Get one ConstructorStanding
     * const constructorStanding = await prisma.constructorStanding.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ConstructorStandingFindFirstOrThrowArgs>(args?: SelectSubset<T, ConstructorStandingFindFirstOrThrowArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ConstructorStandings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorStandingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ConstructorStandings
     * const constructorStandings = await prisma.constructorStanding.findMany()
     * 
     * // Get first 10 ConstructorStandings
     * const constructorStandings = await prisma.constructorStanding.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const constructorStandingWithIdOnly = await prisma.constructorStanding.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ConstructorStandingFindManyArgs>(args?: SelectSubset<T, ConstructorStandingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ConstructorStanding.
     * @param {ConstructorStandingCreateArgs} args - Arguments to create a ConstructorStanding.
     * @example
     * // Create one ConstructorStanding
     * const ConstructorStanding = await prisma.constructorStanding.create({
     *   data: {
     *     // ... data to create a ConstructorStanding
     *   }
     * })
     * 
     */
    create<T extends ConstructorStandingCreateArgs>(args: SelectSubset<T, ConstructorStandingCreateArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ConstructorStandings.
     * @param {ConstructorStandingCreateManyArgs} args - Arguments to create many ConstructorStandings.
     * @example
     * // Create many ConstructorStandings
     * const constructorStanding = await prisma.constructorStanding.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ConstructorStandingCreateManyArgs>(args?: SelectSubset<T, ConstructorStandingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ConstructorStandings and returns the data saved in the database.
     * @param {ConstructorStandingCreateManyAndReturnArgs} args - Arguments to create many ConstructorStandings.
     * @example
     * // Create many ConstructorStandings
     * const constructorStanding = await prisma.constructorStanding.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ConstructorStandings and only return the `id`
     * const constructorStandingWithIdOnly = await prisma.constructorStanding.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ConstructorStandingCreateManyAndReturnArgs>(args?: SelectSubset<T, ConstructorStandingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ConstructorStanding.
     * @param {ConstructorStandingDeleteArgs} args - Arguments to delete one ConstructorStanding.
     * @example
     * // Delete one ConstructorStanding
     * const ConstructorStanding = await prisma.constructorStanding.delete({
     *   where: {
     *     // ... filter to delete one ConstructorStanding
     *   }
     * })
     * 
     */
    delete<T extends ConstructorStandingDeleteArgs>(args: SelectSubset<T, ConstructorStandingDeleteArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ConstructorStanding.
     * @param {ConstructorStandingUpdateArgs} args - Arguments to update one ConstructorStanding.
     * @example
     * // Update one ConstructorStanding
     * const constructorStanding = await prisma.constructorStanding.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ConstructorStandingUpdateArgs>(args: SelectSubset<T, ConstructorStandingUpdateArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ConstructorStandings.
     * @param {ConstructorStandingDeleteManyArgs} args - Arguments to filter ConstructorStandings to delete.
     * @example
     * // Delete a few ConstructorStandings
     * const { count } = await prisma.constructorStanding.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ConstructorStandingDeleteManyArgs>(args?: SelectSubset<T, ConstructorStandingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConstructorStandings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorStandingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ConstructorStandings
     * const constructorStanding = await prisma.constructorStanding.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ConstructorStandingUpdateManyArgs>(args: SelectSubset<T, ConstructorStandingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ConstructorStandings and returns the data updated in the database.
     * @param {ConstructorStandingUpdateManyAndReturnArgs} args - Arguments to update many ConstructorStandings.
     * @example
     * // Update many ConstructorStandings
     * const constructorStanding = await prisma.constructorStanding.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ConstructorStandings and only return the `id`
     * const constructorStandingWithIdOnly = await prisma.constructorStanding.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ConstructorStandingUpdateManyAndReturnArgs>(args: SelectSubset<T, ConstructorStandingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ConstructorStanding.
     * @param {ConstructorStandingUpsertArgs} args - Arguments to update or create a ConstructorStanding.
     * @example
     * // Update or create a ConstructorStanding
     * const constructorStanding = await prisma.constructorStanding.upsert({
     *   create: {
     *     // ... data to create a ConstructorStanding
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ConstructorStanding we want to update
     *   }
     * })
     */
    upsert<T extends ConstructorStandingUpsertArgs>(args: SelectSubset<T, ConstructorStandingUpsertArgs<ExtArgs>>): Prisma__ConstructorStandingClient<$Result.GetResult<Prisma.$ConstructorStandingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ConstructorStandings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorStandingCountArgs} args - Arguments to filter ConstructorStandings to count.
     * @example
     * // Count the number of ConstructorStandings
     * const count = await prisma.constructorStanding.count({
     *   where: {
     *     // ... the filter for the ConstructorStandings we want to count
     *   }
     * })
    **/
    count<T extends ConstructorStandingCountArgs>(
      args?: Subset<T, ConstructorStandingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ConstructorStandingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ConstructorStanding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorStandingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ConstructorStandingAggregateArgs>(args: Subset<T, ConstructorStandingAggregateArgs>): Prisma.PrismaPromise<GetConstructorStandingAggregateType<T>>

    /**
     * Group by ConstructorStanding.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ConstructorStandingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ConstructorStandingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ConstructorStandingGroupByArgs['orderBy'] }
        : { orderBy?: ConstructorStandingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ConstructorStandingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConstructorStandingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ConstructorStanding model
   */
  readonly fields: ConstructorStandingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ConstructorStanding.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ConstructorStandingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    constructor<T extends ConstructorDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ConstructorDefaultArgs<ExtArgs>>)
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ConstructorStanding model
   */
  interface ConstructorStandingFieldRefs {
    readonly id: FieldRef<"ConstructorStanding", 'String'>
    readonly season: FieldRef<"ConstructorStanding", 'Int'>
    readonly round: FieldRef<"ConstructorStanding", 'Int'>
    readonly constructorId: FieldRef<"ConstructorStanding", 'String'>
    readonly points: FieldRef<"ConstructorStanding", 'Float'>
    readonly position: FieldRef<"ConstructorStanding", 'Int'>
    readonly wins: FieldRef<"ConstructorStanding", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ConstructorStanding findUnique
   */
  export type ConstructorStandingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * Filter, which ConstructorStanding to fetch.
     */
    where: ConstructorStandingWhereUniqueInput
  }

  /**
   * ConstructorStanding findUniqueOrThrow
   */
  export type ConstructorStandingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * Filter, which ConstructorStanding to fetch.
     */
    where: ConstructorStandingWhereUniqueInput
  }

  /**
   * ConstructorStanding findFirst
   */
  export type ConstructorStandingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * Filter, which ConstructorStanding to fetch.
     */
    where?: ConstructorStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConstructorStandings to fetch.
     */
    orderBy?: ConstructorStandingOrderByWithRelationInput | ConstructorStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConstructorStandings.
     */
    cursor?: ConstructorStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConstructorStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConstructorStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConstructorStandings.
     */
    distinct?: ConstructorStandingScalarFieldEnum | ConstructorStandingScalarFieldEnum[]
  }

  /**
   * ConstructorStanding findFirstOrThrow
   */
  export type ConstructorStandingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * Filter, which ConstructorStanding to fetch.
     */
    where?: ConstructorStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConstructorStandings to fetch.
     */
    orderBy?: ConstructorStandingOrderByWithRelationInput | ConstructorStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ConstructorStandings.
     */
    cursor?: ConstructorStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConstructorStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConstructorStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConstructorStandings.
     */
    distinct?: ConstructorStandingScalarFieldEnum | ConstructorStandingScalarFieldEnum[]
  }

  /**
   * ConstructorStanding findMany
   */
  export type ConstructorStandingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * Filter, which ConstructorStandings to fetch.
     */
    where?: ConstructorStandingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ConstructorStandings to fetch.
     */
    orderBy?: ConstructorStandingOrderByWithRelationInput | ConstructorStandingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ConstructorStandings.
     */
    cursor?: ConstructorStandingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ConstructorStandings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ConstructorStandings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ConstructorStandings.
     */
    distinct?: ConstructorStandingScalarFieldEnum | ConstructorStandingScalarFieldEnum[]
  }

  /**
   * ConstructorStanding create
   */
  export type ConstructorStandingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * The data needed to create a ConstructorStanding.
     */
    data: XOR<ConstructorStandingCreateInput, ConstructorStandingUncheckedCreateInput>
  }

  /**
   * ConstructorStanding createMany
   */
  export type ConstructorStandingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ConstructorStandings.
     */
    data: ConstructorStandingCreateManyInput | ConstructorStandingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ConstructorStanding createManyAndReturn
   */
  export type ConstructorStandingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * The data used to create many ConstructorStandings.
     */
    data: ConstructorStandingCreateManyInput | ConstructorStandingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ConstructorStanding update
   */
  export type ConstructorStandingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * The data needed to update a ConstructorStanding.
     */
    data: XOR<ConstructorStandingUpdateInput, ConstructorStandingUncheckedUpdateInput>
    /**
     * Choose, which ConstructorStanding to update.
     */
    where: ConstructorStandingWhereUniqueInput
  }

  /**
   * ConstructorStanding updateMany
   */
  export type ConstructorStandingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ConstructorStandings.
     */
    data: XOR<ConstructorStandingUpdateManyMutationInput, ConstructorStandingUncheckedUpdateManyInput>
    /**
     * Filter which ConstructorStandings to update
     */
    where?: ConstructorStandingWhereInput
    /**
     * Limit how many ConstructorStandings to update.
     */
    limit?: number
  }

  /**
   * ConstructorStanding updateManyAndReturn
   */
  export type ConstructorStandingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * The data used to update ConstructorStandings.
     */
    data: XOR<ConstructorStandingUpdateManyMutationInput, ConstructorStandingUncheckedUpdateManyInput>
    /**
     * Filter which ConstructorStandings to update
     */
    where?: ConstructorStandingWhereInput
    /**
     * Limit how many ConstructorStandings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ConstructorStanding upsert
   */
  export type ConstructorStandingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * The filter to search for the ConstructorStanding to update in case it exists.
     */
    where: ConstructorStandingWhereUniqueInput
    /**
     * In case the ConstructorStanding found by the `where` argument doesn't exist, create a new ConstructorStanding with this data.
     */
    create: XOR<ConstructorStandingCreateInput, ConstructorStandingUncheckedCreateInput>
    /**
     * In case the ConstructorStanding was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ConstructorStandingUpdateInput, ConstructorStandingUncheckedUpdateInput>
  }

  /**
   * ConstructorStanding delete
   */
  export type ConstructorStandingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
    /**
     * Filter which ConstructorStanding to delete.
     */
    where: ConstructorStandingWhereUniqueInput
  }

  /**
   * ConstructorStanding deleteMany
   */
  export type ConstructorStandingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ConstructorStandings to delete
     */
    where?: ConstructorStandingWhereInput
    /**
     * Limit how many ConstructorStandings to delete.
     */
    limit?: number
  }

  /**
   * ConstructorStanding without action
   */
  export type ConstructorStandingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ConstructorStanding
     */
    select?: ConstructorStandingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ConstructorStanding
     */
    omit?: ConstructorStandingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ConstructorStandingInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const DriverScalarFieldEnum: {
    id: 'id',
    externalId: 'externalId',
    code: 'code',
    firstName: 'firstName',
    lastName: 'lastName',
    nationality: 'nationality',
    dateOfBirth: 'dateOfBirth',
    number: 'number'
  };

  export type DriverScalarFieldEnum = (typeof DriverScalarFieldEnum)[keyof typeof DriverScalarFieldEnum]


  export const ConstructorScalarFieldEnum: {
    id: 'id',
    externalId: 'externalId',
    name: 'name',
    nationality: 'nationality'
  };

  export type ConstructorScalarFieldEnum = (typeof ConstructorScalarFieldEnum)[keyof typeof ConstructorScalarFieldEnum]


  export const CircuitScalarFieldEnum: {
    id: 'id',
    externalId: 'externalId',
    name: 'name',
    locality: 'locality',
    country: 'country',
    lat: 'lat',
    lng: 'lng'
  };

  export type CircuitScalarFieldEnum = (typeof CircuitScalarFieldEnum)[keyof typeof CircuitScalarFieldEnum]


  export const RaceScalarFieldEnum: {
    id: 'id',
    externalId: 'externalId',
    season: 'season',
    round: 'round',
    name: 'name',
    date: 'date',
    circuitId: 'circuitId'
  };

  export type RaceScalarFieldEnum = (typeof RaceScalarFieldEnum)[keyof typeof RaceScalarFieldEnum]


  export const ResultScalarFieldEnum: {
    id: 'id',
    raceId: 'raceId',
    driverId: 'driverId',
    constructorId: 'constructorId',
    grid: 'grid',
    position: 'position',
    positionText: 'positionText',
    points: 'points',
    status: 'status',
    fastestLapTime: 'fastestLapTime'
  };

  export type ResultScalarFieldEnum = (typeof ResultScalarFieldEnum)[keyof typeof ResultScalarFieldEnum]


  export const LapTimeScalarFieldEnum: {
    id: 'id',
    raceId: 'raceId',
    driverId: 'driverId',
    lap: 'lap',
    timeMs: 'timeMs'
  };

  export type LapTimeScalarFieldEnum = (typeof LapTimeScalarFieldEnum)[keyof typeof LapTimeScalarFieldEnum]


  export const DriverStandingScalarFieldEnum: {
    id: 'id',
    season: 'season',
    round: 'round',
    driverId: 'driverId',
    constructorId: 'constructorId',
    points: 'points',
    position: 'position',
    wins: 'wins'
  };

  export type DriverStandingScalarFieldEnum = (typeof DriverStandingScalarFieldEnum)[keyof typeof DriverStandingScalarFieldEnum]


  export const ConstructorStandingScalarFieldEnum: {
    id: 'id',
    season: 'season',
    round: 'round',
    constructorId: 'constructorId',
    points: 'points',
    position: 'position',
    wins: 'wins'
  };

  export type ConstructorStandingScalarFieldEnum = (typeof ConstructorStandingScalarFieldEnum)[keyof typeof ConstructorStandingScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type DriverWhereInput = {
    AND?: DriverWhereInput | DriverWhereInput[]
    OR?: DriverWhereInput[]
    NOT?: DriverWhereInput | DriverWhereInput[]
    id?: StringFilter<"Driver"> | string
    externalId?: StringFilter<"Driver"> | string
    code?: StringFilter<"Driver"> | string
    firstName?: StringFilter<"Driver"> | string
    lastName?: StringFilter<"Driver"> | string
    nationality?: StringFilter<"Driver"> | string
    dateOfBirth?: DateTimeFilter<"Driver"> | Date | string
    number?: IntNullableFilter<"Driver"> | number | null
    results?: ResultListRelationFilter
    lapTimes?: LapTimeListRelationFilter
    standings?: DriverStandingListRelationFilter
  }

  export type DriverOrderByWithRelationInput = {
    id?: SortOrder
    externalId?: SortOrder
    code?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    nationality?: SortOrder
    dateOfBirth?: SortOrder
    number?: SortOrderInput | SortOrder
    results?: ResultOrderByRelationAggregateInput
    lapTimes?: LapTimeOrderByRelationAggregateInput
    standings?: DriverStandingOrderByRelationAggregateInput
  }

  export type DriverWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    externalId?: string
    AND?: DriverWhereInput | DriverWhereInput[]
    OR?: DriverWhereInput[]
    NOT?: DriverWhereInput | DriverWhereInput[]
    code?: StringFilter<"Driver"> | string
    firstName?: StringFilter<"Driver"> | string
    lastName?: StringFilter<"Driver"> | string
    nationality?: StringFilter<"Driver"> | string
    dateOfBirth?: DateTimeFilter<"Driver"> | Date | string
    number?: IntNullableFilter<"Driver"> | number | null
    results?: ResultListRelationFilter
    lapTimes?: LapTimeListRelationFilter
    standings?: DriverStandingListRelationFilter
  }, "id" | "externalId">

  export type DriverOrderByWithAggregationInput = {
    id?: SortOrder
    externalId?: SortOrder
    code?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    nationality?: SortOrder
    dateOfBirth?: SortOrder
    number?: SortOrderInput | SortOrder
    _count?: DriverCountOrderByAggregateInput
    _avg?: DriverAvgOrderByAggregateInput
    _max?: DriverMaxOrderByAggregateInput
    _min?: DriverMinOrderByAggregateInput
    _sum?: DriverSumOrderByAggregateInput
  }

  export type DriverScalarWhereWithAggregatesInput = {
    AND?: DriverScalarWhereWithAggregatesInput | DriverScalarWhereWithAggregatesInput[]
    OR?: DriverScalarWhereWithAggregatesInput[]
    NOT?: DriverScalarWhereWithAggregatesInput | DriverScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Driver"> | string
    externalId?: StringWithAggregatesFilter<"Driver"> | string
    code?: StringWithAggregatesFilter<"Driver"> | string
    firstName?: StringWithAggregatesFilter<"Driver"> | string
    lastName?: StringWithAggregatesFilter<"Driver"> | string
    nationality?: StringWithAggregatesFilter<"Driver"> | string
    dateOfBirth?: DateTimeWithAggregatesFilter<"Driver"> | Date | string
    number?: IntNullableWithAggregatesFilter<"Driver"> | number | null
  }

  export type ConstructorWhereInput = {
    AND?: ConstructorWhereInput | ConstructorWhereInput[]
    OR?: ConstructorWhereInput[]
    NOT?: ConstructorWhereInput | ConstructorWhereInput[]
    id?: StringFilter<"Constructor"> | string
    externalId?: StringFilter<"Constructor"> | string
    name?: StringFilter<"Constructor"> | string
    nationality?: StringFilter<"Constructor"> | string
    results?: ResultListRelationFilter
    constructorStandings?: ConstructorStandingListRelationFilter
  }

  export type ConstructorOrderByWithRelationInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    nationality?: SortOrder
    results?: ResultOrderByRelationAggregateInput
    constructorStandings?: ConstructorStandingOrderByRelationAggregateInput
  }

  export type ConstructorWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    externalId?: string
    AND?: ConstructorWhereInput | ConstructorWhereInput[]
    OR?: ConstructorWhereInput[]
    NOT?: ConstructorWhereInput | ConstructorWhereInput[]
    name?: StringFilter<"Constructor"> | string
    nationality?: StringFilter<"Constructor"> | string
    results?: ResultListRelationFilter
    constructorStandings?: ConstructorStandingListRelationFilter
  }, "id" | "externalId">

  export type ConstructorOrderByWithAggregationInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    nationality?: SortOrder
    _count?: ConstructorCountOrderByAggregateInput
    _max?: ConstructorMaxOrderByAggregateInput
    _min?: ConstructorMinOrderByAggregateInput
  }

  export type ConstructorScalarWhereWithAggregatesInput = {
    AND?: ConstructorScalarWhereWithAggregatesInput | ConstructorScalarWhereWithAggregatesInput[]
    OR?: ConstructorScalarWhereWithAggregatesInput[]
    NOT?: ConstructorScalarWhereWithAggregatesInput | ConstructorScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Constructor"> | string
    externalId?: StringWithAggregatesFilter<"Constructor"> | string
    name?: StringWithAggregatesFilter<"Constructor"> | string
    nationality?: StringWithAggregatesFilter<"Constructor"> | string
  }

  export type CircuitWhereInput = {
    AND?: CircuitWhereInput | CircuitWhereInput[]
    OR?: CircuitWhereInput[]
    NOT?: CircuitWhereInput | CircuitWhereInput[]
    id?: StringFilter<"Circuit"> | string
    externalId?: StringFilter<"Circuit"> | string
    name?: StringFilter<"Circuit"> | string
    locality?: StringFilter<"Circuit"> | string
    country?: StringFilter<"Circuit"> | string
    lat?: FloatFilter<"Circuit"> | number
    lng?: FloatFilter<"Circuit"> | number
    races?: RaceListRelationFilter
  }

  export type CircuitOrderByWithRelationInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    locality?: SortOrder
    country?: SortOrder
    lat?: SortOrder
    lng?: SortOrder
    races?: RaceOrderByRelationAggregateInput
  }

  export type CircuitWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    externalId?: string
    AND?: CircuitWhereInput | CircuitWhereInput[]
    OR?: CircuitWhereInput[]
    NOT?: CircuitWhereInput | CircuitWhereInput[]
    name?: StringFilter<"Circuit"> | string
    locality?: StringFilter<"Circuit"> | string
    country?: StringFilter<"Circuit"> | string
    lat?: FloatFilter<"Circuit"> | number
    lng?: FloatFilter<"Circuit"> | number
    races?: RaceListRelationFilter
  }, "id" | "externalId">

  export type CircuitOrderByWithAggregationInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    locality?: SortOrder
    country?: SortOrder
    lat?: SortOrder
    lng?: SortOrder
    _count?: CircuitCountOrderByAggregateInput
    _avg?: CircuitAvgOrderByAggregateInput
    _max?: CircuitMaxOrderByAggregateInput
    _min?: CircuitMinOrderByAggregateInput
    _sum?: CircuitSumOrderByAggregateInput
  }

  export type CircuitScalarWhereWithAggregatesInput = {
    AND?: CircuitScalarWhereWithAggregatesInput | CircuitScalarWhereWithAggregatesInput[]
    OR?: CircuitScalarWhereWithAggregatesInput[]
    NOT?: CircuitScalarWhereWithAggregatesInput | CircuitScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Circuit"> | string
    externalId?: StringWithAggregatesFilter<"Circuit"> | string
    name?: StringWithAggregatesFilter<"Circuit"> | string
    locality?: StringWithAggregatesFilter<"Circuit"> | string
    country?: StringWithAggregatesFilter<"Circuit"> | string
    lat?: FloatWithAggregatesFilter<"Circuit"> | number
    lng?: FloatWithAggregatesFilter<"Circuit"> | number
  }

  export type RaceWhereInput = {
    AND?: RaceWhereInput | RaceWhereInput[]
    OR?: RaceWhereInput[]
    NOT?: RaceWhereInput | RaceWhereInput[]
    id?: StringFilter<"Race"> | string
    externalId?: StringFilter<"Race"> | string
    season?: StringFilter<"Race"> | string
    round?: StringFilter<"Race"> | string
    name?: StringFilter<"Race"> | string
    date?: DateTimeFilter<"Race"> | Date | string
    circuitId?: StringFilter<"Race"> | string
    circuit?: XOR<CircuitScalarRelationFilter, CircuitWhereInput>
    results?: ResultListRelationFilter
    lapTimes?: LapTimeListRelationFilter
  }

  export type RaceOrderByWithRelationInput = {
    id?: SortOrder
    externalId?: SortOrder
    season?: SortOrder
    round?: SortOrder
    name?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
    circuit?: CircuitOrderByWithRelationInput
    results?: ResultOrderByRelationAggregateInput
    lapTimes?: LapTimeOrderByRelationAggregateInput
  }

  export type RaceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    externalId?: string
    AND?: RaceWhereInput | RaceWhereInput[]
    OR?: RaceWhereInput[]
    NOT?: RaceWhereInput | RaceWhereInput[]
    season?: StringFilter<"Race"> | string
    round?: StringFilter<"Race"> | string
    name?: StringFilter<"Race"> | string
    date?: DateTimeFilter<"Race"> | Date | string
    circuitId?: StringFilter<"Race"> | string
    circuit?: XOR<CircuitScalarRelationFilter, CircuitWhereInput>
    results?: ResultListRelationFilter
    lapTimes?: LapTimeListRelationFilter
  }, "id" | "externalId">

  export type RaceOrderByWithAggregationInput = {
    id?: SortOrder
    externalId?: SortOrder
    season?: SortOrder
    round?: SortOrder
    name?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
    _count?: RaceCountOrderByAggregateInput
    _max?: RaceMaxOrderByAggregateInput
    _min?: RaceMinOrderByAggregateInput
  }

  export type RaceScalarWhereWithAggregatesInput = {
    AND?: RaceScalarWhereWithAggregatesInput | RaceScalarWhereWithAggregatesInput[]
    OR?: RaceScalarWhereWithAggregatesInput[]
    NOT?: RaceScalarWhereWithAggregatesInput | RaceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Race"> | string
    externalId?: StringWithAggregatesFilter<"Race"> | string
    season?: StringWithAggregatesFilter<"Race"> | string
    round?: StringWithAggregatesFilter<"Race"> | string
    name?: StringWithAggregatesFilter<"Race"> | string
    date?: DateTimeWithAggregatesFilter<"Race"> | Date | string
    circuitId?: StringWithAggregatesFilter<"Race"> | string
  }

  export type ResultWhereInput = {
    AND?: ResultWhereInput | ResultWhereInput[]
    OR?: ResultWhereInput[]
    NOT?: ResultWhereInput | ResultWhereInput[]
    id?: StringFilter<"Result"> | string
    raceId?: StringFilter<"Result"> | string
    driverId?: StringFilter<"Result"> | string
    constructorId?: StringFilter<"Result"> | string
    grid?: IntFilter<"Result"> | number
    position?: IntNullableFilter<"Result"> | number | null
    positionText?: StringFilter<"Result"> | string
    points?: FloatFilter<"Result"> | number
    status?: StringFilter<"Result"> | string
    fastestLapTime?: StringNullableFilter<"Result"> | string | null
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }

  export type ResultOrderByWithRelationInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    grid?: SortOrder
    position?: SortOrderInput | SortOrder
    positionText?: SortOrder
    points?: SortOrder
    status?: SortOrder
    fastestLapTime?: SortOrderInput | SortOrder
    race?: RaceOrderByWithRelationInput
    driver?: DriverOrderByWithRelationInput
  }

  export type ResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    raceId_driverId?: ResultRaceIdDriverIdCompoundUniqueInput
    AND?: ResultWhereInput | ResultWhereInput[]
    OR?: ResultWhereInput[]
    NOT?: ResultWhereInput | ResultWhereInput[]
    raceId?: StringFilter<"Result"> | string
    driverId?: StringFilter<"Result"> | string
    constructorId?: StringFilter<"Result"> | string
    grid?: IntFilter<"Result"> | number
    position?: IntNullableFilter<"Result"> | number | null
    positionText?: StringFilter<"Result"> | string
    points?: FloatFilter<"Result"> | number
    status?: StringFilter<"Result"> | string
    fastestLapTime?: StringNullableFilter<"Result"> | string | null
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }, "id" | "raceId_driverId">

  export type ResultOrderByWithAggregationInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    grid?: SortOrder
    position?: SortOrderInput | SortOrder
    positionText?: SortOrder
    points?: SortOrder
    status?: SortOrder
    fastestLapTime?: SortOrderInput | SortOrder
    _count?: ResultCountOrderByAggregateInput
    _avg?: ResultAvgOrderByAggregateInput
    _max?: ResultMaxOrderByAggregateInput
    _min?: ResultMinOrderByAggregateInput
    _sum?: ResultSumOrderByAggregateInput
  }

  export type ResultScalarWhereWithAggregatesInput = {
    AND?: ResultScalarWhereWithAggregatesInput | ResultScalarWhereWithAggregatesInput[]
    OR?: ResultScalarWhereWithAggregatesInput[]
    NOT?: ResultScalarWhereWithAggregatesInput | ResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Result"> | string
    raceId?: StringWithAggregatesFilter<"Result"> | string
    driverId?: StringWithAggregatesFilter<"Result"> | string
    constructorId?: StringWithAggregatesFilter<"Result"> | string
    grid?: IntWithAggregatesFilter<"Result"> | number
    position?: IntNullableWithAggregatesFilter<"Result"> | number | null
    positionText?: StringWithAggregatesFilter<"Result"> | string
    points?: FloatWithAggregatesFilter<"Result"> | number
    status?: StringWithAggregatesFilter<"Result"> | string
    fastestLapTime?: StringNullableWithAggregatesFilter<"Result"> | string | null
  }

  export type LapTimeWhereInput = {
    AND?: LapTimeWhereInput | LapTimeWhereInput[]
    OR?: LapTimeWhereInput[]
    NOT?: LapTimeWhereInput | LapTimeWhereInput[]
    id?: StringFilter<"LapTime"> | string
    raceId?: StringFilter<"LapTime"> | string
    driverId?: StringFilter<"LapTime"> | string
    lap?: IntFilter<"LapTime"> | number
    timeMs?: IntFilter<"LapTime"> | number
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }

  export type LapTimeOrderByWithRelationInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    lap?: SortOrder
    timeMs?: SortOrder
    race?: RaceOrderByWithRelationInput
    driver?: DriverOrderByWithRelationInput
  }

  export type LapTimeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    raceId_driverId_lap?: LapTimeRaceIdDriverIdLapCompoundUniqueInput
    AND?: LapTimeWhereInput | LapTimeWhereInput[]
    OR?: LapTimeWhereInput[]
    NOT?: LapTimeWhereInput | LapTimeWhereInput[]
    raceId?: StringFilter<"LapTime"> | string
    driverId?: StringFilter<"LapTime"> | string
    lap?: IntFilter<"LapTime"> | number
    timeMs?: IntFilter<"LapTime"> | number
    race?: XOR<RaceScalarRelationFilter, RaceWhereInput>
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }, "id" | "raceId_driverId_lap">

  export type LapTimeOrderByWithAggregationInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    lap?: SortOrder
    timeMs?: SortOrder
    _count?: LapTimeCountOrderByAggregateInput
    _avg?: LapTimeAvgOrderByAggregateInput
    _max?: LapTimeMaxOrderByAggregateInput
    _min?: LapTimeMinOrderByAggregateInput
    _sum?: LapTimeSumOrderByAggregateInput
  }

  export type LapTimeScalarWhereWithAggregatesInput = {
    AND?: LapTimeScalarWhereWithAggregatesInput | LapTimeScalarWhereWithAggregatesInput[]
    OR?: LapTimeScalarWhereWithAggregatesInput[]
    NOT?: LapTimeScalarWhereWithAggregatesInput | LapTimeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LapTime"> | string
    raceId?: StringWithAggregatesFilter<"LapTime"> | string
    driverId?: StringWithAggregatesFilter<"LapTime"> | string
    lap?: IntWithAggregatesFilter<"LapTime"> | number
    timeMs?: IntWithAggregatesFilter<"LapTime"> | number
  }

  export type DriverStandingWhereInput = {
    AND?: DriverStandingWhereInput | DriverStandingWhereInput[]
    OR?: DriverStandingWhereInput[]
    NOT?: DriverStandingWhereInput | DriverStandingWhereInput[]
    id?: StringFilter<"DriverStanding"> | string
    season?: IntFilter<"DriverStanding"> | number
    round?: IntFilter<"DriverStanding"> | number
    driverId?: StringFilter<"DriverStanding"> | string
    constructorId?: StringFilter<"DriverStanding"> | string
    points?: FloatFilter<"DriverStanding"> | number
    position?: IntFilter<"DriverStanding"> | number
    wins?: IntFilter<"DriverStanding"> | number
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }

  export type DriverStandingOrderByWithRelationInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
    driver?: DriverOrderByWithRelationInput
  }

  export type DriverStandingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DriverStandingWhereInput | DriverStandingWhereInput[]
    OR?: DriverStandingWhereInput[]
    NOT?: DriverStandingWhereInput | DriverStandingWhereInput[]
    season?: IntFilter<"DriverStanding"> | number
    round?: IntFilter<"DriverStanding"> | number
    driverId?: StringFilter<"DriverStanding"> | string
    constructorId?: StringFilter<"DriverStanding"> | string
    points?: FloatFilter<"DriverStanding"> | number
    position?: IntFilter<"DriverStanding"> | number
    wins?: IntFilter<"DriverStanding"> | number
    driver?: XOR<DriverScalarRelationFilter, DriverWhereInput>
  }, "id">

  export type DriverStandingOrderByWithAggregationInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
    _count?: DriverStandingCountOrderByAggregateInput
    _avg?: DriverStandingAvgOrderByAggregateInput
    _max?: DriverStandingMaxOrderByAggregateInput
    _min?: DriverStandingMinOrderByAggregateInput
    _sum?: DriverStandingSumOrderByAggregateInput
  }

  export type DriverStandingScalarWhereWithAggregatesInput = {
    AND?: DriverStandingScalarWhereWithAggregatesInput | DriverStandingScalarWhereWithAggregatesInput[]
    OR?: DriverStandingScalarWhereWithAggregatesInput[]
    NOT?: DriverStandingScalarWhereWithAggregatesInput | DriverStandingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DriverStanding"> | string
    season?: IntWithAggregatesFilter<"DriverStanding"> | number
    round?: IntWithAggregatesFilter<"DriverStanding"> | number
    driverId?: StringWithAggregatesFilter<"DriverStanding"> | string
    constructorId?: StringWithAggregatesFilter<"DriverStanding"> | string
    points?: FloatWithAggregatesFilter<"DriverStanding"> | number
    position?: IntWithAggregatesFilter<"DriverStanding"> | number
    wins?: IntWithAggregatesFilter<"DriverStanding"> | number
  }

  export type ConstructorStandingWhereInput = {
    AND?: ConstructorStandingWhereInput | ConstructorStandingWhereInput[]
    OR?: ConstructorStandingWhereInput[]
    NOT?: ConstructorStandingWhereInput | ConstructorStandingWhereInput[]
    id?: StringFilter<"ConstructorStanding"> | string
    season?: IntFilter<"ConstructorStanding"> | number
    round?: IntFilter<"ConstructorStanding"> | number
    constructorId?: StringFilter<"ConstructorStanding"> | string
    points?: FloatFilter<"ConstructorStanding"> | number
    position?: IntFilter<"ConstructorStanding"> | number
    wins?: IntFilter<"ConstructorStanding"> | number
  }

  export type ConstructorStandingOrderByWithRelationInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type ConstructorStandingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ConstructorStandingWhereInput | ConstructorStandingWhereInput[]
    OR?: ConstructorStandingWhereInput[]
    NOT?: ConstructorStandingWhereInput | ConstructorStandingWhereInput[]
    season?: IntFilter<"ConstructorStanding"> | number
    round?: IntFilter<"ConstructorStanding"> | number
    constructorId?: StringFilter<"ConstructorStanding"> | string
    points?: FloatFilter<"ConstructorStanding"> | number
    position?: IntFilter<"ConstructorStanding"> | number
    wins?: IntFilter<"ConstructorStanding"> | number
  }, "id">

  export type ConstructorStandingOrderByWithAggregationInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
    _count?: ConstructorStandingCountOrderByAggregateInput
    _avg?: ConstructorStandingAvgOrderByAggregateInput
    _max?: ConstructorStandingMaxOrderByAggregateInput
    _min?: ConstructorStandingMinOrderByAggregateInput
    _sum?: ConstructorStandingSumOrderByAggregateInput
  }

  export type ConstructorStandingScalarWhereWithAggregatesInput = {
    AND?: ConstructorStandingScalarWhereWithAggregatesInput | ConstructorStandingScalarWhereWithAggregatesInput[]
    OR?: ConstructorStandingScalarWhereWithAggregatesInput[]
    NOT?: ConstructorStandingScalarWhereWithAggregatesInput | ConstructorStandingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ConstructorStanding"> | string
    season?: IntWithAggregatesFilter<"ConstructorStanding"> | number
    round?: IntWithAggregatesFilter<"ConstructorStanding"> | number
    constructorId?: StringWithAggregatesFilter<"ConstructorStanding"> | string
    points?: FloatWithAggregatesFilter<"ConstructorStanding"> | number
    position?: IntWithAggregatesFilter<"ConstructorStanding"> | number
    wins?: IntWithAggregatesFilter<"ConstructorStanding"> | number
  }

  export type DriverCreateInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    results?: ResultCreateNestedManyWithoutDriverInput
    lapTimes?: LapTimeCreateNestedManyWithoutDriverInput
    standings?: DriverStandingCreateNestedManyWithoutDriverInput
  }

  export type DriverUncheckedCreateInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    results?: ResultUncheckedCreateNestedManyWithoutDriverInput
    lapTimes?: LapTimeUncheckedCreateNestedManyWithoutDriverInput
    standings?: DriverStandingUncheckedCreateNestedManyWithoutDriverInput
  }

  export type DriverUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    results?: ResultUpdateManyWithoutDriverNestedInput
    lapTimes?: LapTimeUpdateManyWithoutDriverNestedInput
    standings?: DriverStandingUpdateManyWithoutDriverNestedInput
  }

  export type DriverUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    results?: ResultUncheckedUpdateManyWithoutDriverNestedInput
    lapTimes?: LapTimeUncheckedUpdateManyWithoutDriverNestedInput
    standings?: DriverStandingUncheckedUpdateManyWithoutDriverNestedInput
  }

  export type DriverCreateManyInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
  }

  export type DriverUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type DriverUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ConstructorCreateInput = {
    id?: string
    externalId: string
    name: string
    nationality: string
    results?: ResultCreateNestedManyWithoutConstructorInput
    constructorStandings?: ConstructorStandingCreateNestedManyWithoutConstructorInput
  }

  export type ConstructorUncheckedCreateInput = {
    id?: string
    externalId: string
    name: string
    nationality: string
    results?: ResultUncheckedCreateNestedManyWithoutConstructorInput
    constructorStandings?: ConstructorStandingUncheckedCreateNestedManyWithoutConstructorInput
  }

  export type ConstructorUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    results?: ResultUpdateManyWithoutConstructorNestedInput
    constructorStandings?: ConstructorStandingUpdateManyWithoutConstructorNestedInput
  }

  export type ConstructorUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    results?: ResultUncheckedUpdateManyWithoutConstructorNestedInput
    constructorStandings?: ConstructorStandingUncheckedUpdateManyWithoutConstructorNestedInput
  }

  export type ConstructorCreateManyInput = {
    id?: string
    externalId: string
    name: string
    nationality: string
  }

  export type ConstructorUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
  }

  export type ConstructorUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
  }

  export type CircuitCreateInput = {
    id?: string
    externalId: string
    name: string
    locality: string
    country: string
    lat: number
    lng: number
    races?: RaceCreateNestedManyWithoutCircuitInput
  }

  export type CircuitUncheckedCreateInput = {
    id?: string
    externalId: string
    name: string
    locality: string
    country: string
    lat: number
    lng: number
    races?: RaceUncheckedCreateNestedManyWithoutCircuitInput
  }

  export type CircuitUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locality?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    lat?: FloatFieldUpdateOperationsInput | number
    lng?: FloatFieldUpdateOperationsInput | number
    races?: RaceUpdateManyWithoutCircuitNestedInput
  }

  export type CircuitUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locality?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    lat?: FloatFieldUpdateOperationsInput | number
    lng?: FloatFieldUpdateOperationsInput | number
    races?: RaceUncheckedUpdateManyWithoutCircuitNestedInput
  }

  export type CircuitCreateManyInput = {
    id?: string
    externalId: string
    name: string
    locality: string
    country: string
    lat: number
    lng: number
  }

  export type CircuitUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locality?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    lat?: FloatFieldUpdateOperationsInput | number
    lng?: FloatFieldUpdateOperationsInput | number
  }

  export type CircuitUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locality?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    lat?: FloatFieldUpdateOperationsInput | number
    lng?: FloatFieldUpdateOperationsInput | number
  }

  export type RaceCreateInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    circuit: CircuitCreateNestedOneWithoutRacesInput
    results?: ResultCreateNestedManyWithoutRaceInput
    lapTimes?: LapTimeCreateNestedManyWithoutRaceInput
  }

  export type RaceUncheckedCreateInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    circuitId: string
    results?: ResultUncheckedCreateNestedManyWithoutRaceInput
    lapTimes?: LapTimeUncheckedCreateNestedManyWithoutRaceInput
  }

  export type RaceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuit?: CircuitUpdateOneRequiredWithoutRacesNestedInput
    results?: ResultUpdateManyWithoutRaceNestedInput
    lapTimes?: LapTimeUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: StringFieldUpdateOperationsInput | string
    results?: ResultUncheckedUpdateManyWithoutRaceNestedInput
    lapTimes?: LapTimeUncheckedUpdateManyWithoutRaceNestedInput
  }

  export type RaceCreateManyInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    circuitId: string
  }

  export type RaceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RaceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: StringFieldUpdateOperationsInput | string
  }

  export type ResultCreateInput = {
    id?: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
    race: RaceCreateNestedOneWithoutResultsInput
    driver: DriverCreateNestedOneWithoutResultsInput
  }

  export type ResultUncheckedCreateInput = {
    id?: string
    raceId: string
    driverId: string
    constructorId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type ResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
    race?: RaceUpdateOneRequiredWithoutResultsNestedInput
    driver?: DriverUpdateOneRequiredWithoutResultsNestedInput
  }

  export type ResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResultCreateManyInput = {
    id?: string
    raceId: string
    driverId: string
    constructorId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type ResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type LapTimeCreateInput = {
    id?: string
    lap: number
    timeMs: number
    race: RaceCreateNestedOneWithoutLapTimesInput
    driver: DriverCreateNestedOneWithoutLapTimesInput
  }

  export type LapTimeUncheckedCreateInput = {
    id?: string
    raceId: string
    driverId: string
    lap: number
    timeMs: number
  }

  export type LapTimeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
    race?: RaceUpdateOneRequiredWithoutLapTimesNestedInput
    driver?: DriverUpdateOneRequiredWithoutLapTimesNestedInput
  }

  export type LapTimeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
  }

  export type LapTimeCreateManyInput = {
    id?: string
    raceId: string
    driverId: string
    lap: number
    timeMs: number
  }

  export type LapTimeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
  }

  export type LapTimeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
  }

  export type DriverStandingCreateInput = {
    id?: string
    season: number
    round: number
    constructorId: string
    points: number
    position: number
    wins: number
    driver: DriverCreateNestedOneWithoutStandingsInput
  }

  export type DriverStandingUncheckedCreateInput = {
    id?: string
    season: number
    round: number
    driverId: string
    constructorId: string
    points: number
    position: number
    wins: number
  }

  export type DriverStandingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    driver?: DriverUpdateOneRequiredWithoutStandingsNestedInput
  }

  export type DriverStandingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    driverId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type DriverStandingCreateManyInput = {
    id?: string
    season: number
    round: number
    driverId: string
    constructorId: string
    points: number
    position: number
    wins: number
  }

  export type DriverStandingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type DriverStandingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    driverId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type ConstructorStandingCreateInput = {
    id?: string
    season: number
    round: number
    points: number
    position: number
    wins: number
  }

  export type ConstructorStandingUncheckedCreateInput = {
    id?: string
    season: number
    round: number
    constructorId: string
    points: number
    position: number
    wins: number
  }

  export type ConstructorStandingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type ConstructorStandingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type ConstructorStandingCreateManyInput = {
    id?: string
    season: number
    round: number
    constructorId: string
    points: number
    position: number
    wins: number
  }

  export type ConstructorStandingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type ConstructorStandingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type ResultListRelationFilter = {
    every?: ResultWhereInput
    some?: ResultWhereInput
    none?: ResultWhereInput
  }

  export type LapTimeListRelationFilter = {
    every?: LapTimeWhereInput
    some?: LapTimeWhereInput
    none?: LapTimeWhereInput
  }

  export type DriverStandingListRelationFilter = {
    every?: DriverStandingWhereInput
    some?: DriverStandingWhereInput
    none?: DriverStandingWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LapTimeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DriverStandingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DriverCountOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    code?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    nationality?: SortOrder
    dateOfBirth?: SortOrder
    number?: SortOrder
  }

  export type DriverAvgOrderByAggregateInput = {
    number?: SortOrder
  }

  export type DriverMaxOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    code?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    nationality?: SortOrder
    dateOfBirth?: SortOrder
    number?: SortOrder
  }

  export type DriverMinOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    code?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    nationality?: SortOrder
    dateOfBirth?: SortOrder
    number?: SortOrder
  }

  export type DriverSumOrderByAggregateInput = {
    number?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type ConstructorStandingListRelationFilter = {
    every?: ConstructorStandingWhereInput
    some?: ConstructorStandingWhereInput
    none?: ConstructorStandingWhereInput
  }

  export type ConstructorStandingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ConstructorCountOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    nationality?: SortOrder
  }

  export type ConstructorMaxOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    nationality?: SortOrder
  }

  export type ConstructorMinOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    nationality?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type RaceListRelationFilter = {
    every?: RaceWhereInput
    some?: RaceWhereInput
    none?: RaceWhereInput
  }

  export type RaceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CircuitCountOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    locality?: SortOrder
    country?: SortOrder
    lat?: SortOrder
    lng?: SortOrder
  }

  export type CircuitAvgOrderByAggregateInput = {
    lat?: SortOrder
    lng?: SortOrder
  }

  export type CircuitMaxOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    locality?: SortOrder
    country?: SortOrder
    lat?: SortOrder
    lng?: SortOrder
  }

  export type CircuitMinOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    name?: SortOrder
    locality?: SortOrder
    country?: SortOrder
    lat?: SortOrder
    lng?: SortOrder
  }

  export type CircuitSumOrderByAggregateInput = {
    lat?: SortOrder
    lng?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type CircuitScalarRelationFilter = {
    is?: CircuitWhereInput
    isNot?: CircuitWhereInput
  }

  export type RaceCountOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    season?: SortOrder
    round?: SortOrder
    name?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
  }

  export type RaceMaxOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    season?: SortOrder
    round?: SortOrder
    name?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
  }

  export type RaceMinOrderByAggregateInput = {
    id?: SortOrder
    externalId?: SortOrder
    season?: SortOrder
    round?: SortOrder
    name?: SortOrder
    date?: SortOrder
    circuitId?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type RaceScalarRelationFilter = {
    is?: RaceWhereInput
    isNot?: RaceWhereInput
  }

  export type DriverScalarRelationFilter = {
    is?: DriverWhereInput
    isNot?: DriverWhereInput
  }

  export type ConstructorScalarRelationFilter = {
    is?: ConstructorWhereInput
    isNot?: ConstructorWhereInput
  }

  export type ResultRaceIdDriverIdCompoundUniqueInput = {
    raceId: string
    driverId: string
  }

  export type ResultCountOrderByAggregateInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    grid?: SortOrder
    position?: SortOrder
    positionText?: SortOrder
    points?: SortOrder
    status?: SortOrder
    fastestLapTime?: SortOrder
  }

  export type ResultAvgOrderByAggregateInput = {
    grid?: SortOrder
    position?: SortOrder
    points?: SortOrder
  }

  export type ResultMaxOrderByAggregateInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    grid?: SortOrder
    position?: SortOrder
    positionText?: SortOrder
    points?: SortOrder
    status?: SortOrder
    fastestLapTime?: SortOrder
  }

  export type ResultMinOrderByAggregateInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    grid?: SortOrder
    position?: SortOrder
    positionText?: SortOrder
    points?: SortOrder
    status?: SortOrder
    fastestLapTime?: SortOrder
  }

  export type ResultSumOrderByAggregateInput = {
    grid?: SortOrder
    position?: SortOrder
    points?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type LapTimeRaceIdDriverIdLapCompoundUniqueInput = {
    raceId: string
    driverId: string
    lap: number
  }

  export type LapTimeCountOrderByAggregateInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    lap?: SortOrder
    timeMs?: SortOrder
  }

  export type LapTimeAvgOrderByAggregateInput = {
    lap?: SortOrder
    timeMs?: SortOrder
  }

  export type LapTimeMaxOrderByAggregateInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    lap?: SortOrder
    timeMs?: SortOrder
  }

  export type LapTimeMinOrderByAggregateInput = {
    id?: SortOrder
    raceId?: SortOrder
    driverId?: SortOrder
    lap?: SortOrder
    timeMs?: SortOrder
  }

  export type LapTimeSumOrderByAggregateInput = {
    lap?: SortOrder
    timeMs?: SortOrder
  }

  export type DriverStandingCountOrderByAggregateInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type DriverStandingAvgOrderByAggregateInput = {
    season?: SortOrder
    round?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type DriverStandingMaxOrderByAggregateInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type DriverStandingMinOrderByAggregateInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    driverId?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type DriverStandingSumOrderByAggregateInput = {
    season?: SortOrder
    round?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type ConstructorStandingCountOrderByAggregateInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type ConstructorStandingAvgOrderByAggregateInput = {
    season?: SortOrder
    round?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type ConstructorStandingMaxOrderByAggregateInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type ConstructorStandingMinOrderByAggregateInput = {
    id?: SortOrder
    season?: SortOrder
    round?: SortOrder
    constructorId?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type ConstructorStandingSumOrderByAggregateInput = {
    season?: SortOrder
    round?: SortOrder
    points?: SortOrder
    position?: SortOrder
    wins?: SortOrder
  }

  export type ResultCreateNestedManyWithoutDriverInput = {
    create?: XOR<ResultCreateWithoutDriverInput, ResultUncheckedCreateWithoutDriverInput> | ResultCreateWithoutDriverInput[] | ResultUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutDriverInput | ResultCreateOrConnectWithoutDriverInput[]
    createMany?: ResultCreateManyDriverInputEnvelope
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
  }

  export type LapTimeCreateNestedManyWithoutDriverInput = {
    create?: XOR<LapTimeCreateWithoutDriverInput, LapTimeUncheckedCreateWithoutDriverInput> | LapTimeCreateWithoutDriverInput[] | LapTimeUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutDriverInput | LapTimeCreateOrConnectWithoutDriverInput[]
    createMany?: LapTimeCreateManyDriverInputEnvelope
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
  }

  export type DriverStandingCreateNestedManyWithoutDriverInput = {
    create?: XOR<DriverStandingCreateWithoutDriverInput, DriverStandingUncheckedCreateWithoutDriverInput> | DriverStandingCreateWithoutDriverInput[] | DriverStandingUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: DriverStandingCreateOrConnectWithoutDriverInput | DriverStandingCreateOrConnectWithoutDriverInput[]
    createMany?: DriverStandingCreateManyDriverInputEnvelope
    connect?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
  }

  export type ResultUncheckedCreateNestedManyWithoutDriverInput = {
    create?: XOR<ResultCreateWithoutDriverInput, ResultUncheckedCreateWithoutDriverInput> | ResultCreateWithoutDriverInput[] | ResultUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutDriverInput | ResultCreateOrConnectWithoutDriverInput[]
    createMany?: ResultCreateManyDriverInputEnvelope
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
  }

  export type LapTimeUncheckedCreateNestedManyWithoutDriverInput = {
    create?: XOR<LapTimeCreateWithoutDriverInput, LapTimeUncheckedCreateWithoutDriverInput> | LapTimeCreateWithoutDriverInput[] | LapTimeUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutDriverInput | LapTimeCreateOrConnectWithoutDriverInput[]
    createMany?: LapTimeCreateManyDriverInputEnvelope
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
  }

  export type DriverStandingUncheckedCreateNestedManyWithoutDriverInput = {
    create?: XOR<DriverStandingCreateWithoutDriverInput, DriverStandingUncheckedCreateWithoutDriverInput> | DriverStandingCreateWithoutDriverInput[] | DriverStandingUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: DriverStandingCreateOrConnectWithoutDriverInput | DriverStandingCreateOrConnectWithoutDriverInput[]
    createMany?: DriverStandingCreateManyDriverInputEnvelope
    connect?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ResultUpdateManyWithoutDriverNestedInput = {
    create?: XOR<ResultCreateWithoutDriverInput, ResultUncheckedCreateWithoutDriverInput> | ResultCreateWithoutDriverInput[] | ResultUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutDriverInput | ResultCreateOrConnectWithoutDriverInput[]
    upsert?: ResultUpsertWithWhereUniqueWithoutDriverInput | ResultUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: ResultCreateManyDriverInputEnvelope
    set?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    disconnect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    delete?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    update?: ResultUpdateWithWhereUniqueWithoutDriverInput | ResultUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: ResultUpdateManyWithWhereWithoutDriverInput | ResultUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: ResultScalarWhereInput | ResultScalarWhereInput[]
  }

  export type LapTimeUpdateManyWithoutDriverNestedInput = {
    create?: XOR<LapTimeCreateWithoutDriverInput, LapTimeUncheckedCreateWithoutDriverInput> | LapTimeCreateWithoutDriverInput[] | LapTimeUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutDriverInput | LapTimeCreateOrConnectWithoutDriverInput[]
    upsert?: LapTimeUpsertWithWhereUniqueWithoutDriverInput | LapTimeUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: LapTimeCreateManyDriverInputEnvelope
    set?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    disconnect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    delete?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    update?: LapTimeUpdateWithWhereUniqueWithoutDriverInput | LapTimeUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: LapTimeUpdateManyWithWhereWithoutDriverInput | LapTimeUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: LapTimeScalarWhereInput | LapTimeScalarWhereInput[]
  }

  export type DriverStandingUpdateManyWithoutDriverNestedInput = {
    create?: XOR<DriverStandingCreateWithoutDriverInput, DriverStandingUncheckedCreateWithoutDriverInput> | DriverStandingCreateWithoutDriverInput[] | DriverStandingUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: DriverStandingCreateOrConnectWithoutDriverInput | DriverStandingCreateOrConnectWithoutDriverInput[]
    upsert?: DriverStandingUpsertWithWhereUniqueWithoutDriverInput | DriverStandingUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: DriverStandingCreateManyDriverInputEnvelope
    set?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    disconnect?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    delete?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    connect?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    update?: DriverStandingUpdateWithWhereUniqueWithoutDriverInput | DriverStandingUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: DriverStandingUpdateManyWithWhereWithoutDriverInput | DriverStandingUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: DriverStandingScalarWhereInput | DriverStandingScalarWhereInput[]
  }

  export type ResultUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: XOR<ResultCreateWithoutDriverInput, ResultUncheckedCreateWithoutDriverInput> | ResultCreateWithoutDriverInput[] | ResultUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutDriverInput | ResultCreateOrConnectWithoutDriverInput[]
    upsert?: ResultUpsertWithWhereUniqueWithoutDriverInput | ResultUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: ResultCreateManyDriverInputEnvelope
    set?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    disconnect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    delete?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    update?: ResultUpdateWithWhereUniqueWithoutDriverInput | ResultUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: ResultUpdateManyWithWhereWithoutDriverInput | ResultUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: ResultScalarWhereInput | ResultScalarWhereInput[]
  }

  export type LapTimeUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: XOR<LapTimeCreateWithoutDriverInput, LapTimeUncheckedCreateWithoutDriverInput> | LapTimeCreateWithoutDriverInput[] | LapTimeUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutDriverInput | LapTimeCreateOrConnectWithoutDriverInput[]
    upsert?: LapTimeUpsertWithWhereUniqueWithoutDriverInput | LapTimeUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: LapTimeCreateManyDriverInputEnvelope
    set?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    disconnect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    delete?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    update?: LapTimeUpdateWithWhereUniqueWithoutDriverInput | LapTimeUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: LapTimeUpdateManyWithWhereWithoutDriverInput | LapTimeUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: LapTimeScalarWhereInput | LapTimeScalarWhereInput[]
  }

  export type DriverStandingUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: XOR<DriverStandingCreateWithoutDriverInput, DriverStandingUncheckedCreateWithoutDriverInput> | DriverStandingCreateWithoutDriverInput[] | DriverStandingUncheckedCreateWithoutDriverInput[]
    connectOrCreate?: DriverStandingCreateOrConnectWithoutDriverInput | DriverStandingCreateOrConnectWithoutDriverInput[]
    upsert?: DriverStandingUpsertWithWhereUniqueWithoutDriverInput | DriverStandingUpsertWithWhereUniqueWithoutDriverInput[]
    createMany?: DriverStandingCreateManyDriverInputEnvelope
    set?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    disconnect?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    delete?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    connect?: DriverStandingWhereUniqueInput | DriverStandingWhereUniqueInput[]
    update?: DriverStandingUpdateWithWhereUniqueWithoutDriverInput | DriverStandingUpdateWithWhereUniqueWithoutDriverInput[]
    updateMany?: DriverStandingUpdateManyWithWhereWithoutDriverInput | DriverStandingUpdateManyWithWhereWithoutDriverInput[]
    deleteMany?: DriverStandingScalarWhereInput | DriverStandingScalarWhereInput[]
  }

  export type ResultCreateNestedManyWithoutConstructorInput = {
    create?: XOR<ResultCreateWithoutConstructorInput, ResultUncheckedCreateWithoutConstructorInput> | ResultCreateWithoutConstructorInput[] | ResultUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutConstructorInput | ResultCreateOrConnectWithoutConstructorInput[]
    createMany?: ResultCreateManyConstructorInputEnvelope
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
  }

  export type ConstructorStandingCreateNestedManyWithoutConstructorInput = {
    create?: XOR<ConstructorStandingCreateWithoutConstructorInput, ConstructorStandingUncheckedCreateWithoutConstructorInput> | ConstructorStandingCreateWithoutConstructorInput[] | ConstructorStandingUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ConstructorStandingCreateOrConnectWithoutConstructorInput | ConstructorStandingCreateOrConnectWithoutConstructorInput[]
    createMany?: ConstructorStandingCreateManyConstructorInputEnvelope
    connect?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
  }

  export type ResultUncheckedCreateNestedManyWithoutConstructorInput = {
    create?: XOR<ResultCreateWithoutConstructorInput, ResultUncheckedCreateWithoutConstructorInput> | ResultCreateWithoutConstructorInput[] | ResultUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutConstructorInput | ResultCreateOrConnectWithoutConstructorInput[]
    createMany?: ResultCreateManyConstructorInputEnvelope
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
  }

  export type ConstructorStandingUncheckedCreateNestedManyWithoutConstructorInput = {
    create?: XOR<ConstructorStandingCreateWithoutConstructorInput, ConstructorStandingUncheckedCreateWithoutConstructorInput> | ConstructorStandingCreateWithoutConstructorInput[] | ConstructorStandingUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ConstructorStandingCreateOrConnectWithoutConstructorInput | ConstructorStandingCreateOrConnectWithoutConstructorInput[]
    createMany?: ConstructorStandingCreateManyConstructorInputEnvelope
    connect?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
  }

  export type ResultUpdateManyWithoutConstructorNestedInput = {
    create?: XOR<ResultCreateWithoutConstructorInput, ResultUncheckedCreateWithoutConstructorInput> | ResultCreateWithoutConstructorInput[] | ResultUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutConstructorInput | ResultCreateOrConnectWithoutConstructorInput[]
    upsert?: ResultUpsertWithWhereUniqueWithoutConstructorInput | ResultUpsertWithWhereUniqueWithoutConstructorInput[]
    createMany?: ResultCreateManyConstructorInputEnvelope
    set?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    disconnect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    delete?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    update?: ResultUpdateWithWhereUniqueWithoutConstructorInput | ResultUpdateWithWhereUniqueWithoutConstructorInput[]
    updateMany?: ResultUpdateManyWithWhereWithoutConstructorInput | ResultUpdateManyWithWhereWithoutConstructorInput[]
    deleteMany?: ResultScalarWhereInput | ResultScalarWhereInput[]
  }

  export type ConstructorStandingUpdateManyWithoutConstructorNestedInput = {
    create?: XOR<ConstructorStandingCreateWithoutConstructorInput, ConstructorStandingUncheckedCreateWithoutConstructorInput> | ConstructorStandingCreateWithoutConstructorInput[] | ConstructorStandingUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ConstructorStandingCreateOrConnectWithoutConstructorInput | ConstructorStandingCreateOrConnectWithoutConstructorInput[]
    upsert?: ConstructorStandingUpsertWithWhereUniqueWithoutConstructorInput | ConstructorStandingUpsertWithWhereUniqueWithoutConstructorInput[]
    createMany?: ConstructorStandingCreateManyConstructorInputEnvelope
    set?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    disconnect?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    delete?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    connect?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    update?: ConstructorStandingUpdateWithWhereUniqueWithoutConstructorInput | ConstructorStandingUpdateWithWhereUniqueWithoutConstructorInput[]
    updateMany?: ConstructorStandingUpdateManyWithWhereWithoutConstructorInput | ConstructorStandingUpdateManyWithWhereWithoutConstructorInput[]
    deleteMany?: ConstructorStandingScalarWhereInput | ConstructorStandingScalarWhereInput[]
  }

  export type ResultUncheckedUpdateManyWithoutConstructorNestedInput = {
    create?: XOR<ResultCreateWithoutConstructorInput, ResultUncheckedCreateWithoutConstructorInput> | ResultCreateWithoutConstructorInput[] | ResultUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutConstructorInput | ResultCreateOrConnectWithoutConstructorInput[]
    upsert?: ResultUpsertWithWhereUniqueWithoutConstructorInput | ResultUpsertWithWhereUniqueWithoutConstructorInput[]
    createMany?: ResultCreateManyConstructorInputEnvelope
    set?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    disconnect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    delete?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    update?: ResultUpdateWithWhereUniqueWithoutConstructorInput | ResultUpdateWithWhereUniqueWithoutConstructorInput[]
    updateMany?: ResultUpdateManyWithWhereWithoutConstructorInput | ResultUpdateManyWithWhereWithoutConstructorInput[]
    deleteMany?: ResultScalarWhereInput | ResultScalarWhereInput[]
  }

  export type ConstructorStandingUncheckedUpdateManyWithoutConstructorNestedInput = {
    create?: XOR<ConstructorStandingCreateWithoutConstructorInput, ConstructorStandingUncheckedCreateWithoutConstructorInput> | ConstructorStandingCreateWithoutConstructorInput[] | ConstructorStandingUncheckedCreateWithoutConstructorInput[]
    connectOrCreate?: ConstructorStandingCreateOrConnectWithoutConstructorInput | ConstructorStandingCreateOrConnectWithoutConstructorInput[]
    upsert?: ConstructorStandingUpsertWithWhereUniqueWithoutConstructorInput | ConstructorStandingUpsertWithWhereUniqueWithoutConstructorInput[]
    createMany?: ConstructorStandingCreateManyConstructorInputEnvelope
    set?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    disconnect?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    delete?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    connect?: ConstructorStandingWhereUniqueInput | ConstructorStandingWhereUniqueInput[]
    update?: ConstructorStandingUpdateWithWhereUniqueWithoutConstructorInput | ConstructorStandingUpdateWithWhereUniqueWithoutConstructorInput[]
    updateMany?: ConstructorStandingUpdateManyWithWhereWithoutConstructorInput | ConstructorStandingUpdateManyWithWhereWithoutConstructorInput[]
    deleteMany?: ConstructorStandingScalarWhereInput | ConstructorStandingScalarWhereInput[]
  }

  export type RaceCreateNestedManyWithoutCircuitInput = {
    create?: XOR<RaceCreateWithoutCircuitInput, RaceUncheckedCreateWithoutCircuitInput> | RaceCreateWithoutCircuitInput[] | RaceUncheckedCreateWithoutCircuitInput[]
    connectOrCreate?: RaceCreateOrConnectWithoutCircuitInput | RaceCreateOrConnectWithoutCircuitInput[]
    createMany?: RaceCreateManyCircuitInputEnvelope
    connect?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
  }

  export type RaceUncheckedCreateNestedManyWithoutCircuitInput = {
    create?: XOR<RaceCreateWithoutCircuitInput, RaceUncheckedCreateWithoutCircuitInput> | RaceCreateWithoutCircuitInput[] | RaceUncheckedCreateWithoutCircuitInput[]
    connectOrCreate?: RaceCreateOrConnectWithoutCircuitInput | RaceCreateOrConnectWithoutCircuitInput[]
    createMany?: RaceCreateManyCircuitInputEnvelope
    connect?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type RaceUpdateManyWithoutCircuitNestedInput = {
    create?: XOR<RaceCreateWithoutCircuitInput, RaceUncheckedCreateWithoutCircuitInput> | RaceCreateWithoutCircuitInput[] | RaceUncheckedCreateWithoutCircuitInput[]
    connectOrCreate?: RaceCreateOrConnectWithoutCircuitInput | RaceCreateOrConnectWithoutCircuitInput[]
    upsert?: RaceUpsertWithWhereUniqueWithoutCircuitInput | RaceUpsertWithWhereUniqueWithoutCircuitInput[]
    createMany?: RaceCreateManyCircuitInputEnvelope
    set?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    disconnect?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    delete?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    connect?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    update?: RaceUpdateWithWhereUniqueWithoutCircuitInput | RaceUpdateWithWhereUniqueWithoutCircuitInput[]
    updateMany?: RaceUpdateManyWithWhereWithoutCircuitInput | RaceUpdateManyWithWhereWithoutCircuitInput[]
    deleteMany?: RaceScalarWhereInput | RaceScalarWhereInput[]
  }

  export type RaceUncheckedUpdateManyWithoutCircuitNestedInput = {
    create?: XOR<RaceCreateWithoutCircuitInput, RaceUncheckedCreateWithoutCircuitInput> | RaceCreateWithoutCircuitInput[] | RaceUncheckedCreateWithoutCircuitInput[]
    connectOrCreate?: RaceCreateOrConnectWithoutCircuitInput | RaceCreateOrConnectWithoutCircuitInput[]
    upsert?: RaceUpsertWithWhereUniqueWithoutCircuitInput | RaceUpsertWithWhereUniqueWithoutCircuitInput[]
    createMany?: RaceCreateManyCircuitInputEnvelope
    set?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    disconnect?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    delete?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    connect?: RaceWhereUniqueInput | RaceWhereUniqueInput[]
    update?: RaceUpdateWithWhereUniqueWithoutCircuitInput | RaceUpdateWithWhereUniqueWithoutCircuitInput[]
    updateMany?: RaceUpdateManyWithWhereWithoutCircuitInput | RaceUpdateManyWithWhereWithoutCircuitInput[]
    deleteMany?: RaceScalarWhereInput | RaceScalarWhereInput[]
  }

  export type CircuitCreateNestedOneWithoutRacesInput = {
    create?: XOR<CircuitCreateWithoutRacesInput, CircuitUncheckedCreateWithoutRacesInput>
    connectOrCreate?: CircuitCreateOrConnectWithoutRacesInput
    connect?: CircuitWhereUniqueInput
  }

  export type ResultCreateNestedManyWithoutRaceInput = {
    create?: XOR<ResultCreateWithoutRaceInput, ResultUncheckedCreateWithoutRaceInput> | ResultCreateWithoutRaceInput[] | ResultUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutRaceInput | ResultCreateOrConnectWithoutRaceInput[]
    createMany?: ResultCreateManyRaceInputEnvelope
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
  }

  export type LapTimeCreateNestedManyWithoutRaceInput = {
    create?: XOR<LapTimeCreateWithoutRaceInput, LapTimeUncheckedCreateWithoutRaceInput> | LapTimeCreateWithoutRaceInput[] | LapTimeUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutRaceInput | LapTimeCreateOrConnectWithoutRaceInput[]
    createMany?: LapTimeCreateManyRaceInputEnvelope
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
  }

  export type ResultUncheckedCreateNestedManyWithoutRaceInput = {
    create?: XOR<ResultCreateWithoutRaceInput, ResultUncheckedCreateWithoutRaceInput> | ResultCreateWithoutRaceInput[] | ResultUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutRaceInput | ResultCreateOrConnectWithoutRaceInput[]
    createMany?: ResultCreateManyRaceInputEnvelope
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
  }

  export type LapTimeUncheckedCreateNestedManyWithoutRaceInput = {
    create?: XOR<LapTimeCreateWithoutRaceInput, LapTimeUncheckedCreateWithoutRaceInput> | LapTimeCreateWithoutRaceInput[] | LapTimeUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutRaceInput | LapTimeCreateOrConnectWithoutRaceInput[]
    createMany?: LapTimeCreateManyRaceInputEnvelope
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
  }

  export type CircuitUpdateOneRequiredWithoutRacesNestedInput = {
    create?: XOR<CircuitCreateWithoutRacesInput, CircuitUncheckedCreateWithoutRacesInput>
    connectOrCreate?: CircuitCreateOrConnectWithoutRacesInput
    upsert?: CircuitUpsertWithoutRacesInput
    connect?: CircuitWhereUniqueInput
    update?: XOR<XOR<CircuitUpdateToOneWithWhereWithoutRacesInput, CircuitUpdateWithoutRacesInput>, CircuitUncheckedUpdateWithoutRacesInput>
  }

  export type ResultUpdateManyWithoutRaceNestedInput = {
    create?: XOR<ResultCreateWithoutRaceInput, ResultUncheckedCreateWithoutRaceInput> | ResultCreateWithoutRaceInput[] | ResultUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutRaceInput | ResultCreateOrConnectWithoutRaceInput[]
    upsert?: ResultUpsertWithWhereUniqueWithoutRaceInput | ResultUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: ResultCreateManyRaceInputEnvelope
    set?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    disconnect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    delete?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    update?: ResultUpdateWithWhereUniqueWithoutRaceInput | ResultUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: ResultUpdateManyWithWhereWithoutRaceInput | ResultUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: ResultScalarWhereInput | ResultScalarWhereInput[]
  }

  export type LapTimeUpdateManyWithoutRaceNestedInput = {
    create?: XOR<LapTimeCreateWithoutRaceInput, LapTimeUncheckedCreateWithoutRaceInput> | LapTimeCreateWithoutRaceInput[] | LapTimeUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutRaceInput | LapTimeCreateOrConnectWithoutRaceInput[]
    upsert?: LapTimeUpsertWithWhereUniqueWithoutRaceInput | LapTimeUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: LapTimeCreateManyRaceInputEnvelope
    set?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    disconnect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    delete?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    update?: LapTimeUpdateWithWhereUniqueWithoutRaceInput | LapTimeUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: LapTimeUpdateManyWithWhereWithoutRaceInput | LapTimeUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: LapTimeScalarWhereInput | LapTimeScalarWhereInput[]
  }

  export type ResultUncheckedUpdateManyWithoutRaceNestedInput = {
    create?: XOR<ResultCreateWithoutRaceInput, ResultUncheckedCreateWithoutRaceInput> | ResultCreateWithoutRaceInput[] | ResultUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: ResultCreateOrConnectWithoutRaceInput | ResultCreateOrConnectWithoutRaceInput[]
    upsert?: ResultUpsertWithWhereUniqueWithoutRaceInput | ResultUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: ResultCreateManyRaceInputEnvelope
    set?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    disconnect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    delete?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    connect?: ResultWhereUniqueInput | ResultWhereUniqueInput[]
    update?: ResultUpdateWithWhereUniqueWithoutRaceInput | ResultUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: ResultUpdateManyWithWhereWithoutRaceInput | ResultUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: ResultScalarWhereInput | ResultScalarWhereInput[]
  }

  export type LapTimeUncheckedUpdateManyWithoutRaceNestedInput = {
    create?: XOR<LapTimeCreateWithoutRaceInput, LapTimeUncheckedCreateWithoutRaceInput> | LapTimeCreateWithoutRaceInput[] | LapTimeUncheckedCreateWithoutRaceInput[]
    connectOrCreate?: LapTimeCreateOrConnectWithoutRaceInput | LapTimeCreateOrConnectWithoutRaceInput[]
    upsert?: LapTimeUpsertWithWhereUniqueWithoutRaceInput | LapTimeUpsertWithWhereUniqueWithoutRaceInput[]
    createMany?: LapTimeCreateManyRaceInputEnvelope
    set?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    disconnect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    delete?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    connect?: LapTimeWhereUniqueInput | LapTimeWhereUniqueInput[]
    update?: LapTimeUpdateWithWhereUniqueWithoutRaceInput | LapTimeUpdateWithWhereUniqueWithoutRaceInput[]
    updateMany?: LapTimeUpdateManyWithWhereWithoutRaceInput | LapTimeUpdateManyWithWhereWithoutRaceInput[]
    deleteMany?: LapTimeScalarWhereInput | LapTimeScalarWhereInput[]
  }

  export type RaceCreateNestedOneWithoutResultsInput = {
    create?: XOR<RaceCreateWithoutResultsInput, RaceUncheckedCreateWithoutResultsInput>
    connectOrCreate?: RaceCreateOrConnectWithoutResultsInput
    connect?: RaceWhereUniqueInput
  }

  export type DriverCreateNestedOneWithoutResultsInput = {
    create?: XOR<DriverCreateWithoutResultsInput, DriverUncheckedCreateWithoutResultsInput>
    connectOrCreate?: DriverCreateOrConnectWithoutResultsInput
    connect?: DriverWhereUniqueInput
  }

  export type ConstructorCreateNestedOneWithoutResultsInput = {
    create?: XOR<ConstructorCreateWithoutResultsInput, ConstructorUncheckedCreateWithoutResultsInput>
    connectOrCreate?: ConstructorCreateOrConnectWithoutResultsInput
    connect?: ConstructorWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type RaceUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<RaceCreateWithoutResultsInput, RaceUncheckedCreateWithoutResultsInput>
    connectOrCreate?: RaceCreateOrConnectWithoutResultsInput
    upsert?: RaceUpsertWithoutResultsInput
    connect?: RaceWhereUniqueInput
    update?: XOR<XOR<RaceUpdateToOneWithWhereWithoutResultsInput, RaceUpdateWithoutResultsInput>, RaceUncheckedUpdateWithoutResultsInput>
  }

  export type DriverUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<DriverCreateWithoutResultsInput, DriverUncheckedCreateWithoutResultsInput>
    connectOrCreate?: DriverCreateOrConnectWithoutResultsInput
    upsert?: DriverUpsertWithoutResultsInput
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutResultsInput, DriverUpdateWithoutResultsInput>, DriverUncheckedUpdateWithoutResultsInput>
  }

  export type ConstructorUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<ConstructorCreateWithoutResultsInput, ConstructorUncheckedCreateWithoutResultsInput>
    connectOrCreate?: ConstructorCreateOrConnectWithoutResultsInput
    upsert?: ConstructorUpsertWithoutResultsInput
    connect?: ConstructorWhereUniqueInput
    update?: XOR<XOR<ConstructorUpdateToOneWithWhereWithoutResultsInput, ConstructorUpdateWithoutResultsInput>, ConstructorUncheckedUpdateWithoutResultsInput>
  }

  export type RaceCreateNestedOneWithoutLapTimesInput = {
    create?: XOR<RaceCreateWithoutLapTimesInput, RaceUncheckedCreateWithoutLapTimesInput>
    connectOrCreate?: RaceCreateOrConnectWithoutLapTimesInput
    connect?: RaceWhereUniqueInput
  }

  export type DriverCreateNestedOneWithoutLapTimesInput = {
    create?: XOR<DriverCreateWithoutLapTimesInput, DriverUncheckedCreateWithoutLapTimesInput>
    connectOrCreate?: DriverCreateOrConnectWithoutLapTimesInput
    connect?: DriverWhereUniqueInput
  }

  export type RaceUpdateOneRequiredWithoutLapTimesNestedInput = {
    create?: XOR<RaceCreateWithoutLapTimesInput, RaceUncheckedCreateWithoutLapTimesInput>
    connectOrCreate?: RaceCreateOrConnectWithoutLapTimesInput
    upsert?: RaceUpsertWithoutLapTimesInput
    connect?: RaceWhereUniqueInput
    update?: XOR<XOR<RaceUpdateToOneWithWhereWithoutLapTimesInput, RaceUpdateWithoutLapTimesInput>, RaceUncheckedUpdateWithoutLapTimesInput>
  }

  export type DriverUpdateOneRequiredWithoutLapTimesNestedInput = {
    create?: XOR<DriverCreateWithoutLapTimesInput, DriverUncheckedCreateWithoutLapTimesInput>
    connectOrCreate?: DriverCreateOrConnectWithoutLapTimesInput
    upsert?: DriverUpsertWithoutLapTimesInput
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutLapTimesInput, DriverUpdateWithoutLapTimesInput>, DriverUncheckedUpdateWithoutLapTimesInput>
  }

  export type DriverCreateNestedOneWithoutStandingsInput = {
    create?: XOR<DriverCreateWithoutStandingsInput, DriverUncheckedCreateWithoutStandingsInput>
    connectOrCreate?: DriverCreateOrConnectWithoutStandingsInput
    connect?: DriverWhereUniqueInput
  }

  export type DriverUpdateOneRequiredWithoutStandingsNestedInput = {
    create?: XOR<DriverCreateWithoutStandingsInput, DriverUncheckedCreateWithoutStandingsInput>
    connectOrCreate?: DriverCreateOrConnectWithoutStandingsInput
    upsert?: DriverUpsertWithoutStandingsInput
    connect?: DriverWhereUniqueInput
    update?: XOR<XOR<DriverUpdateToOneWithWhereWithoutStandingsInput, DriverUpdateWithoutStandingsInput>, DriverUncheckedUpdateWithoutStandingsInput>
  }

  export type ConstructorCreateNestedOneWithoutConstructorStandingsInput = {
    create?: XOR<ConstructorCreateWithoutConstructorStandingsInput, ConstructorUncheckedCreateWithoutConstructorStandingsInput>
    connectOrCreate?: ConstructorCreateOrConnectWithoutConstructorStandingsInput
    connect?: ConstructorWhereUniqueInput
  }

  export type ConstructorUpdateOneRequiredWithoutConstructorStandingsNestedInput = {
    create?: XOR<ConstructorCreateWithoutConstructorStandingsInput, ConstructorUncheckedCreateWithoutConstructorStandingsInput>
    connectOrCreate?: ConstructorCreateOrConnectWithoutConstructorStandingsInput
    upsert?: ConstructorUpsertWithoutConstructorStandingsInput
    connect?: ConstructorWhereUniqueInput
    update?: XOR<XOR<ConstructorUpdateToOneWithWhereWithoutConstructorStandingsInput, ConstructorUpdateWithoutConstructorStandingsInput>, ConstructorUncheckedUpdateWithoutConstructorStandingsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type ResultCreateWithoutDriverInput = {
    id?: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
    race: RaceCreateNestedOneWithoutResultsInput
  }

  export type ResultUncheckedCreateWithoutDriverInput = {
    id?: string
    raceId: string
    constructorId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type ResultCreateOrConnectWithoutDriverInput = {
    where: ResultWhereUniqueInput
    create: XOR<ResultCreateWithoutDriverInput, ResultUncheckedCreateWithoutDriverInput>
  }

  export type ResultCreateManyDriverInputEnvelope = {
    data: ResultCreateManyDriverInput | ResultCreateManyDriverInput[]
    skipDuplicates?: boolean
  }

  export type LapTimeCreateWithoutDriverInput = {
    id?: string
    lap: number
    timeMs: number
    race: RaceCreateNestedOneWithoutLapTimesInput
  }

  export type LapTimeUncheckedCreateWithoutDriverInput = {
    id?: string
    raceId: string
    lap: number
    timeMs: number
  }

  export type LapTimeCreateOrConnectWithoutDriverInput = {
    where: LapTimeWhereUniqueInput
    create: XOR<LapTimeCreateWithoutDriverInput, LapTimeUncheckedCreateWithoutDriverInput>
  }

  export type LapTimeCreateManyDriverInputEnvelope = {
    data: LapTimeCreateManyDriverInput | LapTimeCreateManyDriverInput[]
    skipDuplicates?: boolean
  }

  export type DriverStandingCreateWithoutDriverInput = {
    id?: string
    season: number
    round: number
    constructorId: string
    points: number
    position: number
    wins: number
  }

  export type DriverStandingUncheckedCreateWithoutDriverInput = {
    id?: string
    season: number
    round: number
    constructorId: string
    points: number
    position: number
    wins: number
  }

  export type DriverStandingCreateOrConnectWithoutDriverInput = {
    where: DriverStandingWhereUniqueInput
    create: XOR<DriverStandingCreateWithoutDriverInput, DriverStandingUncheckedCreateWithoutDriverInput>
  }

  export type DriverStandingCreateManyDriverInputEnvelope = {
    data: DriverStandingCreateManyDriverInput | DriverStandingCreateManyDriverInput[]
    skipDuplicates?: boolean
  }

  export type ResultUpsertWithWhereUniqueWithoutDriverInput = {
    where: ResultWhereUniqueInput
    update: XOR<ResultUpdateWithoutDriverInput, ResultUncheckedUpdateWithoutDriverInput>
    create: XOR<ResultCreateWithoutDriverInput, ResultUncheckedCreateWithoutDriverInput>
  }

  export type ResultUpdateWithWhereUniqueWithoutDriverInput = {
    where: ResultWhereUniqueInput
    data: XOR<ResultUpdateWithoutDriverInput, ResultUncheckedUpdateWithoutDriverInput>
  }

  export type ResultUpdateManyWithWhereWithoutDriverInput = {
    where: ResultScalarWhereInput
    data: XOR<ResultUpdateManyMutationInput, ResultUncheckedUpdateManyWithoutDriverInput>
  }

  export type ResultScalarWhereInput = {
    AND?: ResultScalarWhereInput | ResultScalarWhereInput[]
    OR?: ResultScalarWhereInput[]
    NOT?: ResultScalarWhereInput | ResultScalarWhereInput[]
    id?: StringFilter<"Result"> | string
    raceId?: StringFilter<"Result"> | string
    driverId?: StringFilter<"Result"> | string
    constructorId?: StringFilter<"Result"> | string
    grid?: IntFilter<"Result"> | number
    position?: IntNullableFilter<"Result"> | number | null
    positionText?: StringFilter<"Result"> | string
    points?: FloatFilter<"Result"> | number
    status?: StringFilter<"Result"> | string
    fastestLapTime?: StringNullableFilter<"Result"> | string | null
  }

  export type LapTimeUpsertWithWhereUniqueWithoutDriverInput = {
    where: LapTimeWhereUniqueInput
    update: XOR<LapTimeUpdateWithoutDriverInput, LapTimeUncheckedUpdateWithoutDriverInput>
    create: XOR<LapTimeCreateWithoutDriverInput, LapTimeUncheckedCreateWithoutDriverInput>
  }

  export type LapTimeUpdateWithWhereUniqueWithoutDriverInput = {
    where: LapTimeWhereUniqueInput
    data: XOR<LapTimeUpdateWithoutDriverInput, LapTimeUncheckedUpdateWithoutDriverInput>
  }

  export type LapTimeUpdateManyWithWhereWithoutDriverInput = {
    where: LapTimeScalarWhereInput
    data: XOR<LapTimeUpdateManyMutationInput, LapTimeUncheckedUpdateManyWithoutDriverInput>
  }

  export type LapTimeScalarWhereInput = {
    AND?: LapTimeScalarWhereInput | LapTimeScalarWhereInput[]
    OR?: LapTimeScalarWhereInput[]
    NOT?: LapTimeScalarWhereInput | LapTimeScalarWhereInput[]
    id?: StringFilter<"LapTime"> | string
    raceId?: StringFilter<"LapTime"> | string
    driverId?: StringFilter<"LapTime"> | string
    lap?: IntFilter<"LapTime"> | number
    timeMs?: IntFilter<"LapTime"> | number
  }

  export type DriverStandingUpsertWithWhereUniqueWithoutDriverInput = {
    where: DriverStandingWhereUniqueInput
    update: XOR<DriverStandingUpdateWithoutDriverInput, DriverStandingUncheckedUpdateWithoutDriverInput>
    create: XOR<DriverStandingCreateWithoutDriverInput, DriverStandingUncheckedCreateWithoutDriverInput>
  }

  export type DriverStandingUpdateWithWhereUniqueWithoutDriverInput = {
    where: DriverStandingWhereUniqueInput
    data: XOR<DriverStandingUpdateWithoutDriverInput, DriverStandingUncheckedUpdateWithoutDriverInput>
  }

  export type DriverStandingUpdateManyWithWhereWithoutDriverInput = {
    where: DriverStandingScalarWhereInput
    data: XOR<DriverStandingUpdateManyMutationInput, DriverStandingUncheckedUpdateManyWithoutDriverInput>
  }

  export type DriverStandingScalarWhereInput = {
    AND?: DriverStandingScalarWhereInput | DriverStandingScalarWhereInput[]
    OR?: DriverStandingScalarWhereInput[]
    NOT?: DriverStandingScalarWhereInput | DriverStandingScalarWhereInput[]
    id?: StringFilter<"DriverStanding"> | string
    season?: IntFilter<"DriverStanding"> | number
    round?: IntFilter<"DriverStanding"> | number
    driverId?: StringFilter<"DriverStanding"> | string
    constructorId?: StringFilter<"DriverStanding"> | string
    points?: FloatFilter<"DriverStanding"> | number
    position?: IntFilter<"DriverStanding"> | number
    wins?: IntFilter<"DriverStanding"> | number
  }

  export type ResultCreateWithoutConstructorInput = {
    id?: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
    race: RaceCreateNestedOneWithoutResultsInput
    driver: DriverCreateNestedOneWithoutResultsInput
  }

  export type ResultUncheckedCreateWithoutConstructorInput = {
    id?: string
    raceId: string
    driverId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type ResultCreateOrConnectWithoutConstructorInput = {
    where: ResultWhereUniqueInput
    create: XOR<ResultCreateWithoutConstructorInput, ResultUncheckedCreateWithoutConstructorInput>
  }

  export type ResultCreateManyConstructorInputEnvelope = {
    data: ResultCreateManyConstructorInput | ResultCreateManyConstructorInput[]
    skipDuplicates?: boolean
  }

  export type ConstructorStandingCreateWithoutConstructorInput = {
    id?: string
    season: number
    round: number
    points: number
    position: number
    wins: number
  }

  export type ConstructorStandingUncheckedCreateWithoutConstructorInput = {
    id?: string
    season: number
    round: number
    points: number
    position: number
    wins: number
  }

  export type ConstructorStandingCreateOrConnectWithoutConstructorInput = {
    where: ConstructorStandingWhereUniqueInput
    create: XOR<ConstructorStandingCreateWithoutConstructorInput, ConstructorStandingUncheckedCreateWithoutConstructorInput>
  }

  export type ConstructorStandingCreateManyConstructorInputEnvelope = {
    data: ConstructorStandingCreateManyConstructorInput | ConstructorStandingCreateManyConstructorInput[]
    skipDuplicates?: boolean
  }

  export type ResultUpsertWithWhereUniqueWithoutConstructorInput = {
    where: ResultWhereUniqueInput
    update: XOR<ResultUpdateWithoutConstructorInput, ResultUncheckedUpdateWithoutConstructorInput>
    create: XOR<ResultCreateWithoutConstructorInput, ResultUncheckedCreateWithoutConstructorInput>
  }

  export type ResultUpdateWithWhereUniqueWithoutConstructorInput = {
    where: ResultWhereUniqueInput
    data: XOR<ResultUpdateWithoutConstructorInput, ResultUncheckedUpdateWithoutConstructorInput>
  }

  export type ResultUpdateManyWithWhereWithoutConstructorInput = {
    where: ResultScalarWhereInput
    data: XOR<ResultUpdateManyMutationInput, ResultUncheckedUpdateManyWithoutConstructorInput>
  }

  export type ConstructorStandingUpsertWithWhereUniqueWithoutConstructorInput = {
    where: ConstructorStandingWhereUniqueInput
    update: XOR<ConstructorStandingUpdateWithoutConstructorInput, ConstructorStandingUncheckedUpdateWithoutConstructorInput>
    create: XOR<ConstructorStandingCreateWithoutConstructorInput, ConstructorStandingUncheckedCreateWithoutConstructorInput>
  }

  export type ConstructorStandingUpdateWithWhereUniqueWithoutConstructorInput = {
    where: ConstructorStandingWhereUniqueInput
    data: XOR<ConstructorStandingUpdateWithoutConstructorInput, ConstructorStandingUncheckedUpdateWithoutConstructorInput>
  }

  export type ConstructorStandingUpdateManyWithWhereWithoutConstructorInput = {
    where: ConstructorStandingScalarWhereInput
    data: XOR<ConstructorStandingUpdateManyMutationInput, ConstructorStandingUncheckedUpdateManyWithoutConstructorInput>
  }

  export type ConstructorStandingScalarWhereInput = {
    AND?: ConstructorStandingScalarWhereInput | ConstructorStandingScalarWhereInput[]
    OR?: ConstructorStandingScalarWhereInput[]
    NOT?: ConstructorStandingScalarWhereInput | ConstructorStandingScalarWhereInput[]
    id?: StringFilter<"ConstructorStanding"> | string
    season?: IntFilter<"ConstructorStanding"> | number
    round?: IntFilter<"ConstructorStanding"> | number
    constructorId?: StringFilter<"ConstructorStanding"> | string
    points?: FloatFilter<"ConstructorStanding"> | number
    position?: IntFilter<"ConstructorStanding"> | number
    wins?: IntFilter<"ConstructorStanding"> | number
  }

  export type RaceCreateWithoutCircuitInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    results?: ResultCreateNestedManyWithoutRaceInput
    lapTimes?: LapTimeCreateNestedManyWithoutRaceInput
  }

  export type RaceUncheckedCreateWithoutCircuitInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    results?: ResultUncheckedCreateNestedManyWithoutRaceInput
    lapTimes?: LapTimeUncheckedCreateNestedManyWithoutRaceInput
  }

  export type RaceCreateOrConnectWithoutCircuitInput = {
    where: RaceWhereUniqueInput
    create: XOR<RaceCreateWithoutCircuitInput, RaceUncheckedCreateWithoutCircuitInput>
  }

  export type RaceCreateManyCircuitInputEnvelope = {
    data: RaceCreateManyCircuitInput | RaceCreateManyCircuitInput[]
    skipDuplicates?: boolean
  }

  export type RaceUpsertWithWhereUniqueWithoutCircuitInput = {
    where: RaceWhereUniqueInput
    update: XOR<RaceUpdateWithoutCircuitInput, RaceUncheckedUpdateWithoutCircuitInput>
    create: XOR<RaceCreateWithoutCircuitInput, RaceUncheckedCreateWithoutCircuitInput>
  }

  export type RaceUpdateWithWhereUniqueWithoutCircuitInput = {
    where: RaceWhereUniqueInput
    data: XOR<RaceUpdateWithoutCircuitInput, RaceUncheckedUpdateWithoutCircuitInput>
  }

  export type RaceUpdateManyWithWhereWithoutCircuitInput = {
    where: RaceScalarWhereInput
    data: XOR<RaceUpdateManyMutationInput, RaceUncheckedUpdateManyWithoutCircuitInput>
  }

  export type RaceScalarWhereInput = {
    AND?: RaceScalarWhereInput | RaceScalarWhereInput[]
    OR?: RaceScalarWhereInput[]
    NOT?: RaceScalarWhereInput | RaceScalarWhereInput[]
    id?: StringFilter<"Race"> | string
    externalId?: StringFilter<"Race"> | string
    season?: StringFilter<"Race"> | string
    round?: StringFilter<"Race"> | string
    name?: StringFilter<"Race"> | string
    date?: DateTimeFilter<"Race"> | Date | string
    circuitId?: StringFilter<"Race"> | string
  }

  export type CircuitCreateWithoutRacesInput = {
    id?: string
    externalId: string
    name: string
    locality: string
    country: string
    lat: number
    lng: number
  }

  export type CircuitUncheckedCreateWithoutRacesInput = {
    id?: string
    externalId: string
    name: string
    locality: string
    country: string
    lat: number
    lng: number
  }

  export type CircuitCreateOrConnectWithoutRacesInput = {
    where: CircuitWhereUniqueInput
    create: XOR<CircuitCreateWithoutRacesInput, CircuitUncheckedCreateWithoutRacesInput>
  }

  export type ResultCreateWithoutRaceInput = {
    id?: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
    driver: DriverCreateNestedOneWithoutResultsInput
  }

  export type ResultUncheckedCreateWithoutRaceInput = {
    id?: string
    driverId: string
    constructorId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type ResultCreateOrConnectWithoutRaceInput = {
    where: ResultWhereUniqueInput
    create: XOR<ResultCreateWithoutRaceInput, ResultUncheckedCreateWithoutRaceInput>
  }

  export type ResultCreateManyRaceInputEnvelope = {
    data: ResultCreateManyRaceInput | ResultCreateManyRaceInput[]
    skipDuplicates?: boolean
  }

  export type LapTimeCreateWithoutRaceInput = {
    id?: string
    lap: number
    timeMs: number
    driver: DriverCreateNestedOneWithoutLapTimesInput
  }

  export type LapTimeUncheckedCreateWithoutRaceInput = {
    id?: string
    driverId: string
    lap: number
    timeMs: number
  }

  export type LapTimeCreateOrConnectWithoutRaceInput = {
    where: LapTimeWhereUniqueInput
    create: XOR<LapTimeCreateWithoutRaceInput, LapTimeUncheckedCreateWithoutRaceInput>
  }

  export type LapTimeCreateManyRaceInputEnvelope = {
    data: LapTimeCreateManyRaceInput | LapTimeCreateManyRaceInput[]
    skipDuplicates?: boolean
  }

  export type CircuitUpsertWithoutRacesInput = {
    update: XOR<CircuitUpdateWithoutRacesInput, CircuitUncheckedUpdateWithoutRacesInput>
    create: XOR<CircuitCreateWithoutRacesInput, CircuitUncheckedCreateWithoutRacesInput>
    where?: CircuitWhereInput
  }

  export type CircuitUpdateToOneWithWhereWithoutRacesInput = {
    where?: CircuitWhereInput
    data: XOR<CircuitUpdateWithoutRacesInput, CircuitUncheckedUpdateWithoutRacesInput>
  }

  export type CircuitUpdateWithoutRacesInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locality?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    lat?: FloatFieldUpdateOperationsInput | number
    lng?: FloatFieldUpdateOperationsInput | number
  }

  export type CircuitUncheckedUpdateWithoutRacesInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locality?: StringFieldUpdateOperationsInput | string
    country?: StringFieldUpdateOperationsInput | string
    lat?: FloatFieldUpdateOperationsInput | number
    lng?: FloatFieldUpdateOperationsInput | number
  }

  export type ResultUpsertWithWhereUniqueWithoutRaceInput = {
    where: ResultWhereUniqueInput
    update: XOR<ResultUpdateWithoutRaceInput, ResultUncheckedUpdateWithoutRaceInput>
    create: XOR<ResultCreateWithoutRaceInput, ResultUncheckedCreateWithoutRaceInput>
  }

  export type ResultUpdateWithWhereUniqueWithoutRaceInput = {
    where: ResultWhereUniqueInput
    data: XOR<ResultUpdateWithoutRaceInput, ResultUncheckedUpdateWithoutRaceInput>
  }

  export type ResultUpdateManyWithWhereWithoutRaceInput = {
    where: ResultScalarWhereInput
    data: XOR<ResultUpdateManyMutationInput, ResultUncheckedUpdateManyWithoutRaceInput>
  }

  export type LapTimeUpsertWithWhereUniqueWithoutRaceInput = {
    where: LapTimeWhereUniqueInput
    update: XOR<LapTimeUpdateWithoutRaceInput, LapTimeUncheckedUpdateWithoutRaceInput>
    create: XOR<LapTimeCreateWithoutRaceInput, LapTimeUncheckedCreateWithoutRaceInput>
  }

  export type LapTimeUpdateWithWhereUniqueWithoutRaceInput = {
    where: LapTimeWhereUniqueInput
    data: XOR<LapTimeUpdateWithoutRaceInput, LapTimeUncheckedUpdateWithoutRaceInput>
  }

  export type LapTimeUpdateManyWithWhereWithoutRaceInput = {
    where: LapTimeScalarWhereInput
    data: XOR<LapTimeUpdateManyMutationInput, LapTimeUncheckedUpdateManyWithoutRaceInput>
  }

  export type RaceCreateWithoutResultsInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    circuit: CircuitCreateNestedOneWithoutRacesInput
    lapTimes?: LapTimeCreateNestedManyWithoutRaceInput
  }

  export type RaceUncheckedCreateWithoutResultsInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    circuitId: string
    lapTimes?: LapTimeUncheckedCreateNestedManyWithoutRaceInput
  }

  export type RaceCreateOrConnectWithoutResultsInput = {
    where: RaceWhereUniqueInput
    create: XOR<RaceCreateWithoutResultsInput, RaceUncheckedCreateWithoutResultsInput>
  }

  export type DriverCreateWithoutResultsInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    lapTimes?: LapTimeCreateNestedManyWithoutDriverInput
    standings?: DriverStandingCreateNestedManyWithoutDriverInput
  }

  export type DriverUncheckedCreateWithoutResultsInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    lapTimes?: LapTimeUncheckedCreateNestedManyWithoutDriverInput
    standings?: DriverStandingUncheckedCreateNestedManyWithoutDriverInput
  }

  export type DriverCreateOrConnectWithoutResultsInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutResultsInput, DriverUncheckedCreateWithoutResultsInput>
  }

  export type ConstructorCreateWithoutResultsInput = {
    id?: string
    externalId: string
    name: string
    nationality: string
    constructorStandings?: ConstructorStandingCreateNestedManyWithoutConstructorInput
  }

  export type ConstructorUncheckedCreateWithoutResultsInput = {
    id?: string
    externalId: string
    name: string
    nationality: string
    constructorStandings?: ConstructorStandingUncheckedCreateNestedManyWithoutConstructorInput
  }

  export type ConstructorCreateOrConnectWithoutResultsInput = {
    where: ConstructorWhereUniqueInput
    create: XOR<ConstructorCreateWithoutResultsInput, ConstructorUncheckedCreateWithoutResultsInput>
  }

  export type RaceUpsertWithoutResultsInput = {
    update: XOR<RaceUpdateWithoutResultsInput, RaceUncheckedUpdateWithoutResultsInput>
    create: XOR<RaceCreateWithoutResultsInput, RaceUncheckedCreateWithoutResultsInput>
    where?: RaceWhereInput
  }

  export type RaceUpdateToOneWithWhereWithoutResultsInput = {
    where?: RaceWhereInput
    data: XOR<RaceUpdateWithoutResultsInput, RaceUncheckedUpdateWithoutResultsInput>
  }

  export type RaceUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuit?: CircuitUpdateOneRequiredWithoutRacesNestedInput
    lapTimes?: LapTimeUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: StringFieldUpdateOperationsInput | string
    lapTimes?: LapTimeUncheckedUpdateManyWithoutRaceNestedInput
  }

  export type DriverUpsertWithoutResultsInput = {
    update: XOR<DriverUpdateWithoutResultsInput, DriverUncheckedUpdateWithoutResultsInput>
    create: XOR<DriverCreateWithoutResultsInput, DriverUncheckedCreateWithoutResultsInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutResultsInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutResultsInput, DriverUncheckedUpdateWithoutResultsInput>
  }

  export type DriverUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    lapTimes?: LapTimeUpdateManyWithoutDriverNestedInput
    standings?: DriverStandingUpdateManyWithoutDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    lapTimes?: LapTimeUncheckedUpdateManyWithoutDriverNestedInput
    standings?: DriverStandingUncheckedUpdateManyWithoutDriverNestedInput
  }

  export type ConstructorUpsertWithoutResultsInput = {
    update: XOR<ConstructorUpdateWithoutResultsInput, ConstructorUncheckedUpdateWithoutResultsInput>
    create: XOR<ConstructorCreateWithoutResultsInput, ConstructorUncheckedCreateWithoutResultsInput>
    where?: ConstructorWhereInput
  }

  export type ConstructorUpdateToOneWithWhereWithoutResultsInput = {
    where?: ConstructorWhereInput
    data: XOR<ConstructorUpdateWithoutResultsInput, ConstructorUncheckedUpdateWithoutResultsInput>
  }

  export type ConstructorUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    constructorStandings?: ConstructorStandingUpdateManyWithoutConstructorNestedInput
  }

  export type ConstructorUncheckedUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    constructorStandings?: ConstructorStandingUncheckedUpdateManyWithoutConstructorNestedInput
  }

  export type RaceCreateWithoutLapTimesInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    circuit: CircuitCreateNestedOneWithoutRacesInput
    results?: ResultCreateNestedManyWithoutRaceInput
  }

  export type RaceUncheckedCreateWithoutLapTimesInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
    circuitId: string
    results?: ResultUncheckedCreateNestedManyWithoutRaceInput
  }

  export type RaceCreateOrConnectWithoutLapTimesInput = {
    where: RaceWhereUniqueInput
    create: XOR<RaceCreateWithoutLapTimesInput, RaceUncheckedCreateWithoutLapTimesInput>
  }

  export type DriverCreateWithoutLapTimesInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    results?: ResultCreateNestedManyWithoutDriverInput
    standings?: DriverStandingCreateNestedManyWithoutDriverInput
  }

  export type DriverUncheckedCreateWithoutLapTimesInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    results?: ResultUncheckedCreateNestedManyWithoutDriverInput
    standings?: DriverStandingUncheckedCreateNestedManyWithoutDriverInput
  }

  export type DriverCreateOrConnectWithoutLapTimesInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutLapTimesInput, DriverUncheckedCreateWithoutLapTimesInput>
  }

  export type RaceUpsertWithoutLapTimesInput = {
    update: XOR<RaceUpdateWithoutLapTimesInput, RaceUncheckedUpdateWithoutLapTimesInput>
    create: XOR<RaceCreateWithoutLapTimesInput, RaceUncheckedCreateWithoutLapTimesInput>
    where?: RaceWhereInput
  }

  export type RaceUpdateToOneWithWhereWithoutLapTimesInput = {
    where?: RaceWhereInput
    data: XOR<RaceUpdateWithoutLapTimesInput, RaceUncheckedUpdateWithoutLapTimesInput>
  }

  export type RaceUpdateWithoutLapTimesInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuit?: CircuitUpdateOneRequiredWithoutRacesNestedInput
    results?: ResultUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateWithoutLapTimesInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    circuitId?: StringFieldUpdateOperationsInput | string
    results?: ResultUncheckedUpdateManyWithoutRaceNestedInput
  }

  export type DriverUpsertWithoutLapTimesInput = {
    update: XOR<DriverUpdateWithoutLapTimesInput, DriverUncheckedUpdateWithoutLapTimesInput>
    create: XOR<DriverCreateWithoutLapTimesInput, DriverUncheckedCreateWithoutLapTimesInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutLapTimesInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutLapTimesInput, DriverUncheckedUpdateWithoutLapTimesInput>
  }

  export type DriverUpdateWithoutLapTimesInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    results?: ResultUpdateManyWithoutDriverNestedInput
    standings?: DriverStandingUpdateManyWithoutDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutLapTimesInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    results?: ResultUncheckedUpdateManyWithoutDriverNestedInput
    standings?: DriverStandingUncheckedUpdateManyWithoutDriverNestedInput
  }

  export type DriverCreateWithoutStandingsInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    results?: ResultCreateNestedManyWithoutDriverInput
    lapTimes?: LapTimeCreateNestedManyWithoutDriverInput
  }

  export type DriverUncheckedCreateWithoutStandingsInput = {
    id?: string
    externalId: string
    code: string
    firstName: string
    lastName: string
    nationality: string
    dateOfBirth: Date | string
    number?: number | null
    results?: ResultUncheckedCreateNestedManyWithoutDriverInput
    lapTimes?: LapTimeUncheckedCreateNestedManyWithoutDriverInput
  }

  export type DriverCreateOrConnectWithoutStandingsInput = {
    where: DriverWhereUniqueInput
    create: XOR<DriverCreateWithoutStandingsInput, DriverUncheckedCreateWithoutStandingsInput>
  }

  export type DriverUpsertWithoutStandingsInput = {
    update: XOR<DriverUpdateWithoutStandingsInput, DriverUncheckedUpdateWithoutStandingsInput>
    create: XOR<DriverCreateWithoutStandingsInput, DriverUncheckedCreateWithoutStandingsInput>
    where?: DriverWhereInput
  }

  export type DriverUpdateToOneWithWhereWithoutStandingsInput = {
    where?: DriverWhereInput
    data: XOR<DriverUpdateWithoutStandingsInput, DriverUncheckedUpdateWithoutStandingsInput>
  }

  export type DriverUpdateWithoutStandingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    results?: ResultUpdateManyWithoutDriverNestedInput
    lapTimes?: LapTimeUpdateManyWithoutDriverNestedInput
  }

  export type DriverUncheckedUpdateWithoutStandingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    dateOfBirth?: DateTimeFieldUpdateOperationsInput | Date | string
    number?: NullableIntFieldUpdateOperationsInput | number | null
    results?: ResultUncheckedUpdateManyWithoutDriverNestedInput
    lapTimes?: LapTimeUncheckedUpdateManyWithoutDriverNestedInput
  }

  export type ConstructorCreateWithoutConstructorStandingsInput = {
    id?: string
    externalId: string
    name: string
    nationality: string
    results?: ResultCreateNestedManyWithoutConstructorInput
  }

  export type ConstructorUncheckedCreateWithoutConstructorStandingsInput = {
    id?: string
    externalId: string
    name: string
    nationality: string
    results?: ResultUncheckedCreateNestedManyWithoutConstructorInput
  }

  export type ConstructorCreateOrConnectWithoutConstructorStandingsInput = {
    where: ConstructorWhereUniqueInput
    create: XOR<ConstructorCreateWithoutConstructorStandingsInput, ConstructorUncheckedCreateWithoutConstructorStandingsInput>
  }

  export type ConstructorUpsertWithoutConstructorStandingsInput = {
    update: XOR<ConstructorUpdateWithoutConstructorStandingsInput, ConstructorUncheckedUpdateWithoutConstructorStandingsInput>
    create: XOR<ConstructorCreateWithoutConstructorStandingsInput, ConstructorUncheckedCreateWithoutConstructorStandingsInput>
    where?: ConstructorWhereInput
  }

  export type ConstructorUpdateToOneWithWhereWithoutConstructorStandingsInput = {
    where?: ConstructorWhereInput
    data: XOR<ConstructorUpdateWithoutConstructorStandingsInput, ConstructorUncheckedUpdateWithoutConstructorStandingsInput>
  }

  export type ConstructorUpdateWithoutConstructorStandingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    results?: ResultUpdateManyWithoutConstructorNestedInput
  }

  export type ConstructorUncheckedUpdateWithoutConstructorStandingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nationality?: StringFieldUpdateOperationsInput | string
    results?: ResultUncheckedUpdateManyWithoutConstructorNestedInput
  }

  export type ResultCreateManyDriverInput = {
    id?: string
    raceId: string
    constructorId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type LapTimeCreateManyDriverInput = {
    id?: string
    raceId: string
    lap: number
    timeMs: number
  }

  export type DriverStandingCreateManyDriverInput = {
    id?: string
    season: number
    round: number
    constructorId: string
    points: number
    position: number
    wins: number
  }

  export type ResultUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
    race?: RaceUpdateOneRequiredWithoutResultsNestedInput
  }

  export type ResultUncheckedUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResultUncheckedUpdateManyWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type LapTimeUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
    race?: RaceUpdateOneRequiredWithoutLapTimesNestedInput
  }

  export type LapTimeUncheckedUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
  }

  export type LapTimeUncheckedUpdateManyWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
  }

  export type DriverStandingUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type DriverStandingUncheckedUpdateWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type DriverStandingUncheckedUpdateManyWithoutDriverInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    constructorId?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type ResultCreateManyConstructorInput = {
    id?: string
    raceId: string
    driverId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type ConstructorStandingCreateManyConstructorInput = {
    id?: string
    season: number
    round: number
    points: number
    position: number
    wins: number
  }

  export type ResultUpdateWithoutConstructorInput = {
    id?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
    race?: RaceUpdateOneRequiredWithoutResultsNestedInput
    driver?: DriverUpdateOneRequiredWithoutResultsNestedInput
  }

  export type ResultUncheckedUpdateWithoutConstructorInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResultUncheckedUpdateManyWithoutConstructorInput = {
    id?: StringFieldUpdateOperationsInput | string
    raceId?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ConstructorStandingUpdateWithoutConstructorInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type ConstructorStandingUncheckedUpdateWithoutConstructorInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type ConstructorStandingUncheckedUpdateManyWithoutConstructorInput = {
    id?: StringFieldUpdateOperationsInput | string
    season?: IntFieldUpdateOperationsInput | number
    round?: IntFieldUpdateOperationsInput | number
    points?: FloatFieldUpdateOperationsInput | number
    position?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
  }

  export type RaceCreateManyCircuitInput = {
    id?: string
    externalId: string
    season: string
    round: string
    name: string
    date: Date | string
  }

  export type RaceUpdateWithoutCircuitInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: ResultUpdateManyWithoutRaceNestedInput
    lapTimes?: LapTimeUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateWithoutCircuitInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: ResultUncheckedUpdateManyWithoutRaceNestedInput
    lapTimes?: LapTimeUncheckedUpdateManyWithoutRaceNestedInput
  }

  export type RaceUncheckedUpdateManyWithoutCircuitInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalId?: StringFieldUpdateOperationsInput | string
    season?: StringFieldUpdateOperationsInput | string
    round?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ResultCreateManyRaceInput = {
    id?: string
    driverId: string
    constructorId: string
    grid: number
    position?: number | null
    positionText: string
    points: number
    status: string
    fastestLapTime?: string | null
  }

  export type LapTimeCreateManyRaceInput = {
    id?: string
    driverId: string
    lap: number
    timeMs: number
  }

  export type ResultUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
    driver?: DriverUpdateOneRequiredWithoutResultsNestedInput
  }

  export type ResultUncheckedUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ResultUncheckedUpdateManyWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    constructorId?: StringFieldUpdateOperationsInput | string
    grid?: IntFieldUpdateOperationsInput | number
    position?: NullableIntFieldUpdateOperationsInput | number | null
    positionText?: StringFieldUpdateOperationsInput | string
    points?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    fastestLapTime?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type LapTimeUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
    driver?: DriverUpdateOneRequiredWithoutLapTimesNestedInput
  }

  export type LapTimeUncheckedUpdateWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
  }

  export type LapTimeUncheckedUpdateManyWithoutRaceInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverId?: StringFieldUpdateOperationsInput | string
    lap?: IntFieldUpdateOperationsInput | number
    timeMs?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}