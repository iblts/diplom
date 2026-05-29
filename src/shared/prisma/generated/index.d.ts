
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
 * Model MaterialCategory
 * 
 */
export type MaterialCategory = $Result.DefaultSelection<Prisma.$MaterialCategoryPayload>
/**
 * Model MaterialType
 * 
 */
export type MaterialType = $Result.DefaultSelection<Prisma.$MaterialTypePayload>
/**
 * Model Gost
 * 
 */
export type Gost = $Result.DefaultSelection<Prisma.$GostPayload>
/**
 * Model MeasurementUnit
 * 
 */
export type MeasurementUnit = $Result.DefaultSelection<Prisma.$MeasurementUnitPayload>
/**
 * Model TestType
 * 
 */
export type TestType = $Result.DefaultSelection<Prisma.$TestTypePayload>
/**
 * Model TestParameter
 * 
 */
export type TestParameter = $Result.DefaultSelection<Prisma.$TestParameterPayload>
/**
 * Model Normative
 * 
 */
export type Normative = $Result.DefaultSelection<Prisma.$NormativePayload>
/**
 * Model RawMaterial
 * 
 */
export type RawMaterial = $Result.DefaultSelection<Prisma.$RawMaterialPayload>
/**
 * Model Batch
 * 
 */
export type Batch = $Result.DefaultSelection<Prisma.$BatchPayload>
/**
 * Model Sample
 * 
 */
export type Sample = $Result.DefaultSelection<Prisma.$SamplePayload>
/**
 * Model Test
 * 
 */
export type Test = $Result.DefaultSelection<Prisma.$TestPayload>
/**
 * Model TestResult
 * 
 */
export type TestResult = $Result.DefaultSelection<Prisma.$TestResultPayload>
/**
 * Model Alert
 * 
 */
export type Alert = $Result.DefaultSelection<Prisma.$AlertPayload>
/**
 * Model AlertSeverity
 * 
 */
export type AlertSeverity = $Result.DefaultSelection<Prisma.$AlertSeverityPayload>
/**
 * Model Report
 * 
 */
export type Report = $Result.DefaultSelection<Prisma.$ReportPayload>
/**
 * Model Role
 * 
 */
export type Role = $Result.DefaultSelection<Prisma.$RolePayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more MaterialCategories
 * const materialCategories = await prisma.materialCategory.findMany()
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
   * // Fetch zero or more MaterialCategories
   * const materialCategories = await prisma.materialCategory.findMany()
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
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.materialCategory`: Exposes CRUD operations for the **MaterialCategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MaterialCategories
    * const materialCategories = await prisma.materialCategory.findMany()
    * ```
    */
  get materialCategory(): Prisma.MaterialCategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.materialType`: Exposes CRUD operations for the **MaterialType** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MaterialTypes
    * const materialTypes = await prisma.materialType.findMany()
    * ```
    */
  get materialType(): Prisma.MaterialTypeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.gost`: Exposes CRUD operations for the **Gost** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Gosts
    * const gosts = await prisma.gost.findMany()
    * ```
    */
  get gost(): Prisma.GostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.measurementUnit`: Exposes CRUD operations for the **MeasurementUnit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MeasurementUnits
    * const measurementUnits = await prisma.measurementUnit.findMany()
    * ```
    */
  get measurementUnit(): Prisma.MeasurementUnitDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.testType`: Exposes CRUD operations for the **TestType** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TestTypes
    * const testTypes = await prisma.testType.findMany()
    * ```
    */
  get testType(): Prisma.TestTypeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.testParameter`: Exposes CRUD operations for the **TestParameter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TestParameters
    * const testParameters = await prisma.testParameter.findMany()
    * ```
    */
  get testParameter(): Prisma.TestParameterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.normative`: Exposes CRUD operations for the **Normative** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Normatives
    * const normatives = await prisma.normative.findMany()
    * ```
    */
  get normative(): Prisma.NormativeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rawMaterial`: Exposes CRUD operations for the **RawMaterial** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RawMaterials
    * const rawMaterials = await prisma.rawMaterial.findMany()
    * ```
    */
  get rawMaterial(): Prisma.RawMaterialDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.batch`: Exposes CRUD operations for the **Batch** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Batches
    * const batches = await prisma.batch.findMany()
    * ```
    */
  get batch(): Prisma.BatchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sample`: Exposes CRUD operations for the **Sample** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Samples
    * const samples = await prisma.sample.findMany()
    * ```
    */
  get sample(): Prisma.SampleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.test`: Exposes CRUD operations for the **Test** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tests
    * const tests = await prisma.test.findMany()
    * ```
    */
  get test(): Prisma.TestDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.testResult`: Exposes CRUD operations for the **TestResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TestResults
    * const testResults = await prisma.testResult.findMany()
    * ```
    */
  get testResult(): Prisma.TestResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.alert`: Exposes CRUD operations for the **Alert** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Alerts
    * const alerts = await prisma.alert.findMany()
    * ```
    */
  get alert(): Prisma.AlertDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.alertSeverity`: Exposes CRUD operations for the **AlertSeverity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AlertSeverities
    * const alertSeverities = await prisma.alertSeverity.findMany()
    * ```
    */
  get alertSeverity(): Prisma.AlertSeverityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.report`: Exposes CRUD operations for the **Report** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reports
    * const reports = await prisma.report.findMany()
    * ```
    */
  get report(): Prisma.ReportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.role`: Exposes CRUD operations for the **Role** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.role.findMany()
    * ```
    */
  get role(): Prisma.RoleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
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
    MaterialCategory: 'MaterialCategory',
    MaterialType: 'MaterialType',
    Gost: 'Gost',
    MeasurementUnit: 'MeasurementUnit',
    TestType: 'TestType',
    TestParameter: 'TestParameter',
    Normative: 'Normative',
    RawMaterial: 'RawMaterial',
    Batch: 'Batch',
    Sample: 'Sample',
    Test: 'Test',
    TestResult: 'TestResult',
    Alert: 'Alert',
    AlertSeverity: 'AlertSeverity',
    Report: 'Report',
    Role: 'Role',
    User: 'User'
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
      modelProps: "materialCategory" | "materialType" | "gost" | "measurementUnit" | "testType" | "testParameter" | "normative" | "rawMaterial" | "batch" | "sample" | "test" | "testResult" | "alert" | "alertSeverity" | "report" | "role" | "user"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      MaterialCategory: {
        payload: Prisma.$MaterialCategoryPayload<ExtArgs>
        fields: Prisma.MaterialCategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MaterialCategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MaterialCategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>
          }
          findFirst: {
            args: Prisma.MaterialCategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MaterialCategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>
          }
          findMany: {
            args: Prisma.MaterialCategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>[]
          }
          create: {
            args: Prisma.MaterialCategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>
          }
          createMany: {
            args: Prisma.MaterialCategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MaterialCategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>[]
          }
          delete: {
            args: Prisma.MaterialCategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>
          }
          update: {
            args: Prisma.MaterialCategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>
          }
          deleteMany: {
            args: Prisma.MaterialCategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MaterialCategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MaterialCategoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>[]
          }
          upsert: {
            args: Prisma.MaterialCategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialCategoryPayload>
          }
          aggregate: {
            args: Prisma.MaterialCategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMaterialCategory>
          }
          groupBy: {
            args: Prisma.MaterialCategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<MaterialCategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.MaterialCategoryCountArgs<ExtArgs>
            result: $Utils.Optional<MaterialCategoryCountAggregateOutputType> | number
          }
        }
      }
      MaterialType: {
        payload: Prisma.$MaterialTypePayload<ExtArgs>
        fields: Prisma.MaterialTypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MaterialTypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MaterialTypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>
          }
          findFirst: {
            args: Prisma.MaterialTypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MaterialTypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>
          }
          findMany: {
            args: Prisma.MaterialTypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>[]
          }
          create: {
            args: Prisma.MaterialTypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>
          }
          createMany: {
            args: Prisma.MaterialTypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MaterialTypeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>[]
          }
          delete: {
            args: Prisma.MaterialTypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>
          }
          update: {
            args: Prisma.MaterialTypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>
          }
          deleteMany: {
            args: Prisma.MaterialTypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MaterialTypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MaterialTypeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>[]
          }
          upsert: {
            args: Prisma.MaterialTypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaterialTypePayload>
          }
          aggregate: {
            args: Prisma.MaterialTypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMaterialType>
          }
          groupBy: {
            args: Prisma.MaterialTypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<MaterialTypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.MaterialTypeCountArgs<ExtArgs>
            result: $Utils.Optional<MaterialTypeCountAggregateOutputType> | number
          }
        }
      }
      Gost: {
        payload: Prisma.$GostPayload<ExtArgs>
        fields: Prisma.GostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>
          }
          findFirst: {
            args: Prisma.GostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>
          }
          findMany: {
            args: Prisma.GostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>[]
          }
          create: {
            args: Prisma.GostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>
          }
          createMany: {
            args: Prisma.GostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>[]
          }
          delete: {
            args: Prisma.GostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>
          }
          update: {
            args: Prisma.GostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>
          }
          deleteMany: {
            args: Prisma.GostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>[]
          }
          upsert: {
            args: Prisma.GostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GostPayload>
          }
          aggregate: {
            args: Prisma.GostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGost>
          }
          groupBy: {
            args: Prisma.GostGroupByArgs<ExtArgs>
            result: $Utils.Optional<GostGroupByOutputType>[]
          }
          count: {
            args: Prisma.GostCountArgs<ExtArgs>
            result: $Utils.Optional<GostCountAggregateOutputType> | number
          }
        }
      }
      MeasurementUnit: {
        payload: Prisma.$MeasurementUnitPayload<ExtArgs>
        fields: Prisma.MeasurementUnitFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MeasurementUnitFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MeasurementUnitFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>
          }
          findFirst: {
            args: Prisma.MeasurementUnitFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MeasurementUnitFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>
          }
          findMany: {
            args: Prisma.MeasurementUnitFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>[]
          }
          create: {
            args: Prisma.MeasurementUnitCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>
          }
          createMany: {
            args: Prisma.MeasurementUnitCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MeasurementUnitCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>[]
          }
          delete: {
            args: Prisma.MeasurementUnitDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>
          }
          update: {
            args: Prisma.MeasurementUnitUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>
          }
          deleteMany: {
            args: Prisma.MeasurementUnitDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MeasurementUnitUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MeasurementUnitUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>[]
          }
          upsert: {
            args: Prisma.MeasurementUnitUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementUnitPayload>
          }
          aggregate: {
            args: Prisma.MeasurementUnitAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMeasurementUnit>
          }
          groupBy: {
            args: Prisma.MeasurementUnitGroupByArgs<ExtArgs>
            result: $Utils.Optional<MeasurementUnitGroupByOutputType>[]
          }
          count: {
            args: Prisma.MeasurementUnitCountArgs<ExtArgs>
            result: $Utils.Optional<MeasurementUnitCountAggregateOutputType> | number
          }
        }
      }
      TestType: {
        payload: Prisma.$TestTypePayload<ExtArgs>
        fields: Prisma.TestTypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TestTypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TestTypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>
          }
          findFirst: {
            args: Prisma.TestTypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TestTypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>
          }
          findMany: {
            args: Prisma.TestTypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>[]
          }
          create: {
            args: Prisma.TestTypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>
          }
          createMany: {
            args: Prisma.TestTypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TestTypeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>[]
          }
          delete: {
            args: Prisma.TestTypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>
          }
          update: {
            args: Prisma.TestTypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>
          }
          deleteMany: {
            args: Prisma.TestTypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TestTypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TestTypeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>[]
          }
          upsert: {
            args: Prisma.TestTypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestTypePayload>
          }
          aggregate: {
            args: Prisma.TestTypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTestType>
          }
          groupBy: {
            args: Prisma.TestTypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<TestTypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.TestTypeCountArgs<ExtArgs>
            result: $Utils.Optional<TestTypeCountAggregateOutputType> | number
          }
        }
      }
      TestParameter: {
        payload: Prisma.$TestParameterPayload<ExtArgs>
        fields: Prisma.TestParameterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TestParameterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TestParameterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>
          }
          findFirst: {
            args: Prisma.TestParameterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TestParameterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>
          }
          findMany: {
            args: Prisma.TestParameterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>[]
          }
          create: {
            args: Prisma.TestParameterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>
          }
          createMany: {
            args: Prisma.TestParameterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TestParameterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>[]
          }
          delete: {
            args: Prisma.TestParameterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>
          }
          update: {
            args: Prisma.TestParameterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>
          }
          deleteMany: {
            args: Prisma.TestParameterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TestParameterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TestParameterUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>[]
          }
          upsert: {
            args: Prisma.TestParameterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestParameterPayload>
          }
          aggregate: {
            args: Prisma.TestParameterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTestParameter>
          }
          groupBy: {
            args: Prisma.TestParameterGroupByArgs<ExtArgs>
            result: $Utils.Optional<TestParameterGroupByOutputType>[]
          }
          count: {
            args: Prisma.TestParameterCountArgs<ExtArgs>
            result: $Utils.Optional<TestParameterCountAggregateOutputType> | number
          }
        }
      }
      Normative: {
        payload: Prisma.$NormativePayload<ExtArgs>
        fields: Prisma.NormativeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NormativeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NormativeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>
          }
          findFirst: {
            args: Prisma.NormativeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NormativeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>
          }
          findMany: {
            args: Prisma.NormativeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>[]
          }
          create: {
            args: Prisma.NormativeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>
          }
          createMany: {
            args: Prisma.NormativeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NormativeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>[]
          }
          delete: {
            args: Prisma.NormativeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>
          }
          update: {
            args: Prisma.NormativeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>
          }
          deleteMany: {
            args: Prisma.NormativeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NormativeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.NormativeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>[]
          }
          upsert: {
            args: Prisma.NormativeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NormativePayload>
          }
          aggregate: {
            args: Prisma.NormativeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNormative>
          }
          groupBy: {
            args: Prisma.NormativeGroupByArgs<ExtArgs>
            result: $Utils.Optional<NormativeGroupByOutputType>[]
          }
          count: {
            args: Prisma.NormativeCountArgs<ExtArgs>
            result: $Utils.Optional<NormativeCountAggregateOutputType> | number
          }
        }
      }
      RawMaterial: {
        payload: Prisma.$RawMaterialPayload<ExtArgs>
        fields: Prisma.RawMaterialFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RawMaterialFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RawMaterialFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>
          }
          findFirst: {
            args: Prisma.RawMaterialFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RawMaterialFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>
          }
          findMany: {
            args: Prisma.RawMaterialFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>[]
          }
          create: {
            args: Prisma.RawMaterialCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>
          }
          createMany: {
            args: Prisma.RawMaterialCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RawMaterialCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>[]
          }
          delete: {
            args: Prisma.RawMaterialDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>
          }
          update: {
            args: Prisma.RawMaterialUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>
          }
          deleteMany: {
            args: Prisma.RawMaterialDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RawMaterialUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RawMaterialUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>[]
          }
          upsert: {
            args: Prisma.RawMaterialUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialPayload>
          }
          aggregate: {
            args: Prisma.RawMaterialAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRawMaterial>
          }
          groupBy: {
            args: Prisma.RawMaterialGroupByArgs<ExtArgs>
            result: $Utils.Optional<RawMaterialGroupByOutputType>[]
          }
          count: {
            args: Prisma.RawMaterialCountArgs<ExtArgs>
            result: $Utils.Optional<RawMaterialCountAggregateOutputType> | number
          }
        }
      }
      Batch: {
        payload: Prisma.$BatchPayload<ExtArgs>
        fields: Prisma.BatchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BatchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BatchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          findFirst: {
            args: Prisma.BatchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BatchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          findMany: {
            args: Prisma.BatchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>[]
          }
          create: {
            args: Prisma.BatchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          createMany: {
            args: Prisma.BatchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BatchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>[]
          }
          delete: {
            args: Prisma.BatchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          update: {
            args: Prisma.BatchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          deleteMany: {
            args: Prisma.BatchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BatchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BatchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>[]
          }
          upsert: {
            args: Prisma.BatchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BatchPayload>
          }
          aggregate: {
            args: Prisma.BatchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBatch>
          }
          groupBy: {
            args: Prisma.BatchGroupByArgs<ExtArgs>
            result: $Utils.Optional<BatchGroupByOutputType>[]
          }
          count: {
            args: Prisma.BatchCountArgs<ExtArgs>
            result: $Utils.Optional<BatchCountAggregateOutputType> | number
          }
        }
      }
      Sample: {
        payload: Prisma.$SamplePayload<ExtArgs>
        fields: Prisma.SampleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SampleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SampleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>
          }
          findFirst: {
            args: Prisma.SampleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SampleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>
          }
          findMany: {
            args: Prisma.SampleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>[]
          }
          create: {
            args: Prisma.SampleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>
          }
          createMany: {
            args: Prisma.SampleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SampleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>[]
          }
          delete: {
            args: Prisma.SampleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>
          }
          update: {
            args: Prisma.SampleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>
          }
          deleteMany: {
            args: Prisma.SampleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SampleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SampleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>[]
          }
          upsert: {
            args: Prisma.SampleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SamplePayload>
          }
          aggregate: {
            args: Prisma.SampleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSample>
          }
          groupBy: {
            args: Prisma.SampleGroupByArgs<ExtArgs>
            result: $Utils.Optional<SampleGroupByOutputType>[]
          }
          count: {
            args: Prisma.SampleCountArgs<ExtArgs>
            result: $Utils.Optional<SampleCountAggregateOutputType> | number
          }
        }
      }
      Test: {
        payload: Prisma.$TestPayload<ExtArgs>
        fields: Prisma.TestFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TestFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TestFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          findFirst: {
            args: Prisma.TestFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TestFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          findMany: {
            args: Prisma.TestFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>[]
          }
          create: {
            args: Prisma.TestCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          createMany: {
            args: Prisma.TestCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TestCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>[]
          }
          delete: {
            args: Prisma.TestDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          update: {
            args: Prisma.TestUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          deleteMany: {
            args: Prisma.TestDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TestUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TestUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>[]
          }
          upsert: {
            args: Prisma.TestUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          aggregate: {
            args: Prisma.TestAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTest>
          }
          groupBy: {
            args: Prisma.TestGroupByArgs<ExtArgs>
            result: $Utils.Optional<TestGroupByOutputType>[]
          }
          count: {
            args: Prisma.TestCountArgs<ExtArgs>
            result: $Utils.Optional<TestCountAggregateOutputType> | number
          }
        }
      }
      TestResult: {
        payload: Prisma.$TestResultPayload<ExtArgs>
        fields: Prisma.TestResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TestResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TestResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>
          }
          findFirst: {
            args: Prisma.TestResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TestResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>
          }
          findMany: {
            args: Prisma.TestResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>[]
          }
          create: {
            args: Prisma.TestResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>
          }
          createMany: {
            args: Prisma.TestResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TestResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>[]
          }
          delete: {
            args: Prisma.TestResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>
          }
          update: {
            args: Prisma.TestResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>
          }
          deleteMany: {
            args: Prisma.TestResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TestResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TestResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>[]
          }
          upsert: {
            args: Prisma.TestResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestResultPayload>
          }
          aggregate: {
            args: Prisma.TestResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTestResult>
          }
          groupBy: {
            args: Prisma.TestResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<TestResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.TestResultCountArgs<ExtArgs>
            result: $Utils.Optional<TestResultCountAggregateOutputType> | number
          }
        }
      }
      Alert: {
        payload: Prisma.$AlertPayload<ExtArgs>
        fields: Prisma.AlertFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AlertFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AlertFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          findFirst: {
            args: Prisma.AlertFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AlertFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          findMany: {
            args: Prisma.AlertFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          create: {
            args: Prisma.AlertCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          createMany: {
            args: Prisma.AlertCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AlertCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          delete: {
            args: Prisma.AlertDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          update: {
            args: Prisma.AlertUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          deleteMany: {
            args: Prisma.AlertDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AlertUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AlertUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>[]
          }
          upsert: {
            args: Prisma.AlertUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertPayload>
          }
          aggregate: {
            args: Prisma.AlertAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAlert>
          }
          groupBy: {
            args: Prisma.AlertGroupByArgs<ExtArgs>
            result: $Utils.Optional<AlertGroupByOutputType>[]
          }
          count: {
            args: Prisma.AlertCountArgs<ExtArgs>
            result: $Utils.Optional<AlertCountAggregateOutputType> | number
          }
        }
      }
      AlertSeverity: {
        payload: Prisma.$AlertSeverityPayload<ExtArgs>
        fields: Prisma.AlertSeverityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AlertSeverityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AlertSeverityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>
          }
          findFirst: {
            args: Prisma.AlertSeverityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AlertSeverityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>
          }
          findMany: {
            args: Prisma.AlertSeverityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>[]
          }
          create: {
            args: Prisma.AlertSeverityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>
          }
          createMany: {
            args: Prisma.AlertSeverityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AlertSeverityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>[]
          }
          delete: {
            args: Prisma.AlertSeverityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>
          }
          update: {
            args: Prisma.AlertSeverityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>
          }
          deleteMany: {
            args: Prisma.AlertSeverityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AlertSeverityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AlertSeverityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>[]
          }
          upsert: {
            args: Prisma.AlertSeverityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AlertSeverityPayload>
          }
          aggregate: {
            args: Prisma.AlertSeverityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAlertSeverity>
          }
          groupBy: {
            args: Prisma.AlertSeverityGroupByArgs<ExtArgs>
            result: $Utils.Optional<AlertSeverityGroupByOutputType>[]
          }
          count: {
            args: Prisma.AlertSeverityCountArgs<ExtArgs>
            result: $Utils.Optional<AlertSeverityCountAggregateOutputType> | number
          }
        }
      }
      Report: {
        payload: Prisma.$ReportPayload<ExtArgs>
        fields: Prisma.ReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findFirst: {
            args: Prisma.ReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findMany: {
            args: Prisma.ReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          create: {
            args: Prisma.ReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          createMany: {
            args: Prisma.ReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          delete: {
            args: Prisma.ReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          update: {
            args: Prisma.ReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          deleteMany: {
            args: Prisma.ReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          upsert: {
            args: Prisma.ReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          aggregate: {
            args: Prisma.ReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReport>
          }
          groupBy: {
            args: Prisma.ReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReportCountArgs<ExtArgs>
            result: $Utils.Optional<ReportCountAggregateOutputType> | number
          }
        }
      }
      Role: {
        payload: Prisma.$RolePayload<ExtArgs>
        fields: Prisma.RoleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findFirst: {
            args: Prisma.RoleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findMany: {
            args: Prisma.RoleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          create: {
            args: Prisma.RoleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          createMany: {
            args: Prisma.RoleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          delete: {
            args: Prisma.RoleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          update: {
            args: Prisma.RoleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          deleteMany: {
            args: Prisma.RoleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          upsert: {
            args: Prisma.RoleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          aggregate: {
            args: Prisma.RoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole>
          }
          groupBy: {
            args: Prisma.RoleGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoleCountArgs<ExtArgs>
            result: $Utils.Optional<RoleCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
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
    materialCategory?: MaterialCategoryOmit
    materialType?: MaterialTypeOmit
    gost?: GostOmit
    measurementUnit?: MeasurementUnitOmit
    testType?: TestTypeOmit
    testParameter?: TestParameterOmit
    normative?: NormativeOmit
    rawMaterial?: RawMaterialOmit
    batch?: BatchOmit
    sample?: SampleOmit
    test?: TestOmit
    testResult?: TestResultOmit
    alert?: AlertOmit
    alertSeverity?: AlertSeverityOmit
    report?: ReportOmit
    role?: RoleOmit
    user?: UserOmit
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
   * Count Type MaterialCategoryCountOutputType
   */

  export type MaterialCategoryCountOutputType = {
    materialTypes: number
  }

  export type MaterialCategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materialTypes?: boolean | MaterialCategoryCountOutputTypeCountMaterialTypesArgs
  }

  // Custom InputTypes
  /**
   * MaterialCategoryCountOutputType without action
   */
  export type MaterialCategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategoryCountOutputType
     */
    select?: MaterialCategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MaterialCategoryCountOutputType without action
   */
  export type MaterialCategoryCountOutputTypeCountMaterialTypesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaterialTypeWhereInput
  }


  /**
   * Count Type MaterialTypeCountOutputType
   */

  export type MaterialTypeCountOutputType = {
    samples: number
    testTypes: number
  }

  export type MaterialTypeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    samples?: boolean | MaterialTypeCountOutputTypeCountSamplesArgs
    testTypes?: boolean | MaterialTypeCountOutputTypeCountTestTypesArgs
  }

  // Custom InputTypes
  /**
   * MaterialTypeCountOutputType without action
   */
  export type MaterialTypeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialTypeCountOutputType
     */
    select?: MaterialTypeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MaterialTypeCountOutputType without action
   */
  export type MaterialTypeCountOutputTypeCountSamplesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SampleWhereInput
  }

  /**
   * MaterialTypeCountOutputType without action
   */
  export type MaterialTypeCountOutputTypeCountTestTypesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestTypeWhereInput
  }


  /**
   * Count Type GostCountOutputType
   */

  export type GostCountOutputType = {
    testTypes: number
  }

  export type GostCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    testTypes?: boolean | GostCountOutputTypeCountTestTypesArgs
  }

  // Custom InputTypes
  /**
   * GostCountOutputType without action
   */
  export type GostCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GostCountOutputType
     */
    select?: GostCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GostCountOutputType without action
   */
  export type GostCountOutputTypeCountTestTypesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestTypeWhereInput
  }


  /**
   * Count Type MeasurementUnitCountOutputType
   */

  export type MeasurementUnitCountOutputType = {
    parameters: number
  }

  export type MeasurementUnitCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameters?: boolean | MeasurementUnitCountOutputTypeCountParametersArgs
  }

  // Custom InputTypes
  /**
   * MeasurementUnitCountOutputType without action
   */
  export type MeasurementUnitCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnitCountOutputType
     */
    select?: MeasurementUnitCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MeasurementUnitCountOutputType without action
   */
  export type MeasurementUnitCountOutputTypeCountParametersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestParameterWhereInput
  }


  /**
   * Count Type TestTypeCountOutputType
   */

  export type TestTypeCountOutputType = {
    tests: number
    parameters: number
  }

  export type TestTypeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tests?: boolean | TestTypeCountOutputTypeCountTestsArgs
    parameters?: boolean | TestTypeCountOutputTypeCountParametersArgs
  }

  // Custom InputTypes
  /**
   * TestTypeCountOutputType without action
   */
  export type TestTypeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestTypeCountOutputType
     */
    select?: TestTypeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TestTypeCountOutputType without action
   */
  export type TestTypeCountOutputTypeCountTestsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestWhereInput
  }

  /**
   * TestTypeCountOutputType without action
   */
  export type TestTypeCountOutputTypeCountParametersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestParameterWhereInput
  }


  /**
   * Count Type TestParameterCountOutputType
   */

  export type TestParameterCountOutputType = {
    results: number
  }

  export type TestParameterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | TestParameterCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * TestParameterCountOutputType without action
   */
  export type TestParameterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameterCountOutputType
     */
    select?: TestParameterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TestParameterCountOutputType without action
   */
  export type TestParameterCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestResultWhereInput
  }


  /**
   * Count Type RawMaterialCountOutputType
   */

  export type RawMaterialCountOutputType = {
    batches: number
  }

  export type RawMaterialCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batches?: boolean | RawMaterialCountOutputTypeCountBatchesArgs
  }

  // Custom InputTypes
  /**
   * RawMaterialCountOutputType without action
   */
  export type RawMaterialCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialCountOutputType
     */
    select?: RawMaterialCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RawMaterialCountOutputType without action
   */
  export type RawMaterialCountOutputTypeCountBatchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
  }


  /**
   * Count Type BatchCountOutputType
   */

  export type BatchCountOutputType = {
    reports: number
    samples: number
  }

  export type BatchCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reports?: boolean | BatchCountOutputTypeCountReportsArgs
    samples?: boolean | BatchCountOutputTypeCountSamplesArgs
  }

  // Custom InputTypes
  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BatchCountOutputType
     */
    select?: BatchCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeCountReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportWhereInput
  }

  /**
   * BatchCountOutputType without action
   */
  export type BatchCountOutputTypeCountSamplesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SampleWhereInput
  }


  /**
   * Count Type SampleCountOutputType
   */

  export type SampleCountOutputType = {
    tests: number
  }

  export type SampleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tests?: boolean | SampleCountOutputTypeCountTestsArgs
  }

  // Custom InputTypes
  /**
   * SampleCountOutputType without action
   */
  export type SampleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SampleCountOutputType
     */
    select?: SampleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SampleCountOutputType without action
   */
  export type SampleCountOutputTypeCountTestsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestWhereInput
  }


  /**
   * Count Type TestCountOutputType
   */

  export type TestCountOutputType = {
    alerts: number
    results: number
  }

  export type TestCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    alerts?: boolean | TestCountOutputTypeCountAlertsArgs
    results?: boolean | TestCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * TestCountOutputType without action
   */
  export type TestCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestCountOutputType
     */
    select?: TestCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TestCountOutputType without action
   */
  export type TestCountOutputTypeCountAlertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
  }

  /**
   * TestCountOutputType without action
   */
  export type TestCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestResultWhereInput
  }


  /**
   * Count Type AlertSeverityCountOutputType
   */

  export type AlertSeverityCountOutputType = {
    alerts: number
  }

  export type AlertSeverityCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    alerts?: boolean | AlertSeverityCountOutputTypeCountAlertsArgs
  }

  // Custom InputTypes
  /**
   * AlertSeverityCountOutputType without action
   */
  export type AlertSeverityCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverityCountOutputType
     */
    select?: AlertSeverityCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AlertSeverityCountOutputType without action
   */
  export type AlertSeverityCountOutputTypeCountAlertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
  }


  /**
   * Count Type RoleCountOutputType
   */

  export type RoleCountOutputType = {
    users: number
  }

  export type RoleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | RoleCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoleCountOutputType
     */
    select?: RoleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Models
   */

  /**
   * Model MaterialCategory
   */

  export type AggregateMaterialCategory = {
    _count: MaterialCategoryCountAggregateOutputType | null
    _avg: MaterialCategoryAvgAggregateOutputType | null
    _sum: MaterialCategorySumAggregateOutputType | null
    _min: MaterialCategoryMinAggregateOutputType | null
    _max: MaterialCategoryMaxAggregateOutputType | null
  }

  export type MaterialCategoryAvgAggregateOutputType = {
    id: number | null
  }

  export type MaterialCategorySumAggregateOutputType = {
    id: number | null
  }

  export type MaterialCategoryMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type MaterialCategoryMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type MaterialCategoryCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type MaterialCategoryAvgAggregateInputType = {
    id?: true
  }

  export type MaterialCategorySumAggregateInputType = {
    id?: true
  }

  export type MaterialCategoryMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type MaterialCategoryMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type MaterialCategoryCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type MaterialCategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaterialCategory to aggregate.
     */
    where?: MaterialCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialCategories to fetch.
     */
    orderBy?: MaterialCategoryOrderByWithRelationInput | MaterialCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MaterialCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MaterialCategories
    **/
    _count?: true | MaterialCategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MaterialCategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MaterialCategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MaterialCategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MaterialCategoryMaxAggregateInputType
  }

  export type GetMaterialCategoryAggregateType<T extends MaterialCategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateMaterialCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMaterialCategory[P]>
      : GetScalarType<T[P], AggregateMaterialCategory[P]>
  }




  export type MaterialCategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaterialCategoryWhereInput
    orderBy?: MaterialCategoryOrderByWithAggregationInput | MaterialCategoryOrderByWithAggregationInput[]
    by: MaterialCategoryScalarFieldEnum[] | MaterialCategoryScalarFieldEnum
    having?: MaterialCategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MaterialCategoryCountAggregateInputType | true
    _avg?: MaterialCategoryAvgAggregateInputType
    _sum?: MaterialCategorySumAggregateInputType
    _min?: MaterialCategoryMinAggregateInputType
    _max?: MaterialCategoryMaxAggregateInputType
  }

  export type MaterialCategoryGroupByOutputType = {
    id: number
    name: string
    _count: MaterialCategoryCountAggregateOutputType | null
    _avg: MaterialCategoryAvgAggregateOutputType | null
    _sum: MaterialCategorySumAggregateOutputType | null
    _min: MaterialCategoryMinAggregateOutputType | null
    _max: MaterialCategoryMaxAggregateOutputType | null
  }

  type GetMaterialCategoryGroupByPayload<T extends MaterialCategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MaterialCategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MaterialCategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MaterialCategoryGroupByOutputType[P]>
            : GetScalarType<T[P], MaterialCategoryGroupByOutputType[P]>
        }
      >
    >


  export type MaterialCategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    materialTypes?: boolean | MaterialCategory$materialTypesArgs<ExtArgs>
    _count?: boolean | MaterialCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materialCategory"]>

  export type MaterialCategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["materialCategory"]>

  export type MaterialCategorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["materialCategory"]>

  export type MaterialCategorySelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type MaterialCategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["materialCategory"]>
  export type MaterialCategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materialTypes?: boolean | MaterialCategory$materialTypesArgs<ExtArgs>
    _count?: boolean | MaterialCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MaterialCategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MaterialCategoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MaterialCategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MaterialCategory"
    objects: {
      materialTypes: Prisma.$MaterialTypePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["materialCategory"]>
    composites: {}
  }

  type MaterialCategoryGetPayload<S extends boolean | null | undefined | MaterialCategoryDefaultArgs> = $Result.GetResult<Prisma.$MaterialCategoryPayload, S>

  type MaterialCategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MaterialCategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MaterialCategoryCountAggregateInputType | true
    }

  export interface MaterialCategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MaterialCategory'], meta: { name: 'MaterialCategory' } }
    /**
     * Find zero or one MaterialCategory that matches the filter.
     * @param {MaterialCategoryFindUniqueArgs} args - Arguments to find a MaterialCategory
     * @example
     * // Get one MaterialCategory
     * const materialCategory = await prisma.materialCategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MaterialCategoryFindUniqueArgs>(args: SelectSubset<T, MaterialCategoryFindUniqueArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MaterialCategory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MaterialCategoryFindUniqueOrThrowArgs} args - Arguments to find a MaterialCategory
     * @example
     * // Get one MaterialCategory
     * const materialCategory = await prisma.materialCategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MaterialCategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, MaterialCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaterialCategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialCategoryFindFirstArgs} args - Arguments to find a MaterialCategory
     * @example
     * // Get one MaterialCategory
     * const materialCategory = await prisma.materialCategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MaterialCategoryFindFirstArgs>(args?: SelectSubset<T, MaterialCategoryFindFirstArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaterialCategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialCategoryFindFirstOrThrowArgs} args - Arguments to find a MaterialCategory
     * @example
     * // Get one MaterialCategory
     * const materialCategory = await prisma.materialCategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MaterialCategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, MaterialCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MaterialCategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialCategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MaterialCategories
     * const materialCategories = await prisma.materialCategory.findMany()
     * 
     * // Get first 10 MaterialCategories
     * const materialCategories = await prisma.materialCategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const materialCategoryWithIdOnly = await prisma.materialCategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MaterialCategoryFindManyArgs>(args?: SelectSubset<T, MaterialCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MaterialCategory.
     * @param {MaterialCategoryCreateArgs} args - Arguments to create a MaterialCategory.
     * @example
     * // Create one MaterialCategory
     * const MaterialCategory = await prisma.materialCategory.create({
     *   data: {
     *     // ... data to create a MaterialCategory
     *   }
     * })
     * 
     */
    create<T extends MaterialCategoryCreateArgs>(args: SelectSubset<T, MaterialCategoryCreateArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MaterialCategories.
     * @param {MaterialCategoryCreateManyArgs} args - Arguments to create many MaterialCategories.
     * @example
     * // Create many MaterialCategories
     * const materialCategory = await prisma.materialCategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MaterialCategoryCreateManyArgs>(args?: SelectSubset<T, MaterialCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MaterialCategories and returns the data saved in the database.
     * @param {MaterialCategoryCreateManyAndReturnArgs} args - Arguments to create many MaterialCategories.
     * @example
     * // Create many MaterialCategories
     * const materialCategory = await prisma.materialCategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MaterialCategories and only return the `id`
     * const materialCategoryWithIdOnly = await prisma.materialCategory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MaterialCategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, MaterialCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MaterialCategory.
     * @param {MaterialCategoryDeleteArgs} args - Arguments to delete one MaterialCategory.
     * @example
     * // Delete one MaterialCategory
     * const MaterialCategory = await prisma.materialCategory.delete({
     *   where: {
     *     // ... filter to delete one MaterialCategory
     *   }
     * })
     * 
     */
    delete<T extends MaterialCategoryDeleteArgs>(args: SelectSubset<T, MaterialCategoryDeleteArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MaterialCategory.
     * @param {MaterialCategoryUpdateArgs} args - Arguments to update one MaterialCategory.
     * @example
     * // Update one MaterialCategory
     * const materialCategory = await prisma.materialCategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MaterialCategoryUpdateArgs>(args: SelectSubset<T, MaterialCategoryUpdateArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MaterialCategories.
     * @param {MaterialCategoryDeleteManyArgs} args - Arguments to filter MaterialCategories to delete.
     * @example
     * // Delete a few MaterialCategories
     * const { count } = await prisma.materialCategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MaterialCategoryDeleteManyArgs>(args?: SelectSubset<T, MaterialCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaterialCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialCategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MaterialCategories
     * const materialCategory = await prisma.materialCategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MaterialCategoryUpdateManyArgs>(args: SelectSubset<T, MaterialCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaterialCategories and returns the data updated in the database.
     * @param {MaterialCategoryUpdateManyAndReturnArgs} args - Arguments to update many MaterialCategories.
     * @example
     * // Update many MaterialCategories
     * const materialCategory = await prisma.materialCategory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MaterialCategories and only return the `id`
     * const materialCategoryWithIdOnly = await prisma.materialCategory.updateManyAndReturn({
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
    updateManyAndReturn<T extends MaterialCategoryUpdateManyAndReturnArgs>(args: SelectSubset<T, MaterialCategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MaterialCategory.
     * @param {MaterialCategoryUpsertArgs} args - Arguments to update or create a MaterialCategory.
     * @example
     * // Update or create a MaterialCategory
     * const materialCategory = await prisma.materialCategory.upsert({
     *   create: {
     *     // ... data to create a MaterialCategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MaterialCategory we want to update
     *   }
     * })
     */
    upsert<T extends MaterialCategoryUpsertArgs>(args: SelectSubset<T, MaterialCategoryUpsertArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MaterialCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialCategoryCountArgs} args - Arguments to filter MaterialCategories to count.
     * @example
     * // Count the number of MaterialCategories
     * const count = await prisma.materialCategory.count({
     *   where: {
     *     // ... the filter for the MaterialCategories we want to count
     *   }
     * })
    **/
    count<T extends MaterialCategoryCountArgs>(
      args?: Subset<T, MaterialCategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MaterialCategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MaterialCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialCategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MaterialCategoryAggregateArgs>(args: Subset<T, MaterialCategoryAggregateArgs>): Prisma.PrismaPromise<GetMaterialCategoryAggregateType<T>>

    /**
     * Group by MaterialCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialCategoryGroupByArgs} args - Group by arguments.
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
      T extends MaterialCategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MaterialCategoryGroupByArgs['orderBy'] }
        : { orderBy?: MaterialCategoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MaterialCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaterialCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MaterialCategory model
   */
  readonly fields: MaterialCategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MaterialCategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MaterialCategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    materialTypes<T extends MaterialCategory$materialTypesArgs<ExtArgs> = {}>(args?: Subset<T, MaterialCategory$materialTypesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the MaterialCategory model
   */
  interface MaterialCategoryFieldRefs {
    readonly id: FieldRef<"MaterialCategory", 'Int'>
    readonly name: FieldRef<"MaterialCategory", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MaterialCategory findUnique
   */
  export type MaterialCategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * Filter, which MaterialCategory to fetch.
     */
    where: MaterialCategoryWhereUniqueInput
  }

  /**
   * MaterialCategory findUniqueOrThrow
   */
  export type MaterialCategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * Filter, which MaterialCategory to fetch.
     */
    where: MaterialCategoryWhereUniqueInput
  }

  /**
   * MaterialCategory findFirst
   */
  export type MaterialCategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * Filter, which MaterialCategory to fetch.
     */
    where?: MaterialCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialCategories to fetch.
     */
    orderBy?: MaterialCategoryOrderByWithRelationInput | MaterialCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaterialCategories.
     */
    cursor?: MaterialCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialCategories.
     */
    distinct?: MaterialCategoryScalarFieldEnum | MaterialCategoryScalarFieldEnum[]
  }

  /**
   * MaterialCategory findFirstOrThrow
   */
  export type MaterialCategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * Filter, which MaterialCategory to fetch.
     */
    where?: MaterialCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialCategories to fetch.
     */
    orderBy?: MaterialCategoryOrderByWithRelationInput | MaterialCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaterialCategories.
     */
    cursor?: MaterialCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialCategories.
     */
    distinct?: MaterialCategoryScalarFieldEnum | MaterialCategoryScalarFieldEnum[]
  }

  /**
   * MaterialCategory findMany
   */
  export type MaterialCategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * Filter, which MaterialCategories to fetch.
     */
    where?: MaterialCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialCategories to fetch.
     */
    orderBy?: MaterialCategoryOrderByWithRelationInput | MaterialCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MaterialCategories.
     */
    cursor?: MaterialCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialCategories.
     */
    distinct?: MaterialCategoryScalarFieldEnum | MaterialCategoryScalarFieldEnum[]
  }

  /**
   * MaterialCategory create
   */
  export type MaterialCategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a MaterialCategory.
     */
    data: XOR<MaterialCategoryCreateInput, MaterialCategoryUncheckedCreateInput>
  }

  /**
   * MaterialCategory createMany
   */
  export type MaterialCategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MaterialCategories.
     */
    data: MaterialCategoryCreateManyInput | MaterialCategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MaterialCategory createManyAndReturn
   */
  export type MaterialCategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * The data used to create many MaterialCategories.
     */
    data: MaterialCategoryCreateManyInput | MaterialCategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MaterialCategory update
   */
  export type MaterialCategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a MaterialCategory.
     */
    data: XOR<MaterialCategoryUpdateInput, MaterialCategoryUncheckedUpdateInput>
    /**
     * Choose, which MaterialCategory to update.
     */
    where: MaterialCategoryWhereUniqueInput
  }

  /**
   * MaterialCategory updateMany
   */
  export type MaterialCategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MaterialCategories.
     */
    data: XOR<MaterialCategoryUpdateManyMutationInput, MaterialCategoryUncheckedUpdateManyInput>
    /**
     * Filter which MaterialCategories to update
     */
    where?: MaterialCategoryWhereInput
    /**
     * Limit how many MaterialCategories to update.
     */
    limit?: number
  }

  /**
   * MaterialCategory updateManyAndReturn
   */
  export type MaterialCategoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * The data used to update MaterialCategories.
     */
    data: XOR<MaterialCategoryUpdateManyMutationInput, MaterialCategoryUncheckedUpdateManyInput>
    /**
     * Filter which MaterialCategories to update
     */
    where?: MaterialCategoryWhereInput
    /**
     * Limit how many MaterialCategories to update.
     */
    limit?: number
  }

  /**
   * MaterialCategory upsert
   */
  export type MaterialCategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the MaterialCategory to update in case it exists.
     */
    where: MaterialCategoryWhereUniqueInput
    /**
     * In case the MaterialCategory found by the `where` argument doesn't exist, create a new MaterialCategory with this data.
     */
    create: XOR<MaterialCategoryCreateInput, MaterialCategoryUncheckedCreateInput>
    /**
     * In case the MaterialCategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MaterialCategoryUpdateInput, MaterialCategoryUncheckedUpdateInput>
  }

  /**
   * MaterialCategory delete
   */
  export type MaterialCategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
    /**
     * Filter which MaterialCategory to delete.
     */
    where: MaterialCategoryWhereUniqueInput
  }

  /**
   * MaterialCategory deleteMany
   */
  export type MaterialCategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaterialCategories to delete
     */
    where?: MaterialCategoryWhereInput
    /**
     * Limit how many MaterialCategories to delete.
     */
    limit?: number
  }

  /**
   * MaterialCategory.materialTypes
   */
  export type MaterialCategory$materialTypesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    where?: MaterialTypeWhereInput
    orderBy?: MaterialTypeOrderByWithRelationInput | MaterialTypeOrderByWithRelationInput[]
    cursor?: MaterialTypeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MaterialTypeScalarFieldEnum | MaterialTypeScalarFieldEnum[]
  }

  /**
   * MaterialCategory without action
   */
  export type MaterialCategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialCategory
     */
    select?: MaterialCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialCategory
     */
    omit?: MaterialCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialCategoryInclude<ExtArgs> | null
  }


  /**
   * Model MaterialType
   */

  export type AggregateMaterialType = {
    _count: MaterialTypeCountAggregateOutputType | null
    _avg: MaterialTypeAvgAggregateOutputType | null
    _sum: MaterialTypeSumAggregateOutputType | null
    _min: MaterialTypeMinAggregateOutputType | null
    _max: MaterialTypeMaxAggregateOutputType | null
  }

  export type MaterialTypeAvgAggregateOutputType = {
    id: number | null
    categoryId: number | null
  }

  export type MaterialTypeSumAggregateOutputType = {
    id: number | null
    categoryId: number | null
  }

  export type MaterialTypeMinAggregateOutputType = {
    id: number | null
    categoryId: number | null
    name: string | null
  }

  export type MaterialTypeMaxAggregateOutputType = {
    id: number | null
    categoryId: number | null
    name: string | null
  }

  export type MaterialTypeCountAggregateOutputType = {
    id: number
    categoryId: number
    name: number
    _all: number
  }


  export type MaterialTypeAvgAggregateInputType = {
    id?: true
    categoryId?: true
  }

  export type MaterialTypeSumAggregateInputType = {
    id?: true
    categoryId?: true
  }

  export type MaterialTypeMinAggregateInputType = {
    id?: true
    categoryId?: true
    name?: true
  }

  export type MaterialTypeMaxAggregateInputType = {
    id?: true
    categoryId?: true
    name?: true
  }

  export type MaterialTypeCountAggregateInputType = {
    id?: true
    categoryId?: true
    name?: true
    _all?: true
  }

  export type MaterialTypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaterialType to aggregate.
     */
    where?: MaterialTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialTypes to fetch.
     */
    orderBy?: MaterialTypeOrderByWithRelationInput | MaterialTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MaterialTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MaterialTypes
    **/
    _count?: true | MaterialTypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MaterialTypeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MaterialTypeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MaterialTypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MaterialTypeMaxAggregateInputType
  }

  export type GetMaterialTypeAggregateType<T extends MaterialTypeAggregateArgs> = {
        [P in keyof T & keyof AggregateMaterialType]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMaterialType[P]>
      : GetScalarType<T[P], AggregateMaterialType[P]>
  }




  export type MaterialTypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaterialTypeWhereInput
    orderBy?: MaterialTypeOrderByWithAggregationInput | MaterialTypeOrderByWithAggregationInput[]
    by: MaterialTypeScalarFieldEnum[] | MaterialTypeScalarFieldEnum
    having?: MaterialTypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MaterialTypeCountAggregateInputType | true
    _avg?: MaterialTypeAvgAggregateInputType
    _sum?: MaterialTypeSumAggregateInputType
    _min?: MaterialTypeMinAggregateInputType
    _max?: MaterialTypeMaxAggregateInputType
  }

  export type MaterialTypeGroupByOutputType = {
    id: number
    categoryId: number
    name: string
    _count: MaterialTypeCountAggregateOutputType | null
    _avg: MaterialTypeAvgAggregateOutputType | null
    _sum: MaterialTypeSumAggregateOutputType | null
    _min: MaterialTypeMinAggregateOutputType | null
    _max: MaterialTypeMaxAggregateOutputType | null
  }

  type GetMaterialTypeGroupByPayload<T extends MaterialTypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MaterialTypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MaterialTypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MaterialTypeGroupByOutputType[P]>
            : GetScalarType<T[P], MaterialTypeGroupByOutputType[P]>
        }
      >
    >


  export type MaterialTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    categoryId?: boolean
    name?: boolean
    category?: boolean | MaterialCategoryDefaultArgs<ExtArgs>
    samples?: boolean | MaterialType$samplesArgs<ExtArgs>
    testTypes?: boolean | MaterialType$testTypesArgs<ExtArgs>
    _count?: boolean | MaterialTypeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materialType"]>

  export type MaterialTypeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    categoryId?: boolean
    name?: boolean
    category?: boolean | MaterialCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materialType"]>

  export type MaterialTypeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    categoryId?: boolean
    name?: boolean
    category?: boolean | MaterialCategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materialType"]>

  export type MaterialTypeSelectScalar = {
    id?: boolean
    categoryId?: boolean
    name?: boolean
  }

  export type MaterialTypeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "categoryId" | "name", ExtArgs["result"]["materialType"]>
  export type MaterialTypeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | MaterialCategoryDefaultArgs<ExtArgs>
    samples?: boolean | MaterialType$samplesArgs<ExtArgs>
    testTypes?: boolean | MaterialType$testTypesArgs<ExtArgs>
    _count?: boolean | MaterialTypeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MaterialTypeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | MaterialCategoryDefaultArgs<ExtArgs>
  }
  export type MaterialTypeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | MaterialCategoryDefaultArgs<ExtArgs>
  }

  export type $MaterialTypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MaterialType"
    objects: {
      category: Prisma.$MaterialCategoryPayload<ExtArgs>
      samples: Prisma.$SamplePayload<ExtArgs>[]
      testTypes: Prisma.$TestTypePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      categoryId: number
      name: string
    }, ExtArgs["result"]["materialType"]>
    composites: {}
  }

  type MaterialTypeGetPayload<S extends boolean | null | undefined | MaterialTypeDefaultArgs> = $Result.GetResult<Prisma.$MaterialTypePayload, S>

  type MaterialTypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MaterialTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MaterialTypeCountAggregateInputType | true
    }

  export interface MaterialTypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MaterialType'], meta: { name: 'MaterialType' } }
    /**
     * Find zero or one MaterialType that matches the filter.
     * @param {MaterialTypeFindUniqueArgs} args - Arguments to find a MaterialType
     * @example
     * // Get one MaterialType
     * const materialType = await prisma.materialType.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MaterialTypeFindUniqueArgs>(args: SelectSubset<T, MaterialTypeFindUniqueArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MaterialType that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MaterialTypeFindUniqueOrThrowArgs} args - Arguments to find a MaterialType
     * @example
     * // Get one MaterialType
     * const materialType = await prisma.materialType.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MaterialTypeFindUniqueOrThrowArgs>(args: SelectSubset<T, MaterialTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaterialType that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialTypeFindFirstArgs} args - Arguments to find a MaterialType
     * @example
     * // Get one MaterialType
     * const materialType = await prisma.materialType.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MaterialTypeFindFirstArgs>(args?: SelectSubset<T, MaterialTypeFindFirstArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaterialType that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialTypeFindFirstOrThrowArgs} args - Arguments to find a MaterialType
     * @example
     * // Get one MaterialType
     * const materialType = await prisma.materialType.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MaterialTypeFindFirstOrThrowArgs>(args?: SelectSubset<T, MaterialTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MaterialTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialTypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MaterialTypes
     * const materialTypes = await prisma.materialType.findMany()
     * 
     * // Get first 10 MaterialTypes
     * const materialTypes = await prisma.materialType.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const materialTypeWithIdOnly = await prisma.materialType.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MaterialTypeFindManyArgs>(args?: SelectSubset<T, MaterialTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MaterialType.
     * @param {MaterialTypeCreateArgs} args - Arguments to create a MaterialType.
     * @example
     * // Create one MaterialType
     * const MaterialType = await prisma.materialType.create({
     *   data: {
     *     // ... data to create a MaterialType
     *   }
     * })
     * 
     */
    create<T extends MaterialTypeCreateArgs>(args: SelectSubset<T, MaterialTypeCreateArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MaterialTypes.
     * @param {MaterialTypeCreateManyArgs} args - Arguments to create many MaterialTypes.
     * @example
     * // Create many MaterialTypes
     * const materialType = await prisma.materialType.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MaterialTypeCreateManyArgs>(args?: SelectSubset<T, MaterialTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MaterialTypes and returns the data saved in the database.
     * @param {MaterialTypeCreateManyAndReturnArgs} args - Arguments to create many MaterialTypes.
     * @example
     * // Create many MaterialTypes
     * const materialType = await prisma.materialType.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MaterialTypes and only return the `id`
     * const materialTypeWithIdOnly = await prisma.materialType.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MaterialTypeCreateManyAndReturnArgs>(args?: SelectSubset<T, MaterialTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MaterialType.
     * @param {MaterialTypeDeleteArgs} args - Arguments to delete one MaterialType.
     * @example
     * // Delete one MaterialType
     * const MaterialType = await prisma.materialType.delete({
     *   where: {
     *     // ... filter to delete one MaterialType
     *   }
     * })
     * 
     */
    delete<T extends MaterialTypeDeleteArgs>(args: SelectSubset<T, MaterialTypeDeleteArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MaterialType.
     * @param {MaterialTypeUpdateArgs} args - Arguments to update one MaterialType.
     * @example
     * // Update one MaterialType
     * const materialType = await prisma.materialType.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MaterialTypeUpdateArgs>(args: SelectSubset<T, MaterialTypeUpdateArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MaterialTypes.
     * @param {MaterialTypeDeleteManyArgs} args - Arguments to filter MaterialTypes to delete.
     * @example
     * // Delete a few MaterialTypes
     * const { count } = await prisma.materialType.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MaterialTypeDeleteManyArgs>(args?: SelectSubset<T, MaterialTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaterialTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialTypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MaterialTypes
     * const materialType = await prisma.materialType.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MaterialTypeUpdateManyArgs>(args: SelectSubset<T, MaterialTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaterialTypes and returns the data updated in the database.
     * @param {MaterialTypeUpdateManyAndReturnArgs} args - Arguments to update many MaterialTypes.
     * @example
     * // Update many MaterialTypes
     * const materialType = await prisma.materialType.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MaterialTypes and only return the `id`
     * const materialTypeWithIdOnly = await prisma.materialType.updateManyAndReturn({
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
    updateManyAndReturn<T extends MaterialTypeUpdateManyAndReturnArgs>(args: SelectSubset<T, MaterialTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MaterialType.
     * @param {MaterialTypeUpsertArgs} args - Arguments to update or create a MaterialType.
     * @example
     * // Update or create a MaterialType
     * const materialType = await prisma.materialType.upsert({
     *   create: {
     *     // ... data to create a MaterialType
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MaterialType we want to update
     *   }
     * })
     */
    upsert<T extends MaterialTypeUpsertArgs>(args: SelectSubset<T, MaterialTypeUpsertArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MaterialTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialTypeCountArgs} args - Arguments to filter MaterialTypes to count.
     * @example
     * // Count the number of MaterialTypes
     * const count = await prisma.materialType.count({
     *   where: {
     *     // ... the filter for the MaterialTypes we want to count
     *   }
     * })
    **/
    count<T extends MaterialTypeCountArgs>(
      args?: Subset<T, MaterialTypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MaterialTypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MaterialType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialTypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MaterialTypeAggregateArgs>(args: Subset<T, MaterialTypeAggregateArgs>): Prisma.PrismaPromise<GetMaterialTypeAggregateType<T>>

    /**
     * Group by MaterialType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaterialTypeGroupByArgs} args - Group by arguments.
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
      T extends MaterialTypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MaterialTypeGroupByArgs['orderBy'] }
        : { orderBy?: MaterialTypeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MaterialTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaterialTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MaterialType model
   */
  readonly fields: MaterialTypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MaterialType.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MaterialTypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends MaterialCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MaterialCategoryDefaultArgs<ExtArgs>>): Prisma__MaterialCategoryClient<$Result.GetResult<Prisma.$MaterialCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    samples<T extends MaterialType$samplesArgs<ExtArgs> = {}>(args?: Subset<T, MaterialType$samplesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    testTypes<T extends MaterialType$testTypesArgs<ExtArgs> = {}>(args?: Subset<T, MaterialType$testTypesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the MaterialType model
   */
  interface MaterialTypeFieldRefs {
    readonly id: FieldRef<"MaterialType", 'Int'>
    readonly categoryId: FieldRef<"MaterialType", 'Int'>
    readonly name: FieldRef<"MaterialType", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MaterialType findUnique
   */
  export type MaterialTypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * Filter, which MaterialType to fetch.
     */
    where: MaterialTypeWhereUniqueInput
  }

  /**
   * MaterialType findUniqueOrThrow
   */
  export type MaterialTypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * Filter, which MaterialType to fetch.
     */
    where: MaterialTypeWhereUniqueInput
  }

  /**
   * MaterialType findFirst
   */
  export type MaterialTypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * Filter, which MaterialType to fetch.
     */
    where?: MaterialTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialTypes to fetch.
     */
    orderBy?: MaterialTypeOrderByWithRelationInput | MaterialTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaterialTypes.
     */
    cursor?: MaterialTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialTypes.
     */
    distinct?: MaterialTypeScalarFieldEnum | MaterialTypeScalarFieldEnum[]
  }

  /**
   * MaterialType findFirstOrThrow
   */
  export type MaterialTypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * Filter, which MaterialType to fetch.
     */
    where?: MaterialTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialTypes to fetch.
     */
    orderBy?: MaterialTypeOrderByWithRelationInput | MaterialTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaterialTypes.
     */
    cursor?: MaterialTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialTypes.
     */
    distinct?: MaterialTypeScalarFieldEnum | MaterialTypeScalarFieldEnum[]
  }

  /**
   * MaterialType findMany
   */
  export type MaterialTypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * Filter, which MaterialTypes to fetch.
     */
    where?: MaterialTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaterialTypes to fetch.
     */
    orderBy?: MaterialTypeOrderByWithRelationInput | MaterialTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MaterialTypes.
     */
    cursor?: MaterialTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaterialTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaterialTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaterialTypes.
     */
    distinct?: MaterialTypeScalarFieldEnum | MaterialTypeScalarFieldEnum[]
  }

  /**
   * MaterialType create
   */
  export type MaterialTypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * The data needed to create a MaterialType.
     */
    data: XOR<MaterialTypeCreateInput, MaterialTypeUncheckedCreateInput>
  }

  /**
   * MaterialType createMany
   */
  export type MaterialTypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MaterialTypes.
     */
    data: MaterialTypeCreateManyInput | MaterialTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MaterialType createManyAndReturn
   */
  export type MaterialTypeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * The data used to create many MaterialTypes.
     */
    data: MaterialTypeCreateManyInput | MaterialTypeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaterialType update
   */
  export type MaterialTypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * The data needed to update a MaterialType.
     */
    data: XOR<MaterialTypeUpdateInput, MaterialTypeUncheckedUpdateInput>
    /**
     * Choose, which MaterialType to update.
     */
    where: MaterialTypeWhereUniqueInput
  }

  /**
   * MaterialType updateMany
   */
  export type MaterialTypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MaterialTypes.
     */
    data: XOR<MaterialTypeUpdateManyMutationInput, MaterialTypeUncheckedUpdateManyInput>
    /**
     * Filter which MaterialTypes to update
     */
    where?: MaterialTypeWhereInput
    /**
     * Limit how many MaterialTypes to update.
     */
    limit?: number
  }

  /**
   * MaterialType updateManyAndReturn
   */
  export type MaterialTypeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * The data used to update MaterialTypes.
     */
    data: XOR<MaterialTypeUpdateManyMutationInput, MaterialTypeUncheckedUpdateManyInput>
    /**
     * Filter which MaterialTypes to update
     */
    where?: MaterialTypeWhereInput
    /**
     * Limit how many MaterialTypes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaterialType upsert
   */
  export type MaterialTypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * The filter to search for the MaterialType to update in case it exists.
     */
    where: MaterialTypeWhereUniqueInput
    /**
     * In case the MaterialType found by the `where` argument doesn't exist, create a new MaterialType with this data.
     */
    create: XOR<MaterialTypeCreateInput, MaterialTypeUncheckedCreateInput>
    /**
     * In case the MaterialType was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MaterialTypeUpdateInput, MaterialTypeUncheckedUpdateInput>
  }

  /**
   * MaterialType delete
   */
  export type MaterialTypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
    /**
     * Filter which MaterialType to delete.
     */
    where: MaterialTypeWhereUniqueInput
  }

  /**
   * MaterialType deleteMany
   */
  export type MaterialTypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaterialTypes to delete
     */
    where?: MaterialTypeWhereInput
    /**
     * Limit how many MaterialTypes to delete.
     */
    limit?: number
  }

  /**
   * MaterialType.samples
   */
  export type MaterialType$samplesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    where?: SampleWhereInput
    orderBy?: SampleOrderByWithRelationInput | SampleOrderByWithRelationInput[]
    cursor?: SampleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SampleScalarFieldEnum | SampleScalarFieldEnum[]
  }

  /**
   * MaterialType.testTypes
   */
  export type MaterialType$testTypesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    where?: TestTypeWhereInput
    orderBy?: TestTypeOrderByWithRelationInput | TestTypeOrderByWithRelationInput[]
    cursor?: TestTypeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestTypeScalarFieldEnum | TestTypeScalarFieldEnum[]
  }

  /**
   * MaterialType without action
   */
  export type MaterialTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaterialType
     */
    select?: MaterialTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaterialType
     */
    omit?: MaterialTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaterialTypeInclude<ExtArgs> | null
  }


  /**
   * Model Gost
   */

  export type AggregateGost = {
    _count: GostCountAggregateOutputType | null
    _avg: GostAvgAggregateOutputType | null
    _sum: GostSumAggregateOutputType | null
    _min: GostMinAggregateOutputType | null
    _max: GostMaxAggregateOutputType | null
  }

  export type GostAvgAggregateOutputType = {
    id: number | null
  }

  export type GostSumAggregateOutputType = {
    id: number | null
  }

  export type GostMinAggregateOutputType = {
    id: number | null
    code: string | null
    title: string | null
  }

  export type GostMaxAggregateOutputType = {
    id: number | null
    code: string | null
    title: string | null
  }

  export type GostCountAggregateOutputType = {
    id: number
    code: number
    title: number
    _all: number
  }


  export type GostAvgAggregateInputType = {
    id?: true
  }

  export type GostSumAggregateInputType = {
    id?: true
  }

  export type GostMinAggregateInputType = {
    id?: true
    code?: true
    title?: true
  }

  export type GostMaxAggregateInputType = {
    id?: true
    code?: true
    title?: true
  }

  export type GostCountAggregateInputType = {
    id?: true
    code?: true
    title?: true
    _all?: true
  }

  export type GostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Gost to aggregate.
     */
    where?: GostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gosts to fetch.
     */
    orderBy?: GostOrderByWithRelationInput | GostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Gosts
    **/
    _count?: true | GostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GostMaxAggregateInputType
  }

  export type GetGostAggregateType<T extends GostAggregateArgs> = {
        [P in keyof T & keyof AggregateGost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGost[P]>
      : GetScalarType<T[P], AggregateGost[P]>
  }




  export type GostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GostWhereInput
    orderBy?: GostOrderByWithAggregationInput | GostOrderByWithAggregationInput[]
    by: GostScalarFieldEnum[] | GostScalarFieldEnum
    having?: GostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GostCountAggregateInputType | true
    _avg?: GostAvgAggregateInputType
    _sum?: GostSumAggregateInputType
    _min?: GostMinAggregateInputType
    _max?: GostMaxAggregateInputType
  }

  export type GostGroupByOutputType = {
    id: number
    code: string
    title: string
    _count: GostCountAggregateOutputType | null
    _avg: GostAvgAggregateOutputType | null
    _sum: GostSumAggregateOutputType | null
    _min: GostMinAggregateOutputType | null
    _max: GostMaxAggregateOutputType | null
  }

  type GetGostGroupByPayload<T extends GostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GostGroupByOutputType[P]>
            : GetScalarType<T[P], GostGroupByOutputType[P]>
        }
      >
    >


  export type GostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    title?: boolean
    testTypes?: boolean | Gost$testTypesArgs<ExtArgs>
    _count?: boolean | GostCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gost"]>

  export type GostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    title?: boolean
  }, ExtArgs["result"]["gost"]>

  export type GostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    title?: boolean
  }, ExtArgs["result"]["gost"]>

  export type GostSelectScalar = {
    id?: boolean
    code?: boolean
    title?: boolean
  }

  export type GostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "title", ExtArgs["result"]["gost"]>
  export type GostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    testTypes?: boolean | Gost$testTypesArgs<ExtArgs>
    _count?: boolean | GostCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GostIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Gost"
    objects: {
      testTypes: Prisma.$TestTypePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      title: string
    }, ExtArgs["result"]["gost"]>
    composites: {}
  }

  type GostGetPayload<S extends boolean | null | undefined | GostDefaultArgs> = $Result.GetResult<Prisma.$GostPayload, S>

  type GostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GostCountAggregateInputType | true
    }

  export interface GostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Gost'], meta: { name: 'Gost' } }
    /**
     * Find zero or one Gost that matches the filter.
     * @param {GostFindUniqueArgs} args - Arguments to find a Gost
     * @example
     * // Get one Gost
     * const gost = await prisma.gost.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GostFindUniqueArgs>(args: SelectSubset<T, GostFindUniqueArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Gost that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GostFindUniqueOrThrowArgs} args - Arguments to find a Gost
     * @example
     * // Get one Gost
     * const gost = await prisma.gost.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GostFindUniqueOrThrowArgs>(args: SelectSubset<T, GostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Gost that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GostFindFirstArgs} args - Arguments to find a Gost
     * @example
     * // Get one Gost
     * const gost = await prisma.gost.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GostFindFirstArgs>(args?: SelectSubset<T, GostFindFirstArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Gost that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GostFindFirstOrThrowArgs} args - Arguments to find a Gost
     * @example
     * // Get one Gost
     * const gost = await prisma.gost.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GostFindFirstOrThrowArgs>(args?: SelectSubset<T, GostFindFirstOrThrowArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Gosts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Gosts
     * const gosts = await prisma.gost.findMany()
     * 
     * // Get first 10 Gosts
     * const gosts = await prisma.gost.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gostWithIdOnly = await prisma.gost.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GostFindManyArgs>(args?: SelectSubset<T, GostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Gost.
     * @param {GostCreateArgs} args - Arguments to create a Gost.
     * @example
     * // Create one Gost
     * const Gost = await prisma.gost.create({
     *   data: {
     *     // ... data to create a Gost
     *   }
     * })
     * 
     */
    create<T extends GostCreateArgs>(args: SelectSubset<T, GostCreateArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Gosts.
     * @param {GostCreateManyArgs} args - Arguments to create many Gosts.
     * @example
     * // Create many Gosts
     * const gost = await prisma.gost.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GostCreateManyArgs>(args?: SelectSubset<T, GostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Gosts and returns the data saved in the database.
     * @param {GostCreateManyAndReturnArgs} args - Arguments to create many Gosts.
     * @example
     * // Create many Gosts
     * const gost = await prisma.gost.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Gosts and only return the `id`
     * const gostWithIdOnly = await prisma.gost.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GostCreateManyAndReturnArgs>(args?: SelectSubset<T, GostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Gost.
     * @param {GostDeleteArgs} args - Arguments to delete one Gost.
     * @example
     * // Delete one Gost
     * const Gost = await prisma.gost.delete({
     *   where: {
     *     // ... filter to delete one Gost
     *   }
     * })
     * 
     */
    delete<T extends GostDeleteArgs>(args: SelectSubset<T, GostDeleteArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Gost.
     * @param {GostUpdateArgs} args - Arguments to update one Gost.
     * @example
     * // Update one Gost
     * const gost = await prisma.gost.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GostUpdateArgs>(args: SelectSubset<T, GostUpdateArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Gosts.
     * @param {GostDeleteManyArgs} args - Arguments to filter Gosts to delete.
     * @example
     * // Delete a few Gosts
     * const { count } = await prisma.gost.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GostDeleteManyArgs>(args?: SelectSubset<T, GostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Gosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Gosts
     * const gost = await prisma.gost.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GostUpdateManyArgs>(args: SelectSubset<T, GostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Gosts and returns the data updated in the database.
     * @param {GostUpdateManyAndReturnArgs} args - Arguments to update many Gosts.
     * @example
     * // Update many Gosts
     * const gost = await prisma.gost.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Gosts and only return the `id`
     * const gostWithIdOnly = await prisma.gost.updateManyAndReturn({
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
    updateManyAndReturn<T extends GostUpdateManyAndReturnArgs>(args: SelectSubset<T, GostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Gost.
     * @param {GostUpsertArgs} args - Arguments to update or create a Gost.
     * @example
     * // Update or create a Gost
     * const gost = await prisma.gost.upsert({
     *   create: {
     *     // ... data to create a Gost
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Gost we want to update
     *   }
     * })
     */
    upsert<T extends GostUpsertArgs>(args: SelectSubset<T, GostUpsertArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Gosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GostCountArgs} args - Arguments to filter Gosts to count.
     * @example
     * // Count the number of Gosts
     * const count = await prisma.gost.count({
     *   where: {
     *     // ... the filter for the Gosts we want to count
     *   }
     * })
    **/
    count<T extends GostCountArgs>(
      args?: Subset<T, GostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Gost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends GostAggregateArgs>(args: Subset<T, GostAggregateArgs>): Prisma.PrismaPromise<GetGostAggregateType<T>>

    /**
     * Group by Gost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GostGroupByArgs} args - Group by arguments.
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
      T extends GostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GostGroupByArgs['orderBy'] }
        : { orderBy?: GostGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, GostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Gost model
   */
  readonly fields: GostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Gost.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    testTypes<T extends Gost$testTypesArgs<ExtArgs> = {}>(args?: Subset<T, Gost$testTypesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Gost model
   */
  interface GostFieldRefs {
    readonly id: FieldRef<"Gost", 'Int'>
    readonly code: FieldRef<"Gost", 'String'>
    readonly title: FieldRef<"Gost", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Gost findUnique
   */
  export type GostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * Filter, which Gost to fetch.
     */
    where: GostWhereUniqueInput
  }

  /**
   * Gost findUniqueOrThrow
   */
  export type GostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * Filter, which Gost to fetch.
     */
    where: GostWhereUniqueInput
  }

  /**
   * Gost findFirst
   */
  export type GostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * Filter, which Gost to fetch.
     */
    where?: GostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gosts to fetch.
     */
    orderBy?: GostOrderByWithRelationInput | GostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Gosts.
     */
    cursor?: GostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Gosts.
     */
    distinct?: GostScalarFieldEnum | GostScalarFieldEnum[]
  }

  /**
   * Gost findFirstOrThrow
   */
  export type GostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * Filter, which Gost to fetch.
     */
    where?: GostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gosts to fetch.
     */
    orderBy?: GostOrderByWithRelationInput | GostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Gosts.
     */
    cursor?: GostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Gosts.
     */
    distinct?: GostScalarFieldEnum | GostScalarFieldEnum[]
  }

  /**
   * Gost findMany
   */
  export type GostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * Filter, which Gosts to fetch.
     */
    where?: GostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Gosts to fetch.
     */
    orderBy?: GostOrderByWithRelationInput | GostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Gosts.
     */
    cursor?: GostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Gosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Gosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Gosts.
     */
    distinct?: GostScalarFieldEnum | GostScalarFieldEnum[]
  }

  /**
   * Gost create
   */
  export type GostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * The data needed to create a Gost.
     */
    data: XOR<GostCreateInput, GostUncheckedCreateInput>
  }

  /**
   * Gost createMany
   */
  export type GostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Gosts.
     */
    data: GostCreateManyInput | GostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Gost createManyAndReturn
   */
  export type GostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * The data used to create many Gosts.
     */
    data: GostCreateManyInput | GostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Gost update
   */
  export type GostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * The data needed to update a Gost.
     */
    data: XOR<GostUpdateInput, GostUncheckedUpdateInput>
    /**
     * Choose, which Gost to update.
     */
    where: GostWhereUniqueInput
  }

  /**
   * Gost updateMany
   */
  export type GostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Gosts.
     */
    data: XOR<GostUpdateManyMutationInput, GostUncheckedUpdateManyInput>
    /**
     * Filter which Gosts to update
     */
    where?: GostWhereInput
    /**
     * Limit how many Gosts to update.
     */
    limit?: number
  }

  /**
   * Gost updateManyAndReturn
   */
  export type GostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * The data used to update Gosts.
     */
    data: XOR<GostUpdateManyMutationInput, GostUncheckedUpdateManyInput>
    /**
     * Filter which Gosts to update
     */
    where?: GostWhereInput
    /**
     * Limit how many Gosts to update.
     */
    limit?: number
  }

  /**
   * Gost upsert
   */
  export type GostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * The filter to search for the Gost to update in case it exists.
     */
    where: GostWhereUniqueInput
    /**
     * In case the Gost found by the `where` argument doesn't exist, create a new Gost with this data.
     */
    create: XOR<GostCreateInput, GostUncheckedCreateInput>
    /**
     * In case the Gost was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GostUpdateInput, GostUncheckedUpdateInput>
  }

  /**
   * Gost delete
   */
  export type GostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
    /**
     * Filter which Gost to delete.
     */
    where: GostWhereUniqueInput
  }

  /**
   * Gost deleteMany
   */
  export type GostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Gosts to delete
     */
    where?: GostWhereInput
    /**
     * Limit how many Gosts to delete.
     */
    limit?: number
  }

  /**
   * Gost.testTypes
   */
  export type Gost$testTypesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    where?: TestTypeWhereInput
    orderBy?: TestTypeOrderByWithRelationInput | TestTypeOrderByWithRelationInput[]
    cursor?: TestTypeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestTypeScalarFieldEnum | TestTypeScalarFieldEnum[]
  }

  /**
   * Gost without action
   */
  export type GostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Gost
     */
    select?: GostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Gost
     */
    omit?: GostOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GostInclude<ExtArgs> | null
  }


  /**
   * Model MeasurementUnit
   */

  export type AggregateMeasurementUnit = {
    _count: MeasurementUnitCountAggregateOutputType | null
    _avg: MeasurementUnitAvgAggregateOutputType | null
    _sum: MeasurementUnitSumAggregateOutputType | null
    _min: MeasurementUnitMinAggregateOutputType | null
    _max: MeasurementUnitMaxAggregateOutputType | null
  }

  export type MeasurementUnitAvgAggregateOutputType = {
    id: number | null
  }

  export type MeasurementUnitSumAggregateOutputType = {
    id: number | null
  }

  export type MeasurementUnitMinAggregateOutputType = {
    id: number | null
    name: string | null
    symbol: string | null
  }

  export type MeasurementUnitMaxAggregateOutputType = {
    id: number | null
    name: string | null
    symbol: string | null
  }

  export type MeasurementUnitCountAggregateOutputType = {
    id: number
    name: number
    symbol: number
    _all: number
  }


  export type MeasurementUnitAvgAggregateInputType = {
    id?: true
  }

  export type MeasurementUnitSumAggregateInputType = {
    id?: true
  }

  export type MeasurementUnitMinAggregateInputType = {
    id?: true
    name?: true
    symbol?: true
  }

  export type MeasurementUnitMaxAggregateInputType = {
    id?: true
    name?: true
    symbol?: true
  }

  export type MeasurementUnitCountAggregateInputType = {
    id?: true
    name?: true
    symbol?: true
    _all?: true
  }

  export type MeasurementUnitAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MeasurementUnit to aggregate.
     */
    where?: MeasurementUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeasurementUnits to fetch.
     */
    orderBy?: MeasurementUnitOrderByWithRelationInput | MeasurementUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MeasurementUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeasurementUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeasurementUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MeasurementUnits
    **/
    _count?: true | MeasurementUnitCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MeasurementUnitAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MeasurementUnitSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MeasurementUnitMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MeasurementUnitMaxAggregateInputType
  }

  export type GetMeasurementUnitAggregateType<T extends MeasurementUnitAggregateArgs> = {
        [P in keyof T & keyof AggregateMeasurementUnit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMeasurementUnit[P]>
      : GetScalarType<T[P], AggregateMeasurementUnit[P]>
  }




  export type MeasurementUnitGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeasurementUnitWhereInput
    orderBy?: MeasurementUnitOrderByWithAggregationInput | MeasurementUnitOrderByWithAggregationInput[]
    by: MeasurementUnitScalarFieldEnum[] | MeasurementUnitScalarFieldEnum
    having?: MeasurementUnitScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MeasurementUnitCountAggregateInputType | true
    _avg?: MeasurementUnitAvgAggregateInputType
    _sum?: MeasurementUnitSumAggregateInputType
    _min?: MeasurementUnitMinAggregateInputType
    _max?: MeasurementUnitMaxAggregateInputType
  }

  export type MeasurementUnitGroupByOutputType = {
    id: number
    name: string
    symbol: string
    _count: MeasurementUnitCountAggregateOutputType | null
    _avg: MeasurementUnitAvgAggregateOutputType | null
    _sum: MeasurementUnitSumAggregateOutputType | null
    _min: MeasurementUnitMinAggregateOutputType | null
    _max: MeasurementUnitMaxAggregateOutputType | null
  }

  type GetMeasurementUnitGroupByPayload<T extends MeasurementUnitGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MeasurementUnitGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MeasurementUnitGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MeasurementUnitGroupByOutputType[P]>
            : GetScalarType<T[P], MeasurementUnitGroupByOutputType[P]>
        }
      >
    >


  export type MeasurementUnitSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    symbol?: boolean
    parameters?: boolean | MeasurementUnit$parametersArgs<ExtArgs>
    _count?: boolean | MeasurementUnitCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["measurementUnit"]>

  export type MeasurementUnitSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    symbol?: boolean
  }, ExtArgs["result"]["measurementUnit"]>

  export type MeasurementUnitSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    symbol?: boolean
  }, ExtArgs["result"]["measurementUnit"]>

  export type MeasurementUnitSelectScalar = {
    id?: boolean
    name?: boolean
    symbol?: boolean
  }

  export type MeasurementUnitOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "symbol", ExtArgs["result"]["measurementUnit"]>
  export type MeasurementUnitInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameters?: boolean | MeasurementUnit$parametersArgs<ExtArgs>
    _count?: boolean | MeasurementUnitCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MeasurementUnitIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MeasurementUnitIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MeasurementUnitPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MeasurementUnit"
    objects: {
      parameters: Prisma.$TestParameterPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      symbol: string
    }, ExtArgs["result"]["measurementUnit"]>
    composites: {}
  }

  type MeasurementUnitGetPayload<S extends boolean | null | undefined | MeasurementUnitDefaultArgs> = $Result.GetResult<Prisma.$MeasurementUnitPayload, S>

  type MeasurementUnitCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MeasurementUnitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MeasurementUnitCountAggregateInputType | true
    }

  export interface MeasurementUnitDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MeasurementUnit'], meta: { name: 'MeasurementUnit' } }
    /**
     * Find zero or one MeasurementUnit that matches the filter.
     * @param {MeasurementUnitFindUniqueArgs} args - Arguments to find a MeasurementUnit
     * @example
     * // Get one MeasurementUnit
     * const measurementUnit = await prisma.measurementUnit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MeasurementUnitFindUniqueArgs>(args: SelectSubset<T, MeasurementUnitFindUniqueArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MeasurementUnit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MeasurementUnitFindUniqueOrThrowArgs} args - Arguments to find a MeasurementUnit
     * @example
     * // Get one MeasurementUnit
     * const measurementUnit = await prisma.measurementUnit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MeasurementUnitFindUniqueOrThrowArgs>(args: SelectSubset<T, MeasurementUnitFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MeasurementUnit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUnitFindFirstArgs} args - Arguments to find a MeasurementUnit
     * @example
     * // Get one MeasurementUnit
     * const measurementUnit = await prisma.measurementUnit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MeasurementUnitFindFirstArgs>(args?: SelectSubset<T, MeasurementUnitFindFirstArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MeasurementUnit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUnitFindFirstOrThrowArgs} args - Arguments to find a MeasurementUnit
     * @example
     * // Get one MeasurementUnit
     * const measurementUnit = await prisma.measurementUnit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MeasurementUnitFindFirstOrThrowArgs>(args?: SelectSubset<T, MeasurementUnitFindFirstOrThrowArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MeasurementUnits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUnitFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MeasurementUnits
     * const measurementUnits = await prisma.measurementUnit.findMany()
     * 
     * // Get first 10 MeasurementUnits
     * const measurementUnits = await prisma.measurementUnit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const measurementUnitWithIdOnly = await prisma.measurementUnit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MeasurementUnitFindManyArgs>(args?: SelectSubset<T, MeasurementUnitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MeasurementUnit.
     * @param {MeasurementUnitCreateArgs} args - Arguments to create a MeasurementUnit.
     * @example
     * // Create one MeasurementUnit
     * const MeasurementUnit = await prisma.measurementUnit.create({
     *   data: {
     *     // ... data to create a MeasurementUnit
     *   }
     * })
     * 
     */
    create<T extends MeasurementUnitCreateArgs>(args: SelectSubset<T, MeasurementUnitCreateArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MeasurementUnits.
     * @param {MeasurementUnitCreateManyArgs} args - Arguments to create many MeasurementUnits.
     * @example
     * // Create many MeasurementUnits
     * const measurementUnit = await prisma.measurementUnit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MeasurementUnitCreateManyArgs>(args?: SelectSubset<T, MeasurementUnitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MeasurementUnits and returns the data saved in the database.
     * @param {MeasurementUnitCreateManyAndReturnArgs} args - Arguments to create many MeasurementUnits.
     * @example
     * // Create many MeasurementUnits
     * const measurementUnit = await prisma.measurementUnit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MeasurementUnits and only return the `id`
     * const measurementUnitWithIdOnly = await prisma.measurementUnit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MeasurementUnitCreateManyAndReturnArgs>(args?: SelectSubset<T, MeasurementUnitCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MeasurementUnit.
     * @param {MeasurementUnitDeleteArgs} args - Arguments to delete one MeasurementUnit.
     * @example
     * // Delete one MeasurementUnit
     * const MeasurementUnit = await prisma.measurementUnit.delete({
     *   where: {
     *     // ... filter to delete one MeasurementUnit
     *   }
     * })
     * 
     */
    delete<T extends MeasurementUnitDeleteArgs>(args: SelectSubset<T, MeasurementUnitDeleteArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MeasurementUnit.
     * @param {MeasurementUnitUpdateArgs} args - Arguments to update one MeasurementUnit.
     * @example
     * // Update one MeasurementUnit
     * const measurementUnit = await prisma.measurementUnit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MeasurementUnitUpdateArgs>(args: SelectSubset<T, MeasurementUnitUpdateArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MeasurementUnits.
     * @param {MeasurementUnitDeleteManyArgs} args - Arguments to filter MeasurementUnits to delete.
     * @example
     * // Delete a few MeasurementUnits
     * const { count } = await prisma.measurementUnit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MeasurementUnitDeleteManyArgs>(args?: SelectSubset<T, MeasurementUnitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MeasurementUnits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUnitUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MeasurementUnits
     * const measurementUnit = await prisma.measurementUnit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MeasurementUnitUpdateManyArgs>(args: SelectSubset<T, MeasurementUnitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MeasurementUnits and returns the data updated in the database.
     * @param {MeasurementUnitUpdateManyAndReturnArgs} args - Arguments to update many MeasurementUnits.
     * @example
     * // Update many MeasurementUnits
     * const measurementUnit = await prisma.measurementUnit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MeasurementUnits and only return the `id`
     * const measurementUnitWithIdOnly = await prisma.measurementUnit.updateManyAndReturn({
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
    updateManyAndReturn<T extends MeasurementUnitUpdateManyAndReturnArgs>(args: SelectSubset<T, MeasurementUnitUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MeasurementUnit.
     * @param {MeasurementUnitUpsertArgs} args - Arguments to update or create a MeasurementUnit.
     * @example
     * // Update or create a MeasurementUnit
     * const measurementUnit = await prisma.measurementUnit.upsert({
     *   create: {
     *     // ... data to create a MeasurementUnit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MeasurementUnit we want to update
     *   }
     * })
     */
    upsert<T extends MeasurementUnitUpsertArgs>(args: SelectSubset<T, MeasurementUnitUpsertArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MeasurementUnits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUnitCountArgs} args - Arguments to filter MeasurementUnits to count.
     * @example
     * // Count the number of MeasurementUnits
     * const count = await prisma.measurementUnit.count({
     *   where: {
     *     // ... the filter for the MeasurementUnits we want to count
     *   }
     * })
    **/
    count<T extends MeasurementUnitCountArgs>(
      args?: Subset<T, MeasurementUnitCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MeasurementUnitCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MeasurementUnit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUnitAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MeasurementUnitAggregateArgs>(args: Subset<T, MeasurementUnitAggregateArgs>): Prisma.PrismaPromise<GetMeasurementUnitAggregateType<T>>

    /**
     * Group by MeasurementUnit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUnitGroupByArgs} args - Group by arguments.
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
      T extends MeasurementUnitGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MeasurementUnitGroupByArgs['orderBy'] }
        : { orderBy?: MeasurementUnitGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MeasurementUnitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeasurementUnitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MeasurementUnit model
   */
  readonly fields: MeasurementUnitFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MeasurementUnit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MeasurementUnitClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    parameters<T extends MeasurementUnit$parametersArgs<ExtArgs> = {}>(args?: Subset<T, MeasurementUnit$parametersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the MeasurementUnit model
   */
  interface MeasurementUnitFieldRefs {
    readonly id: FieldRef<"MeasurementUnit", 'Int'>
    readonly name: FieldRef<"MeasurementUnit", 'String'>
    readonly symbol: FieldRef<"MeasurementUnit", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MeasurementUnit findUnique
   */
  export type MeasurementUnitFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * Filter, which MeasurementUnit to fetch.
     */
    where: MeasurementUnitWhereUniqueInput
  }

  /**
   * MeasurementUnit findUniqueOrThrow
   */
  export type MeasurementUnitFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * Filter, which MeasurementUnit to fetch.
     */
    where: MeasurementUnitWhereUniqueInput
  }

  /**
   * MeasurementUnit findFirst
   */
  export type MeasurementUnitFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * Filter, which MeasurementUnit to fetch.
     */
    where?: MeasurementUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeasurementUnits to fetch.
     */
    orderBy?: MeasurementUnitOrderByWithRelationInput | MeasurementUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MeasurementUnits.
     */
    cursor?: MeasurementUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeasurementUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeasurementUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeasurementUnits.
     */
    distinct?: MeasurementUnitScalarFieldEnum | MeasurementUnitScalarFieldEnum[]
  }

  /**
   * MeasurementUnit findFirstOrThrow
   */
  export type MeasurementUnitFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * Filter, which MeasurementUnit to fetch.
     */
    where?: MeasurementUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeasurementUnits to fetch.
     */
    orderBy?: MeasurementUnitOrderByWithRelationInput | MeasurementUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MeasurementUnits.
     */
    cursor?: MeasurementUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeasurementUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeasurementUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeasurementUnits.
     */
    distinct?: MeasurementUnitScalarFieldEnum | MeasurementUnitScalarFieldEnum[]
  }

  /**
   * MeasurementUnit findMany
   */
  export type MeasurementUnitFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * Filter, which MeasurementUnits to fetch.
     */
    where?: MeasurementUnitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MeasurementUnits to fetch.
     */
    orderBy?: MeasurementUnitOrderByWithRelationInput | MeasurementUnitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MeasurementUnits.
     */
    cursor?: MeasurementUnitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MeasurementUnits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MeasurementUnits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MeasurementUnits.
     */
    distinct?: MeasurementUnitScalarFieldEnum | MeasurementUnitScalarFieldEnum[]
  }

  /**
   * MeasurementUnit create
   */
  export type MeasurementUnitCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * The data needed to create a MeasurementUnit.
     */
    data: XOR<MeasurementUnitCreateInput, MeasurementUnitUncheckedCreateInput>
  }

  /**
   * MeasurementUnit createMany
   */
  export type MeasurementUnitCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MeasurementUnits.
     */
    data: MeasurementUnitCreateManyInput | MeasurementUnitCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MeasurementUnit createManyAndReturn
   */
  export type MeasurementUnitCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * The data used to create many MeasurementUnits.
     */
    data: MeasurementUnitCreateManyInput | MeasurementUnitCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MeasurementUnit update
   */
  export type MeasurementUnitUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * The data needed to update a MeasurementUnit.
     */
    data: XOR<MeasurementUnitUpdateInput, MeasurementUnitUncheckedUpdateInput>
    /**
     * Choose, which MeasurementUnit to update.
     */
    where: MeasurementUnitWhereUniqueInput
  }

  /**
   * MeasurementUnit updateMany
   */
  export type MeasurementUnitUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MeasurementUnits.
     */
    data: XOR<MeasurementUnitUpdateManyMutationInput, MeasurementUnitUncheckedUpdateManyInput>
    /**
     * Filter which MeasurementUnits to update
     */
    where?: MeasurementUnitWhereInput
    /**
     * Limit how many MeasurementUnits to update.
     */
    limit?: number
  }

  /**
   * MeasurementUnit updateManyAndReturn
   */
  export type MeasurementUnitUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * The data used to update MeasurementUnits.
     */
    data: XOR<MeasurementUnitUpdateManyMutationInput, MeasurementUnitUncheckedUpdateManyInput>
    /**
     * Filter which MeasurementUnits to update
     */
    where?: MeasurementUnitWhereInput
    /**
     * Limit how many MeasurementUnits to update.
     */
    limit?: number
  }

  /**
   * MeasurementUnit upsert
   */
  export type MeasurementUnitUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * The filter to search for the MeasurementUnit to update in case it exists.
     */
    where: MeasurementUnitWhereUniqueInput
    /**
     * In case the MeasurementUnit found by the `where` argument doesn't exist, create a new MeasurementUnit with this data.
     */
    create: XOR<MeasurementUnitCreateInput, MeasurementUnitUncheckedCreateInput>
    /**
     * In case the MeasurementUnit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MeasurementUnitUpdateInput, MeasurementUnitUncheckedUpdateInput>
  }

  /**
   * MeasurementUnit delete
   */
  export type MeasurementUnitDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
    /**
     * Filter which MeasurementUnit to delete.
     */
    where: MeasurementUnitWhereUniqueInput
  }

  /**
   * MeasurementUnit deleteMany
   */
  export type MeasurementUnitDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MeasurementUnits to delete
     */
    where?: MeasurementUnitWhereInput
    /**
     * Limit how many MeasurementUnits to delete.
     */
    limit?: number
  }

  /**
   * MeasurementUnit.parameters
   */
  export type MeasurementUnit$parametersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    where?: TestParameterWhereInput
    orderBy?: TestParameterOrderByWithRelationInput | TestParameterOrderByWithRelationInput[]
    cursor?: TestParameterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestParameterScalarFieldEnum | TestParameterScalarFieldEnum[]
  }

  /**
   * MeasurementUnit without action
   */
  export type MeasurementUnitDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeasurementUnit
     */
    select?: MeasurementUnitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MeasurementUnit
     */
    omit?: MeasurementUnitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementUnitInclude<ExtArgs> | null
  }


  /**
   * Model TestType
   */

  export type AggregateTestType = {
    _count: TestTypeCountAggregateOutputType | null
    _avg: TestTypeAvgAggregateOutputType | null
    _sum: TestTypeSumAggregateOutputType | null
    _min: TestTypeMinAggregateOutputType | null
    _max: TestTypeMaxAggregateOutputType | null
  }

  export type TestTypeAvgAggregateOutputType = {
    id: number | null
    materialTypeId: number | null
    gostId: number | null
  }

  export type TestTypeSumAggregateOutputType = {
    id: number | null
    materialTypeId: number | null
    gostId: number | null
  }

  export type TestTypeMinAggregateOutputType = {
    id: number | null
    materialTypeId: number | null
    gostId: number | null
    name: string | null
  }

  export type TestTypeMaxAggregateOutputType = {
    id: number | null
    materialTypeId: number | null
    gostId: number | null
    name: string | null
  }

  export type TestTypeCountAggregateOutputType = {
    id: number
    materialTypeId: number
    gostId: number
    name: number
    _all: number
  }


  export type TestTypeAvgAggregateInputType = {
    id?: true
    materialTypeId?: true
    gostId?: true
  }

  export type TestTypeSumAggregateInputType = {
    id?: true
    materialTypeId?: true
    gostId?: true
  }

  export type TestTypeMinAggregateInputType = {
    id?: true
    materialTypeId?: true
    gostId?: true
    name?: true
  }

  export type TestTypeMaxAggregateInputType = {
    id?: true
    materialTypeId?: true
    gostId?: true
    name?: true
  }

  export type TestTypeCountAggregateInputType = {
    id?: true
    materialTypeId?: true
    gostId?: true
    name?: true
    _all?: true
  }

  export type TestTypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TestType to aggregate.
     */
    where?: TestTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestTypes to fetch.
     */
    orderBy?: TestTypeOrderByWithRelationInput | TestTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TestTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TestTypes
    **/
    _count?: true | TestTypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TestTypeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TestTypeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TestTypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TestTypeMaxAggregateInputType
  }

  export type GetTestTypeAggregateType<T extends TestTypeAggregateArgs> = {
        [P in keyof T & keyof AggregateTestType]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTestType[P]>
      : GetScalarType<T[P], AggregateTestType[P]>
  }




  export type TestTypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestTypeWhereInput
    orderBy?: TestTypeOrderByWithAggregationInput | TestTypeOrderByWithAggregationInput[]
    by: TestTypeScalarFieldEnum[] | TestTypeScalarFieldEnum
    having?: TestTypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TestTypeCountAggregateInputType | true
    _avg?: TestTypeAvgAggregateInputType
    _sum?: TestTypeSumAggregateInputType
    _min?: TestTypeMinAggregateInputType
    _max?: TestTypeMaxAggregateInputType
  }

  export type TestTypeGroupByOutputType = {
    id: number
    materialTypeId: number
    gostId: number
    name: string
    _count: TestTypeCountAggregateOutputType | null
    _avg: TestTypeAvgAggregateOutputType | null
    _sum: TestTypeSumAggregateOutputType | null
    _min: TestTypeMinAggregateOutputType | null
    _max: TestTypeMaxAggregateOutputType | null
  }

  type GetTestTypeGroupByPayload<T extends TestTypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TestTypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TestTypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TestTypeGroupByOutputType[P]>
            : GetScalarType<T[P], TestTypeGroupByOutputType[P]>
        }
      >
    >


  export type TestTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materialTypeId?: boolean
    gostId?: boolean
    name?: boolean
    tests?: boolean | TestType$testsArgs<ExtArgs>
    parameters?: boolean | TestType$parametersArgs<ExtArgs>
    gost?: boolean | GostDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
    _count?: boolean | TestTypeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testType"]>

  export type TestTypeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materialTypeId?: boolean
    gostId?: boolean
    name?: boolean
    gost?: boolean | GostDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testType"]>

  export type TestTypeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materialTypeId?: boolean
    gostId?: boolean
    name?: boolean
    gost?: boolean | GostDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testType"]>

  export type TestTypeSelectScalar = {
    id?: boolean
    materialTypeId?: boolean
    gostId?: boolean
    name?: boolean
  }

  export type TestTypeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "materialTypeId" | "gostId" | "name", ExtArgs["result"]["testType"]>
  export type TestTypeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tests?: boolean | TestType$testsArgs<ExtArgs>
    parameters?: boolean | TestType$parametersArgs<ExtArgs>
    gost?: boolean | GostDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
    _count?: boolean | TestTypeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TestTypeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gost?: boolean | GostDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }
  export type TestTypeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    gost?: boolean | GostDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }

  export type $TestTypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TestType"
    objects: {
      tests: Prisma.$TestPayload<ExtArgs>[]
      parameters: Prisma.$TestParameterPayload<ExtArgs>[]
      gost: Prisma.$GostPayload<ExtArgs>
      materialType: Prisma.$MaterialTypePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      materialTypeId: number
      gostId: number
      name: string
    }, ExtArgs["result"]["testType"]>
    composites: {}
  }

  type TestTypeGetPayload<S extends boolean | null | undefined | TestTypeDefaultArgs> = $Result.GetResult<Prisma.$TestTypePayload, S>

  type TestTypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TestTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TestTypeCountAggregateInputType | true
    }

  export interface TestTypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TestType'], meta: { name: 'TestType' } }
    /**
     * Find zero or one TestType that matches the filter.
     * @param {TestTypeFindUniqueArgs} args - Arguments to find a TestType
     * @example
     * // Get one TestType
     * const testType = await prisma.testType.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TestTypeFindUniqueArgs>(args: SelectSubset<T, TestTypeFindUniqueArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TestType that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TestTypeFindUniqueOrThrowArgs} args - Arguments to find a TestType
     * @example
     * // Get one TestType
     * const testType = await prisma.testType.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TestTypeFindUniqueOrThrowArgs>(args: SelectSubset<T, TestTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TestType that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestTypeFindFirstArgs} args - Arguments to find a TestType
     * @example
     * // Get one TestType
     * const testType = await prisma.testType.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TestTypeFindFirstArgs>(args?: SelectSubset<T, TestTypeFindFirstArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TestType that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestTypeFindFirstOrThrowArgs} args - Arguments to find a TestType
     * @example
     * // Get one TestType
     * const testType = await prisma.testType.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TestTypeFindFirstOrThrowArgs>(args?: SelectSubset<T, TestTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TestTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestTypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TestTypes
     * const testTypes = await prisma.testType.findMany()
     * 
     * // Get first 10 TestTypes
     * const testTypes = await prisma.testType.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const testTypeWithIdOnly = await prisma.testType.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TestTypeFindManyArgs>(args?: SelectSubset<T, TestTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TestType.
     * @param {TestTypeCreateArgs} args - Arguments to create a TestType.
     * @example
     * // Create one TestType
     * const TestType = await prisma.testType.create({
     *   data: {
     *     // ... data to create a TestType
     *   }
     * })
     * 
     */
    create<T extends TestTypeCreateArgs>(args: SelectSubset<T, TestTypeCreateArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TestTypes.
     * @param {TestTypeCreateManyArgs} args - Arguments to create many TestTypes.
     * @example
     * // Create many TestTypes
     * const testType = await prisma.testType.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TestTypeCreateManyArgs>(args?: SelectSubset<T, TestTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TestTypes and returns the data saved in the database.
     * @param {TestTypeCreateManyAndReturnArgs} args - Arguments to create many TestTypes.
     * @example
     * // Create many TestTypes
     * const testType = await prisma.testType.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TestTypes and only return the `id`
     * const testTypeWithIdOnly = await prisma.testType.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TestTypeCreateManyAndReturnArgs>(args?: SelectSubset<T, TestTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TestType.
     * @param {TestTypeDeleteArgs} args - Arguments to delete one TestType.
     * @example
     * // Delete one TestType
     * const TestType = await prisma.testType.delete({
     *   where: {
     *     // ... filter to delete one TestType
     *   }
     * })
     * 
     */
    delete<T extends TestTypeDeleteArgs>(args: SelectSubset<T, TestTypeDeleteArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TestType.
     * @param {TestTypeUpdateArgs} args - Arguments to update one TestType.
     * @example
     * // Update one TestType
     * const testType = await prisma.testType.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TestTypeUpdateArgs>(args: SelectSubset<T, TestTypeUpdateArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TestTypes.
     * @param {TestTypeDeleteManyArgs} args - Arguments to filter TestTypes to delete.
     * @example
     * // Delete a few TestTypes
     * const { count } = await prisma.testType.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TestTypeDeleteManyArgs>(args?: SelectSubset<T, TestTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TestTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestTypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TestTypes
     * const testType = await prisma.testType.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TestTypeUpdateManyArgs>(args: SelectSubset<T, TestTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TestTypes and returns the data updated in the database.
     * @param {TestTypeUpdateManyAndReturnArgs} args - Arguments to update many TestTypes.
     * @example
     * // Update many TestTypes
     * const testType = await prisma.testType.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TestTypes and only return the `id`
     * const testTypeWithIdOnly = await prisma.testType.updateManyAndReturn({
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
    updateManyAndReturn<T extends TestTypeUpdateManyAndReturnArgs>(args: SelectSubset<T, TestTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TestType.
     * @param {TestTypeUpsertArgs} args - Arguments to update or create a TestType.
     * @example
     * // Update or create a TestType
     * const testType = await prisma.testType.upsert({
     *   create: {
     *     // ... data to create a TestType
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TestType we want to update
     *   }
     * })
     */
    upsert<T extends TestTypeUpsertArgs>(args: SelectSubset<T, TestTypeUpsertArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TestTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestTypeCountArgs} args - Arguments to filter TestTypes to count.
     * @example
     * // Count the number of TestTypes
     * const count = await prisma.testType.count({
     *   where: {
     *     // ... the filter for the TestTypes we want to count
     *   }
     * })
    **/
    count<T extends TestTypeCountArgs>(
      args?: Subset<T, TestTypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TestTypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TestType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestTypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TestTypeAggregateArgs>(args: Subset<T, TestTypeAggregateArgs>): Prisma.PrismaPromise<GetTestTypeAggregateType<T>>

    /**
     * Group by TestType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestTypeGroupByArgs} args - Group by arguments.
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
      T extends TestTypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TestTypeGroupByArgs['orderBy'] }
        : { orderBy?: TestTypeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TestTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTestTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TestType model
   */
  readonly fields: TestTypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TestType.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TestTypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tests<T extends TestType$testsArgs<ExtArgs> = {}>(args?: Subset<T, TestType$testsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    parameters<T extends TestType$parametersArgs<ExtArgs> = {}>(args?: Subset<T, TestType$parametersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    gost<T extends GostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GostDefaultArgs<ExtArgs>>): Prisma__GostClient<$Result.GetResult<Prisma.$GostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    materialType<T extends MaterialTypeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MaterialTypeDefaultArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the TestType model
   */
  interface TestTypeFieldRefs {
    readonly id: FieldRef<"TestType", 'Int'>
    readonly materialTypeId: FieldRef<"TestType", 'Int'>
    readonly gostId: FieldRef<"TestType", 'Int'>
    readonly name: FieldRef<"TestType", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TestType findUnique
   */
  export type TestTypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * Filter, which TestType to fetch.
     */
    where: TestTypeWhereUniqueInput
  }

  /**
   * TestType findUniqueOrThrow
   */
  export type TestTypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * Filter, which TestType to fetch.
     */
    where: TestTypeWhereUniqueInput
  }

  /**
   * TestType findFirst
   */
  export type TestTypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * Filter, which TestType to fetch.
     */
    where?: TestTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestTypes to fetch.
     */
    orderBy?: TestTypeOrderByWithRelationInput | TestTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TestTypes.
     */
    cursor?: TestTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestTypes.
     */
    distinct?: TestTypeScalarFieldEnum | TestTypeScalarFieldEnum[]
  }

  /**
   * TestType findFirstOrThrow
   */
  export type TestTypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * Filter, which TestType to fetch.
     */
    where?: TestTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestTypes to fetch.
     */
    orderBy?: TestTypeOrderByWithRelationInput | TestTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TestTypes.
     */
    cursor?: TestTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestTypes.
     */
    distinct?: TestTypeScalarFieldEnum | TestTypeScalarFieldEnum[]
  }

  /**
   * TestType findMany
   */
  export type TestTypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * Filter, which TestTypes to fetch.
     */
    where?: TestTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestTypes to fetch.
     */
    orderBy?: TestTypeOrderByWithRelationInput | TestTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TestTypes.
     */
    cursor?: TestTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestTypes.
     */
    distinct?: TestTypeScalarFieldEnum | TestTypeScalarFieldEnum[]
  }

  /**
   * TestType create
   */
  export type TestTypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * The data needed to create a TestType.
     */
    data: XOR<TestTypeCreateInput, TestTypeUncheckedCreateInput>
  }

  /**
   * TestType createMany
   */
  export type TestTypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TestTypes.
     */
    data: TestTypeCreateManyInput | TestTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TestType createManyAndReturn
   */
  export type TestTypeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * The data used to create many TestTypes.
     */
    data: TestTypeCreateManyInput | TestTypeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TestType update
   */
  export type TestTypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * The data needed to update a TestType.
     */
    data: XOR<TestTypeUpdateInput, TestTypeUncheckedUpdateInput>
    /**
     * Choose, which TestType to update.
     */
    where: TestTypeWhereUniqueInput
  }

  /**
   * TestType updateMany
   */
  export type TestTypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TestTypes.
     */
    data: XOR<TestTypeUpdateManyMutationInput, TestTypeUncheckedUpdateManyInput>
    /**
     * Filter which TestTypes to update
     */
    where?: TestTypeWhereInput
    /**
     * Limit how many TestTypes to update.
     */
    limit?: number
  }

  /**
   * TestType updateManyAndReturn
   */
  export type TestTypeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * The data used to update TestTypes.
     */
    data: XOR<TestTypeUpdateManyMutationInput, TestTypeUncheckedUpdateManyInput>
    /**
     * Filter which TestTypes to update
     */
    where?: TestTypeWhereInput
    /**
     * Limit how many TestTypes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TestType upsert
   */
  export type TestTypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * The filter to search for the TestType to update in case it exists.
     */
    where: TestTypeWhereUniqueInput
    /**
     * In case the TestType found by the `where` argument doesn't exist, create a new TestType with this data.
     */
    create: XOR<TestTypeCreateInput, TestTypeUncheckedCreateInput>
    /**
     * In case the TestType was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TestTypeUpdateInput, TestTypeUncheckedUpdateInput>
  }

  /**
   * TestType delete
   */
  export type TestTypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
    /**
     * Filter which TestType to delete.
     */
    where: TestTypeWhereUniqueInput
  }

  /**
   * TestType deleteMany
   */
  export type TestTypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TestTypes to delete
     */
    where?: TestTypeWhereInput
    /**
     * Limit how many TestTypes to delete.
     */
    limit?: number
  }

  /**
   * TestType.tests
   */
  export type TestType$testsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    where?: TestWhereInput
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    cursor?: TestWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * TestType.parameters
   */
  export type TestType$parametersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    where?: TestParameterWhereInput
    orderBy?: TestParameterOrderByWithRelationInput | TestParameterOrderByWithRelationInput[]
    cursor?: TestParameterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestParameterScalarFieldEnum | TestParameterScalarFieldEnum[]
  }

  /**
   * TestType without action
   */
  export type TestTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestType
     */
    select?: TestTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestType
     */
    omit?: TestTypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestTypeInclude<ExtArgs> | null
  }


  /**
   * Model TestParameter
   */

  export type AggregateTestParameter = {
    _count: TestParameterCountAggregateOutputType | null
    _avg: TestParameterAvgAggregateOutputType | null
    _sum: TestParameterSumAggregateOutputType | null
    _min: TestParameterMinAggregateOutputType | null
    _max: TestParameterMaxAggregateOutputType | null
  }

  export type TestParameterAvgAggregateOutputType = {
    id: number | null
    testTypeId: number | null
    unitId: number | null
  }

  export type TestParameterSumAggregateOutputType = {
    id: number | null
    testTypeId: number | null
    unitId: number | null
  }

  export type TestParameterMinAggregateOutputType = {
    id: number | null
    testTypeId: number | null
    unitId: number | null
    name: string | null
  }

  export type TestParameterMaxAggregateOutputType = {
    id: number | null
    testTypeId: number | null
    unitId: number | null
    name: string | null
  }

  export type TestParameterCountAggregateOutputType = {
    id: number
    testTypeId: number
    unitId: number
    name: number
    _all: number
  }


  export type TestParameterAvgAggregateInputType = {
    id?: true
    testTypeId?: true
    unitId?: true
  }

  export type TestParameterSumAggregateInputType = {
    id?: true
    testTypeId?: true
    unitId?: true
  }

  export type TestParameterMinAggregateInputType = {
    id?: true
    testTypeId?: true
    unitId?: true
    name?: true
  }

  export type TestParameterMaxAggregateInputType = {
    id?: true
    testTypeId?: true
    unitId?: true
    name?: true
  }

  export type TestParameterCountAggregateInputType = {
    id?: true
    testTypeId?: true
    unitId?: true
    name?: true
    _all?: true
  }

  export type TestParameterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TestParameter to aggregate.
     */
    where?: TestParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestParameters to fetch.
     */
    orderBy?: TestParameterOrderByWithRelationInput | TestParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TestParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestParameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestParameters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TestParameters
    **/
    _count?: true | TestParameterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TestParameterAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TestParameterSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TestParameterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TestParameterMaxAggregateInputType
  }

  export type GetTestParameterAggregateType<T extends TestParameterAggregateArgs> = {
        [P in keyof T & keyof AggregateTestParameter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTestParameter[P]>
      : GetScalarType<T[P], AggregateTestParameter[P]>
  }




  export type TestParameterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestParameterWhereInput
    orderBy?: TestParameterOrderByWithAggregationInput | TestParameterOrderByWithAggregationInput[]
    by: TestParameterScalarFieldEnum[] | TestParameterScalarFieldEnum
    having?: TestParameterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TestParameterCountAggregateInputType | true
    _avg?: TestParameterAvgAggregateInputType
    _sum?: TestParameterSumAggregateInputType
    _min?: TestParameterMinAggregateInputType
    _max?: TestParameterMaxAggregateInputType
  }

  export type TestParameterGroupByOutputType = {
    id: number
    testTypeId: number
    unitId: number
    name: string
    _count: TestParameterCountAggregateOutputType | null
    _avg: TestParameterAvgAggregateOutputType | null
    _sum: TestParameterSumAggregateOutputType | null
    _min: TestParameterMinAggregateOutputType | null
    _max: TestParameterMaxAggregateOutputType | null
  }

  type GetTestParameterGroupByPayload<T extends TestParameterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TestParameterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TestParameterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TestParameterGroupByOutputType[P]>
            : GetScalarType<T[P], TestParameterGroupByOutputType[P]>
        }
      >
    >


  export type TestParameterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testTypeId?: boolean
    unitId?: boolean
    name?: boolean
    normative?: boolean | TestParameter$normativeArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    unit?: boolean | MeasurementUnitDefaultArgs<ExtArgs>
    results?: boolean | TestParameter$resultsArgs<ExtArgs>
    _count?: boolean | TestParameterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testParameter"]>

  export type TestParameterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testTypeId?: boolean
    unitId?: boolean
    name?: boolean
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    unit?: boolean | MeasurementUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testParameter"]>

  export type TestParameterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testTypeId?: boolean
    unitId?: boolean
    name?: boolean
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    unit?: boolean | MeasurementUnitDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testParameter"]>

  export type TestParameterSelectScalar = {
    id?: boolean
    testTypeId?: boolean
    unitId?: boolean
    name?: boolean
  }

  export type TestParameterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "testTypeId" | "unitId" | "name", ExtArgs["result"]["testParameter"]>
  export type TestParameterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    normative?: boolean | TestParameter$normativeArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    unit?: boolean | MeasurementUnitDefaultArgs<ExtArgs>
    results?: boolean | TestParameter$resultsArgs<ExtArgs>
    _count?: boolean | TestParameterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TestParameterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    unit?: boolean | MeasurementUnitDefaultArgs<ExtArgs>
  }
  export type TestParameterIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    unit?: boolean | MeasurementUnitDefaultArgs<ExtArgs>
  }

  export type $TestParameterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TestParameter"
    objects: {
      normative: Prisma.$NormativePayload<ExtArgs> | null
      testType: Prisma.$TestTypePayload<ExtArgs>
      unit: Prisma.$MeasurementUnitPayload<ExtArgs>
      results: Prisma.$TestResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      testTypeId: number
      unitId: number
      name: string
    }, ExtArgs["result"]["testParameter"]>
    composites: {}
  }

  type TestParameterGetPayload<S extends boolean | null | undefined | TestParameterDefaultArgs> = $Result.GetResult<Prisma.$TestParameterPayload, S>

  type TestParameterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TestParameterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TestParameterCountAggregateInputType | true
    }

  export interface TestParameterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TestParameter'], meta: { name: 'TestParameter' } }
    /**
     * Find zero or one TestParameter that matches the filter.
     * @param {TestParameterFindUniqueArgs} args - Arguments to find a TestParameter
     * @example
     * // Get one TestParameter
     * const testParameter = await prisma.testParameter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TestParameterFindUniqueArgs>(args: SelectSubset<T, TestParameterFindUniqueArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TestParameter that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TestParameterFindUniqueOrThrowArgs} args - Arguments to find a TestParameter
     * @example
     * // Get one TestParameter
     * const testParameter = await prisma.testParameter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TestParameterFindUniqueOrThrowArgs>(args: SelectSubset<T, TestParameterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TestParameter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestParameterFindFirstArgs} args - Arguments to find a TestParameter
     * @example
     * // Get one TestParameter
     * const testParameter = await prisma.testParameter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TestParameterFindFirstArgs>(args?: SelectSubset<T, TestParameterFindFirstArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TestParameter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestParameterFindFirstOrThrowArgs} args - Arguments to find a TestParameter
     * @example
     * // Get one TestParameter
     * const testParameter = await prisma.testParameter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TestParameterFindFirstOrThrowArgs>(args?: SelectSubset<T, TestParameterFindFirstOrThrowArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TestParameters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestParameterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TestParameters
     * const testParameters = await prisma.testParameter.findMany()
     * 
     * // Get first 10 TestParameters
     * const testParameters = await prisma.testParameter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const testParameterWithIdOnly = await prisma.testParameter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TestParameterFindManyArgs>(args?: SelectSubset<T, TestParameterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TestParameter.
     * @param {TestParameterCreateArgs} args - Arguments to create a TestParameter.
     * @example
     * // Create one TestParameter
     * const TestParameter = await prisma.testParameter.create({
     *   data: {
     *     // ... data to create a TestParameter
     *   }
     * })
     * 
     */
    create<T extends TestParameterCreateArgs>(args: SelectSubset<T, TestParameterCreateArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TestParameters.
     * @param {TestParameterCreateManyArgs} args - Arguments to create many TestParameters.
     * @example
     * // Create many TestParameters
     * const testParameter = await prisma.testParameter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TestParameterCreateManyArgs>(args?: SelectSubset<T, TestParameterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TestParameters and returns the data saved in the database.
     * @param {TestParameterCreateManyAndReturnArgs} args - Arguments to create many TestParameters.
     * @example
     * // Create many TestParameters
     * const testParameter = await prisma.testParameter.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TestParameters and only return the `id`
     * const testParameterWithIdOnly = await prisma.testParameter.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TestParameterCreateManyAndReturnArgs>(args?: SelectSubset<T, TestParameterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TestParameter.
     * @param {TestParameterDeleteArgs} args - Arguments to delete one TestParameter.
     * @example
     * // Delete one TestParameter
     * const TestParameter = await prisma.testParameter.delete({
     *   where: {
     *     // ... filter to delete one TestParameter
     *   }
     * })
     * 
     */
    delete<T extends TestParameterDeleteArgs>(args: SelectSubset<T, TestParameterDeleteArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TestParameter.
     * @param {TestParameterUpdateArgs} args - Arguments to update one TestParameter.
     * @example
     * // Update one TestParameter
     * const testParameter = await prisma.testParameter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TestParameterUpdateArgs>(args: SelectSubset<T, TestParameterUpdateArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TestParameters.
     * @param {TestParameterDeleteManyArgs} args - Arguments to filter TestParameters to delete.
     * @example
     * // Delete a few TestParameters
     * const { count } = await prisma.testParameter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TestParameterDeleteManyArgs>(args?: SelectSubset<T, TestParameterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TestParameters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestParameterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TestParameters
     * const testParameter = await prisma.testParameter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TestParameterUpdateManyArgs>(args: SelectSubset<T, TestParameterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TestParameters and returns the data updated in the database.
     * @param {TestParameterUpdateManyAndReturnArgs} args - Arguments to update many TestParameters.
     * @example
     * // Update many TestParameters
     * const testParameter = await prisma.testParameter.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TestParameters and only return the `id`
     * const testParameterWithIdOnly = await prisma.testParameter.updateManyAndReturn({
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
    updateManyAndReturn<T extends TestParameterUpdateManyAndReturnArgs>(args: SelectSubset<T, TestParameterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TestParameter.
     * @param {TestParameterUpsertArgs} args - Arguments to update or create a TestParameter.
     * @example
     * // Update or create a TestParameter
     * const testParameter = await prisma.testParameter.upsert({
     *   create: {
     *     // ... data to create a TestParameter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TestParameter we want to update
     *   }
     * })
     */
    upsert<T extends TestParameterUpsertArgs>(args: SelectSubset<T, TestParameterUpsertArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TestParameters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestParameterCountArgs} args - Arguments to filter TestParameters to count.
     * @example
     * // Count the number of TestParameters
     * const count = await prisma.testParameter.count({
     *   where: {
     *     // ... the filter for the TestParameters we want to count
     *   }
     * })
    **/
    count<T extends TestParameterCountArgs>(
      args?: Subset<T, TestParameterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TestParameterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TestParameter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestParameterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TestParameterAggregateArgs>(args: Subset<T, TestParameterAggregateArgs>): Prisma.PrismaPromise<GetTestParameterAggregateType<T>>

    /**
     * Group by TestParameter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestParameterGroupByArgs} args - Group by arguments.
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
      T extends TestParameterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TestParameterGroupByArgs['orderBy'] }
        : { orderBy?: TestParameterGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TestParameterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTestParameterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TestParameter model
   */
  readonly fields: TestParameterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TestParameter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TestParameterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    normative<T extends TestParameter$normativeArgs<ExtArgs> = {}>(args?: Subset<T, TestParameter$normativeArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    testType<T extends TestTypeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TestTypeDefaultArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    unit<T extends MeasurementUnitDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MeasurementUnitDefaultArgs<ExtArgs>>): Prisma__MeasurementUnitClient<$Result.GetResult<Prisma.$MeasurementUnitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    results<T extends TestParameter$resultsArgs<ExtArgs> = {}>(args?: Subset<T, TestParameter$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the TestParameter model
   */
  interface TestParameterFieldRefs {
    readonly id: FieldRef<"TestParameter", 'Int'>
    readonly testTypeId: FieldRef<"TestParameter", 'Int'>
    readonly unitId: FieldRef<"TestParameter", 'Int'>
    readonly name: FieldRef<"TestParameter", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TestParameter findUnique
   */
  export type TestParameterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * Filter, which TestParameter to fetch.
     */
    where: TestParameterWhereUniqueInput
  }

  /**
   * TestParameter findUniqueOrThrow
   */
  export type TestParameterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * Filter, which TestParameter to fetch.
     */
    where: TestParameterWhereUniqueInput
  }

  /**
   * TestParameter findFirst
   */
  export type TestParameterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * Filter, which TestParameter to fetch.
     */
    where?: TestParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestParameters to fetch.
     */
    orderBy?: TestParameterOrderByWithRelationInput | TestParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TestParameters.
     */
    cursor?: TestParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestParameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestParameters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestParameters.
     */
    distinct?: TestParameterScalarFieldEnum | TestParameterScalarFieldEnum[]
  }

  /**
   * TestParameter findFirstOrThrow
   */
  export type TestParameterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * Filter, which TestParameter to fetch.
     */
    where?: TestParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestParameters to fetch.
     */
    orderBy?: TestParameterOrderByWithRelationInput | TestParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TestParameters.
     */
    cursor?: TestParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestParameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestParameters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestParameters.
     */
    distinct?: TestParameterScalarFieldEnum | TestParameterScalarFieldEnum[]
  }

  /**
   * TestParameter findMany
   */
  export type TestParameterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * Filter, which TestParameters to fetch.
     */
    where?: TestParameterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestParameters to fetch.
     */
    orderBy?: TestParameterOrderByWithRelationInput | TestParameterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TestParameters.
     */
    cursor?: TestParameterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestParameters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestParameters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestParameters.
     */
    distinct?: TestParameterScalarFieldEnum | TestParameterScalarFieldEnum[]
  }

  /**
   * TestParameter create
   */
  export type TestParameterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * The data needed to create a TestParameter.
     */
    data: XOR<TestParameterCreateInput, TestParameterUncheckedCreateInput>
  }

  /**
   * TestParameter createMany
   */
  export type TestParameterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TestParameters.
     */
    data: TestParameterCreateManyInput | TestParameterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TestParameter createManyAndReturn
   */
  export type TestParameterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * The data used to create many TestParameters.
     */
    data: TestParameterCreateManyInput | TestParameterCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TestParameter update
   */
  export type TestParameterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * The data needed to update a TestParameter.
     */
    data: XOR<TestParameterUpdateInput, TestParameterUncheckedUpdateInput>
    /**
     * Choose, which TestParameter to update.
     */
    where: TestParameterWhereUniqueInput
  }

  /**
   * TestParameter updateMany
   */
  export type TestParameterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TestParameters.
     */
    data: XOR<TestParameterUpdateManyMutationInput, TestParameterUncheckedUpdateManyInput>
    /**
     * Filter which TestParameters to update
     */
    where?: TestParameterWhereInput
    /**
     * Limit how many TestParameters to update.
     */
    limit?: number
  }

  /**
   * TestParameter updateManyAndReturn
   */
  export type TestParameterUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * The data used to update TestParameters.
     */
    data: XOR<TestParameterUpdateManyMutationInput, TestParameterUncheckedUpdateManyInput>
    /**
     * Filter which TestParameters to update
     */
    where?: TestParameterWhereInput
    /**
     * Limit how many TestParameters to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TestParameter upsert
   */
  export type TestParameterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * The filter to search for the TestParameter to update in case it exists.
     */
    where: TestParameterWhereUniqueInput
    /**
     * In case the TestParameter found by the `where` argument doesn't exist, create a new TestParameter with this data.
     */
    create: XOR<TestParameterCreateInput, TestParameterUncheckedCreateInput>
    /**
     * In case the TestParameter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TestParameterUpdateInput, TestParameterUncheckedUpdateInput>
  }

  /**
   * TestParameter delete
   */
  export type TestParameterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
    /**
     * Filter which TestParameter to delete.
     */
    where: TestParameterWhereUniqueInput
  }

  /**
   * TestParameter deleteMany
   */
  export type TestParameterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TestParameters to delete
     */
    where?: TestParameterWhereInput
    /**
     * Limit how many TestParameters to delete.
     */
    limit?: number
  }

  /**
   * TestParameter.normative
   */
  export type TestParameter$normativeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    where?: NormativeWhereInput
  }

  /**
   * TestParameter.results
   */
  export type TestParameter$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    where?: TestResultWhereInput
    orderBy?: TestResultOrderByWithRelationInput | TestResultOrderByWithRelationInput[]
    cursor?: TestResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestResultScalarFieldEnum | TestResultScalarFieldEnum[]
  }

  /**
   * TestParameter without action
   */
  export type TestParameterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestParameter
     */
    select?: TestParameterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestParameter
     */
    omit?: TestParameterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestParameterInclude<ExtArgs> | null
  }


  /**
   * Model Normative
   */

  export type AggregateNormative = {
    _count: NormativeCountAggregateOutputType | null
    _avg: NormativeAvgAggregateOutputType | null
    _sum: NormativeSumAggregateOutputType | null
    _min: NormativeMinAggregateOutputType | null
    _max: NormativeMaxAggregateOutputType | null
  }

  export type NormativeAvgAggregateOutputType = {
    id: number | null
    parameterId: number | null
    minValue: number | null
    maxValue: number | null
  }

  export type NormativeSumAggregateOutputType = {
    id: number | null
    parameterId: number | null
    minValue: number | null
    maxValue: number | null
  }

  export type NormativeMinAggregateOutputType = {
    id: number | null
    parameterId: number | null
    minValue: number | null
    maxValue: number | null
  }

  export type NormativeMaxAggregateOutputType = {
    id: number | null
    parameterId: number | null
    minValue: number | null
    maxValue: number | null
  }

  export type NormativeCountAggregateOutputType = {
    id: number
    parameterId: number
    minValue: number
    maxValue: number
    _all: number
  }


  export type NormativeAvgAggregateInputType = {
    id?: true
    parameterId?: true
    minValue?: true
    maxValue?: true
  }

  export type NormativeSumAggregateInputType = {
    id?: true
    parameterId?: true
    minValue?: true
    maxValue?: true
  }

  export type NormativeMinAggregateInputType = {
    id?: true
    parameterId?: true
    minValue?: true
    maxValue?: true
  }

  export type NormativeMaxAggregateInputType = {
    id?: true
    parameterId?: true
    minValue?: true
    maxValue?: true
  }

  export type NormativeCountAggregateInputType = {
    id?: true
    parameterId?: true
    minValue?: true
    maxValue?: true
    _all?: true
  }

  export type NormativeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Normative to aggregate.
     */
    where?: NormativeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normatives to fetch.
     */
    orderBy?: NormativeOrderByWithRelationInput | NormativeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NormativeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normatives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normatives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Normatives
    **/
    _count?: true | NormativeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NormativeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NormativeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NormativeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NormativeMaxAggregateInputType
  }

  export type GetNormativeAggregateType<T extends NormativeAggregateArgs> = {
        [P in keyof T & keyof AggregateNormative]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNormative[P]>
      : GetScalarType<T[P], AggregateNormative[P]>
  }




  export type NormativeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NormativeWhereInput
    orderBy?: NormativeOrderByWithAggregationInput | NormativeOrderByWithAggregationInput[]
    by: NormativeScalarFieldEnum[] | NormativeScalarFieldEnum
    having?: NormativeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NormativeCountAggregateInputType | true
    _avg?: NormativeAvgAggregateInputType
    _sum?: NormativeSumAggregateInputType
    _min?: NormativeMinAggregateInputType
    _max?: NormativeMaxAggregateInputType
  }

  export type NormativeGroupByOutputType = {
    id: number
    parameterId: number
    minValue: number | null
    maxValue: number | null
    _count: NormativeCountAggregateOutputType | null
    _avg: NormativeAvgAggregateOutputType | null
    _sum: NormativeSumAggregateOutputType | null
    _min: NormativeMinAggregateOutputType | null
    _max: NormativeMaxAggregateOutputType | null
  }

  type GetNormativeGroupByPayload<T extends NormativeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NormativeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NormativeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NormativeGroupByOutputType[P]>
            : GetScalarType<T[P], NormativeGroupByOutputType[P]>
        }
      >
    >


  export type NormativeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    parameterId?: boolean
    minValue?: boolean
    maxValue?: boolean
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["normative"]>

  export type NormativeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    parameterId?: boolean
    minValue?: boolean
    maxValue?: boolean
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["normative"]>

  export type NormativeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    parameterId?: boolean
    minValue?: boolean
    maxValue?: boolean
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["normative"]>

  export type NormativeSelectScalar = {
    id?: boolean
    parameterId?: boolean
    minValue?: boolean
    maxValue?: boolean
  }

  export type NormativeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "parameterId" | "minValue" | "maxValue", ExtArgs["result"]["normative"]>
  export type NormativeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
  }
  export type NormativeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
  }
  export type NormativeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
  }

  export type $NormativePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Normative"
    objects: {
      parameter: Prisma.$TestParameterPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      parameterId: number
      minValue: number | null
      maxValue: number | null
    }, ExtArgs["result"]["normative"]>
    composites: {}
  }

  type NormativeGetPayload<S extends boolean | null | undefined | NormativeDefaultArgs> = $Result.GetResult<Prisma.$NormativePayload, S>

  type NormativeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NormativeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NormativeCountAggregateInputType | true
    }

  export interface NormativeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Normative'], meta: { name: 'Normative' } }
    /**
     * Find zero or one Normative that matches the filter.
     * @param {NormativeFindUniqueArgs} args - Arguments to find a Normative
     * @example
     * // Get one Normative
     * const normative = await prisma.normative.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NormativeFindUniqueArgs>(args: SelectSubset<T, NormativeFindUniqueArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Normative that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NormativeFindUniqueOrThrowArgs} args - Arguments to find a Normative
     * @example
     * // Get one Normative
     * const normative = await prisma.normative.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NormativeFindUniqueOrThrowArgs>(args: SelectSubset<T, NormativeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Normative that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormativeFindFirstArgs} args - Arguments to find a Normative
     * @example
     * // Get one Normative
     * const normative = await prisma.normative.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NormativeFindFirstArgs>(args?: SelectSubset<T, NormativeFindFirstArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Normative that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormativeFindFirstOrThrowArgs} args - Arguments to find a Normative
     * @example
     * // Get one Normative
     * const normative = await prisma.normative.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NormativeFindFirstOrThrowArgs>(args?: SelectSubset<T, NormativeFindFirstOrThrowArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Normatives that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormativeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Normatives
     * const normatives = await prisma.normative.findMany()
     * 
     * // Get first 10 Normatives
     * const normatives = await prisma.normative.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const normativeWithIdOnly = await prisma.normative.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NormativeFindManyArgs>(args?: SelectSubset<T, NormativeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Normative.
     * @param {NormativeCreateArgs} args - Arguments to create a Normative.
     * @example
     * // Create one Normative
     * const Normative = await prisma.normative.create({
     *   data: {
     *     // ... data to create a Normative
     *   }
     * })
     * 
     */
    create<T extends NormativeCreateArgs>(args: SelectSubset<T, NormativeCreateArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Normatives.
     * @param {NormativeCreateManyArgs} args - Arguments to create many Normatives.
     * @example
     * // Create many Normatives
     * const normative = await prisma.normative.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NormativeCreateManyArgs>(args?: SelectSubset<T, NormativeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Normatives and returns the data saved in the database.
     * @param {NormativeCreateManyAndReturnArgs} args - Arguments to create many Normatives.
     * @example
     * // Create many Normatives
     * const normative = await prisma.normative.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Normatives and only return the `id`
     * const normativeWithIdOnly = await prisma.normative.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NormativeCreateManyAndReturnArgs>(args?: SelectSubset<T, NormativeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Normative.
     * @param {NormativeDeleteArgs} args - Arguments to delete one Normative.
     * @example
     * // Delete one Normative
     * const Normative = await prisma.normative.delete({
     *   where: {
     *     // ... filter to delete one Normative
     *   }
     * })
     * 
     */
    delete<T extends NormativeDeleteArgs>(args: SelectSubset<T, NormativeDeleteArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Normative.
     * @param {NormativeUpdateArgs} args - Arguments to update one Normative.
     * @example
     * // Update one Normative
     * const normative = await prisma.normative.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NormativeUpdateArgs>(args: SelectSubset<T, NormativeUpdateArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Normatives.
     * @param {NormativeDeleteManyArgs} args - Arguments to filter Normatives to delete.
     * @example
     * // Delete a few Normatives
     * const { count } = await prisma.normative.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NormativeDeleteManyArgs>(args?: SelectSubset<T, NormativeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Normatives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormativeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Normatives
     * const normative = await prisma.normative.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NormativeUpdateManyArgs>(args: SelectSubset<T, NormativeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Normatives and returns the data updated in the database.
     * @param {NormativeUpdateManyAndReturnArgs} args - Arguments to update many Normatives.
     * @example
     * // Update many Normatives
     * const normative = await prisma.normative.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Normatives and only return the `id`
     * const normativeWithIdOnly = await prisma.normative.updateManyAndReturn({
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
    updateManyAndReturn<T extends NormativeUpdateManyAndReturnArgs>(args: SelectSubset<T, NormativeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Normative.
     * @param {NormativeUpsertArgs} args - Arguments to update or create a Normative.
     * @example
     * // Update or create a Normative
     * const normative = await prisma.normative.upsert({
     *   create: {
     *     // ... data to create a Normative
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Normative we want to update
     *   }
     * })
     */
    upsert<T extends NormativeUpsertArgs>(args: SelectSubset<T, NormativeUpsertArgs<ExtArgs>>): Prisma__NormativeClient<$Result.GetResult<Prisma.$NormativePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Normatives.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormativeCountArgs} args - Arguments to filter Normatives to count.
     * @example
     * // Count the number of Normatives
     * const count = await prisma.normative.count({
     *   where: {
     *     // ... the filter for the Normatives we want to count
     *   }
     * })
    **/
    count<T extends NormativeCountArgs>(
      args?: Subset<T, NormativeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NormativeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Normative.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormativeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NormativeAggregateArgs>(args: Subset<T, NormativeAggregateArgs>): Prisma.PrismaPromise<GetNormativeAggregateType<T>>

    /**
     * Group by Normative.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NormativeGroupByArgs} args - Group by arguments.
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
      T extends NormativeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NormativeGroupByArgs['orderBy'] }
        : { orderBy?: NormativeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, NormativeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNormativeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Normative model
   */
  readonly fields: NormativeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Normative.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NormativeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    parameter<T extends TestParameterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TestParameterDefaultArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Normative model
   */
  interface NormativeFieldRefs {
    readonly id: FieldRef<"Normative", 'Int'>
    readonly parameterId: FieldRef<"Normative", 'Int'>
    readonly minValue: FieldRef<"Normative", 'Float'>
    readonly maxValue: FieldRef<"Normative", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * Normative findUnique
   */
  export type NormativeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * Filter, which Normative to fetch.
     */
    where: NormativeWhereUniqueInput
  }

  /**
   * Normative findUniqueOrThrow
   */
  export type NormativeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * Filter, which Normative to fetch.
     */
    where: NormativeWhereUniqueInput
  }

  /**
   * Normative findFirst
   */
  export type NormativeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * Filter, which Normative to fetch.
     */
    where?: NormativeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normatives to fetch.
     */
    orderBy?: NormativeOrderByWithRelationInput | NormativeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Normatives.
     */
    cursor?: NormativeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normatives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normatives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Normatives.
     */
    distinct?: NormativeScalarFieldEnum | NormativeScalarFieldEnum[]
  }

  /**
   * Normative findFirstOrThrow
   */
  export type NormativeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * Filter, which Normative to fetch.
     */
    where?: NormativeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normatives to fetch.
     */
    orderBy?: NormativeOrderByWithRelationInput | NormativeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Normatives.
     */
    cursor?: NormativeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normatives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normatives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Normatives.
     */
    distinct?: NormativeScalarFieldEnum | NormativeScalarFieldEnum[]
  }

  /**
   * Normative findMany
   */
  export type NormativeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * Filter, which Normatives to fetch.
     */
    where?: NormativeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Normatives to fetch.
     */
    orderBy?: NormativeOrderByWithRelationInput | NormativeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Normatives.
     */
    cursor?: NormativeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Normatives from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Normatives.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Normatives.
     */
    distinct?: NormativeScalarFieldEnum | NormativeScalarFieldEnum[]
  }

  /**
   * Normative create
   */
  export type NormativeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * The data needed to create a Normative.
     */
    data: XOR<NormativeCreateInput, NormativeUncheckedCreateInput>
  }

  /**
   * Normative createMany
   */
  export type NormativeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Normatives.
     */
    data: NormativeCreateManyInput | NormativeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Normative createManyAndReturn
   */
  export type NormativeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * The data used to create many Normatives.
     */
    data: NormativeCreateManyInput | NormativeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Normative update
   */
  export type NormativeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * The data needed to update a Normative.
     */
    data: XOR<NormativeUpdateInput, NormativeUncheckedUpdateInput>
    /**
     * Choose, which Normative to update.
     */
    where: NormativeWhereUniqueInput
  }

  /**
   * Normative updateMany
   */
  export type NormativeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Normatives.
     */
    data: XOR<NormativeUpdateManyMutationInput, NormativeUncheckedUpdateManyInput>
    /**
     * Filter which Normatives to update
     */
    where?: NormativeWhereInput
    /**
     * Limit how many Normatives to update.
     */
    limit?: number
  }

  /**
   * Normative updateManyAndReturn
   */
  export type NormativeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * The data used to update Normatives.
     */
    data: XOR<NormativeUpdateManyMutationInput, NormativeUncheckedUpdateManyInput>
    /**
     * Filter which Normatives to update
     */
    where?: NormativeWhereInput
    /**
     * Limit how many Normatives to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Normative upsert
   */
  export type NormativeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * The filter to search for the Normative to update in case it exists.
     */
    where: NormativeWhereUniqueInput
    /**
     * In case the Normative found by the `where` argument doesn't exist, create a new Normative with this data.
     */
    create: XOR<NormativeCreateInput, NormativeUncheckedCreateInput>
    /**
     * In case the Normative was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NormativeUpdateInput, NormativeUncheckedUpdateInput>
  }

  /**
   * Normative delete
   */
  export type NormativeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
    /**
     * Filter which Normative to delete.
     */
    where: NormativeWhereUniqueInput
  }

  /**
   * Normative deleteMany
   */
  export type NormativeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Normatives to delete
     */
    where?: NormativeWhereInput
    /**
     * Limit how many Normatives to delete.
     */
    limit?: number
  }

  /**
   * Normative without action
   */
  export type NormativeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Normative
     */
    select?: NormativeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Normative
     */
    omit?: NormativeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NormativeInclude<ExtArgs> | null
  }


  /**
   * Model RawMaterial
   */

  export type AggregateRawMaterial = {
    _count: RawMaterialCountAggregateOutputType | null
    _avg: RawMaterialAvgAggregateOutputType | null
    _sum: RawMaterialSumAggregateOutputType | null
    _min: RawMaterialMinAggregateOutputType | null
    _max: RawMaterialMaxAggregateOutputType | null
  }

  export type RawMaterialAvgAggregateOutputType = {
    id: number | null
  }

  export type RawMaterialSumAggregateOutputType = {
    id: number | null
  }

  export type RawMaterialMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type RawMaterialMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type RawMaterialCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type RawMaterialAvgAggregateInputType = {
    id?: true
  }

  export type RawMaterialSumAggregateInputType = {
    id?: true
  }

  export type RawMaterialMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type RawMaterialMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type RawMaterialCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type RawMaterialAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RawMaterial to aggregate.
     */
    where?: RawMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterials to fetch.
     */
    orderBy?: RawMaterialOrderByWithRelationInput | RawMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RawMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RawMaterials
    **/
    _count?: true | RawMaterialCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RawMaterialAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RawMaterialSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RawMaterialMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RawMaterialMaxAggregateInputType
  }

  export type GetRawMaterialAggregateType<T extends RawMaterialAggregateArgs> = {
        [P in keyof T & keyof AggregateRawMaterial]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRawMaterial[P]>
      : GetScalarType<T[P], AggregateRawMaterial[P]>
  }




  export type RawMaterialGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RawMaterialWhereInput
    orderBy?: RawMaterialOrderByWithAggregationInput | RawMaterialOrderByWithAggregationInput[]
    by: RawMaterialScalarFieldEnum[] | RawMaterialScalarFieldEnum
    having?: RawMaterialScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RawMaterialCountAggregateInputType | true
    _avg?: RawMaterialAvgAggregateInputType
    _sum?: RawMaterialSumAggregateInputType
    _min?: RawMaterialMinAggregateInputType
    _max?: RawMaterialMaxAggregateInputType
  }

  export type RawMaterialGroupByOutputType = {
    id: number
    name: string
    _count: RawMaterialCountAggregateOutputType | null
    _avg: RawMaterialAvgAggregateOutputType | null
    _sum: RawMaterialSumAggregateOutputType | null
    _min: RawMaterialMinAggregateOutputType | null
    _max: RawMaterialMaxAggregateOutputType | null
  }

  type GetRawMaterialGroupByPayload<T extends RawMaterialGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RawMaterialGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RawMaterialGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RawMaterialGroupByOutputType[P]>
            : GetScalarType<T[P], RawMaterialGroupByOutputType[P]>
        }
      >
    >


  export type RawMaterialSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    batches?: boolean | RawMaterial$batchesArgs<ExtArgs>
    _count?: boolean | RawMaterialCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rawMaterial"]>

  export type RawMaterialSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["rawMaterial"]>

  export type RawMaterialSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["rawMaterial"]>

  export type RawMaterialSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type RawMaterialOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["rawMaterial"]>
  export type RawMaterialInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batches?: boolean | RawMaterial$batchesArgs<ExtArgs>
    _count?: boolean | RawMaterialCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RawMaterialIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RawMaterialIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RawMaterialPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RawMaterial"
    objects: {
      batches: Prisma.$BatchPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["rawMaterial"]>
    composites: {}
  }

  type RawMaterialGetPayload<S extends boolean | null | undefined | RawMaterialDefaultArgs> = $Result.GetResult<Prisma.$RawMaterialPayload, S>

  type RawMaterialCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RawMaterialFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RawMaterialCountAggregateInputType | true
    }

  export interface RawMaterialDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RawMaterial'], meta: { name: 'RawMaterial' } }
    /**
     * Find zero or one RawMaterial that matches the filter.
     * @param {RawMaterialFindUniqueArgs} args - Arguments to find a RawMaterial
     * @example
     * // Get one RawMaterial
     * const rawMaterial = await prisma.rawMaterial.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RawMaterialFindUniqueArgs>(args: SelectSubset<T, RawMaterialFindUniqueArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RawMaterial that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RawMaterialFindUniqueOrThrowArgs} args - Arguments to find a RawMaterial
     * @example
     * // Get one RawMaterial
     * const rawMaterial = await prisma.rawMaterial.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RawMaterialFindUniqueOrThrowArgs>(args: SelectSubset<T, RawMaterialFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RawMaterial that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialFindFirstArgs} args - Arguments to find a RawMaterial
     * @example
     * // Get one RawMaterial
     * const rawMaterial = await prisma.rawMaterial.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RawMaterialFindFirstArgs>(args?: SelectSubset<T, RawMaterialFindFirstArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RawMaterial that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialFindFirstOrThrowArgs} args - Arguments to find a RawMaterial
     * @example
     * // Get one RawMaterial
     * const rawMaterial = await prisma.rawMaterial.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RawMaterialFindFirstOrThrowArgs>(args?: SelectSubset<T, RawMaterialFindFirstOrThrowArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RawMaterials that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RawMaterials
     * const rawMaterials = await prisma.rawMaterial.findMany()
     * 
     * // Get first 10 RawMaterials
     * const rawMaterials = await prisma.rawMaterial.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rawMaterialWithIdOnly = await prisma.rawMaterial.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RawMaterialFindManyArgs>(args?: SelectSubset<T, RawMaterialFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RawMaterial.
     * @param {RawMaterialCreateArgs} args - Arguments to create a RawMaterial.
     * @example
     * // Create one RawMaterial
     * const RawMaterial = await prisma.rawMaterial.create({
     *   data: {
     *     // ... data to create a RawMaterial
     *   }
     * })
     * 
     */
    create<T extends RawMaterialCreateArgs>(args: SelectSubset<T, RawMaterialCreateArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RawMaterials.
     * @param {RawMaterialCreateManyArgs} args - Arguments to create many RawMaterials.
     * @example
     * // Create many RawMaterials
     * const rawMaterial = await prisma.rawMaterial.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RawMaterialCreateManyArgs>(args?: SelectSubset<T, RawMaterialCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RawMaterials and returns the data saved in the database.
     * @param {RawMaterialCreateManyAndReturnArgs} args - Arguments to create many RawMaterials.
     * @example
     * // Create many RawMaterials
     * const rawMaterial = await prisma.rawMaterial.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RawMaterials and only return the `id`
     * const rawMaterialWithIdOnly = await prisma.rawMaterial.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RawMaterialCreateManyAndReturnArgs>(args?: SelectSubset<T, RawMaterialCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RawMaterial.
     * @param {RawMaterialDeleteArgs} args - Arguments to delete one RawMaterial.
     * @example
     * // Delete one RawMaterial
     * const RawMaterial = await prisma.rawMaterial.delete({
     *   where: {
     *     // ... filter to delete one RawMaterial
     *   }
     * })
     * 
     */
    delete<T extends RawMaterialDeleteArgs>(args: SelectSubset<T, RawMaterialDeleteArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RawMaterial.
     * @param {RawMaterialUpdateArgs} args - Arguments to update one RawMaterial.
     * @example
     * // Update one RawMaterial
     * const rawMaterial = await prisma.rawMaterial.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RawMaterialUpdateArgs>(args: SelectSubset<T, RawMaterialUpdateArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RawMaterials.
     * @param {RawMaterialDeleteManyArgs} args - Arguments to filter RawMaterials to delete.
     * @example
     * // Delete a few RawMaterials
     * const { count } = await prisma.rawMaterial.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RawMaterialDeleteManyArgs>(args?: SelectSubset<T, RawMaterialDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RawMaterials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RawMaterials
     * const rawMaterial = await prisma.rawMaterial.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RawMaterialUpdateManyArgs>(args: SelectSubset<T, RawMaterialUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RawMaterials and returns the data updated in the database.
     * @param {RawMaterialUpdateManyAndReturnArgs} args - Arguments to update many RawMaterials.
     * @example
     * // Update many RawMaterials
     * const rawMaterial = await prisma.rawMaterial.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RawMaterials and only return the `id`
     * const rawMaterialWithIdOnly = await prisma.rawMaterial.updateManyAndReturn({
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
    updateManyAndReturn<T extends RawMaterialUpdateManyAndReturnArgs>(args: SelectSubset<T, RawMaterialUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RawMaterial.
     * @param {RawMaterialUpsertArgs} args - Arguments to update or create a RawMaterial.
     * @example
     * // Update or create a RawMaterial
     * const rawMaterial = await prisma.rawMaterial.upsert({
     *   create: {
     *     // ... data to create a RawMaterial
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RawMaterial we want to update
     *   }
     * })
     */
    upsert<T extends RawMaterialUpsertArgs>(args: SelectSubset<T, RawMaterialUpsertArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RawMaterials.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialCountArgs} args - Arguments to filter RawMaterials to count.
     * @example
     * // Count the number of RawMaterials
     * const count = await prisma.rawMaterial.count({
     *   where: {
     *     // ... the filter for the RawMaterials we want to count
     *   }
     * })
    **/
    count<T extends RawMaterialCountArgs>(
      args?: Subset<T, RawMaterialCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RawMaterialCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RawMaterial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RawMaterialAggregateArgs>(args: Subset<T, RawMaterialAggregateArgs>): Prisma.PrismaPromise<GetRawMaterialAggregateType<T>>

    /**
     * Group by RawMaterial.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialGroupByArgs} args - Group by arguments.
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
      T extends RawMaterialGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RawMaterialGroupByArgs['orderBy'] }
        : { orderBy?: RawMaterialGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RawMaterialGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRawMaterialGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RawMaterial model
   */
  readonly fields: RawMaterialFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RawMaterial.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RawMaterialClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batches<T extends RawMaterial$batchesArgs<ExtArgs> = {}>(args?: Subset<T, RawMaterial$batchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the RawMaterial model
   */
  interface RawMaterialFieldRefs {
    readonly id: FieldRef<"RawMaterial", 'Int'>
    readonly name: FieldRef<"RawMaterial", 'String'>
  }
    

  // Custom InputTypes
  /**
   * RawMaterial findUnique
   */
  export type RawMaterialFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * Filter, which RawMaterial to fetch.
     */
    where: RawMaterialWhereUniqueInput
  }

  /**
   * RawMaterial findUniqueOrThrow
   */
  export type RawMaterialFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * Filter, which RawMaterial to fetch.
     */
    where: RawMaterialWhereUniqueInput
  }

  /**
   * RawMaterial findFirst
   */
  export type RawMaterialFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * Filter, which RawMaterial to fetch.
     */
    where?: RawMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterials to fetch.
     */
    orderBy?: RawMaterialOrderByWithRelationInput | RawMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RawMaterials.
     */
    cursor?: RawMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RawMaterials.
     */
    distinct?: RawMaterialScalarFieldEnum | RawMaterialScalarFieldEnum[]
  }

  /**
   * RawMaterial findFirstOrThrow
   */
  export type RawMaterialFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * Filter, which RawMaterial to fetch.
     */
    where?: RawMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterials to fetch.
     */
    orderBy?: RawMaterialOrderByWithRelationInput | RawMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RawMaterials.
     */
    cursor?: RawMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RawMaterials.
     */
    distinct?: RawMaterialScalarFieldEnum | RawMaterialScalarFieldEnum[]
  }

  /**
   * RawMaterial findMany
   */
  export type RawMaterialFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * Filter, which RawMaterials to fetch.
     */
    where?: RawMaterialWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterials to fetch.
     */
    orderBy?: RawMaterialOrderByWithRelationInput | RawMaterialOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RawMaterials.
     */
    cursor?: RawMaterialWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterials from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterials.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RawMaterials.
     */
    distinct?: RawMaterialScalarFieldEnum | RawMaterialScalarFieldEnum[]
  }

  /**
   * RawMaterial create
   */
  export type RawMaterialCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * The data needed to create a RawMaterial.
     */
    data: XOR<RawMaterialCreateInput, RawMaterialUncheckedCreateInput>
  }

  /**
   * RawMaterial createMany
   */
  export type RawMaterialCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RawMaterials.
     */
    data: RawMaterialCreateManyInput | RawMaterialCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RawMaterial createManyAndReturn
   */
  export type RawMaterialCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * The data used to create many RawMaterials.
     */
    data: RawMaterialCreateManyInput | RawMaterialCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RawMaterial update
   */
  export type RawMaterialUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * The data needed to update a RawMaterial.
     */
    data: XOR<RawMaterialUpdateInput, RawMaterialUncheckedUpdateInput>
    /**
     * Choose, which RawMaterial to update.
     */
    where: RawMaterialWhereUniqueInput
  }

  /**
   * RawMaterial updateMany
   */
  export type RawMaterialUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RawMaterials.
     */
    data: XOR<RawMaterialUpdateManyMutationInput, RawMaterialUncheckedUpdateManyInput>
    /**
     * Filter which RawMaterials to update
     */
    where?: RawMaterialWhereInput
    /**
     * Limit how many RawMaterials to update.
     */
    limit?: number
  }

  /**
   * RawMaterial updateManyAndReturn
   */
  export type RawMaterialUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * The data used to update RawMaterials.
     */
    data: XOR<RawMaterialUpdateManyMutationInput, RawMaterialUncheckedUpdateManyInput>
    /**
     * Filter which RawMaterials to update
     */
    where?: RawMaterialWhereInput
    /**
     * Limit how many RawMaterials to update.
     */
    limit?: number
  }

  /**
   * RawMaterial upsert
   */
  export type RawMaterialUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * The filter to search for the RawMaterial to update in case it exists.
     */
    where: RawMaterialWhereUniqueInput
    /**
     * In case the RawMaterial found by the `where` argument doesn't exist, create a new RawMaterial with this data.
     */
    create: XOR<RawMaterialCreateInput, RawMaterialUncheckedCreateInput>
    /**
     * In case the RawMaterial was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RawMaterialUpdateInput, RawMaterialUncheckedUpdateInput>
  }

  /**
   * RawMaterial delete
   */
  export type RawMaterialDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
    /**
     * Filter which RawMaterial to delete.
     */
    where: RawMaterialWhereUniqueInput
  }

  /**
   * RawMaterial deleteMany
   */
  export type RawMaterialDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RawMaterials to delete
     */
    where?: RawMaterialWhereInput
    /**
     * Limit how many RawMaterials to delete.
     */
    limit?: number
  }

  /**
   * RawMaterial.batches
   */
  export type RawMaterial$batchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    cursor?: BatchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * RawMaterial without action
   */
  export type RawMaterialDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterial
     */
    select?: RawMaterialSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterial
     */
    omit?: RawMaterialOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RawMaterialInclude<ExtArgs> | null
  }


  /**
   * Model Batch
   */

  export type AggregateBatch = {
    _count: BatchCountAggregateOutputType | null
    _avg: BatchAvgAggregateOutputType | null
    _sum: BatchSumAggregateOutputType | null
    _min: BatchMinAggregateOutputType | null
    _max: BatchMaxAggregateOutputType | null
  }

  export type BatchAvgAggregateOutputType = {
    id: number | null
    rawMaterialId: number | null
  }

  export type BatchSumAggregateOutputType = {
    id: number | null
    rawMaterialId: number | null
  }

  export type BatchMinAggregateOutputType = {
    id: number | null
    productionDate: Date | null
    createdAt: Date | null
    rawMaterialId: number | null
  }

  export type BatchMaxAggregateOutputType = {
    id: number | null
    productionDate: Date | null
    createdAt: Date | null
    rawMaterialId: number | null
  }

  export type BatchCountAggregateOutputType = {
    id: number
    productionDate: number
    createdAt: number
    rawMaterialId: number
    _all: number
  }


  export type BatchAvgAggregateInputType = {
    id?: true
    rawMaterialId?: true
  }

  export type BatchSumAggregateInputType = {
    id?: true
    rawMaterialId?: true
  }

  export type BatchMinAggregateInputType = {
    id?: true
    productionDate?: true
    createdAt?: true
    rawMaterialId?: true
  }

  export type BatchMaxAggregateInputType = {
    id?: true
    productionDate?: true
    createdAt?: true
    rawMaterialId?: true
  }

  export type BatchCountAggregateInputType = {
    id?: true
    productionDate?: true
    createdAt?: true
    rawMaterialId?: true
    _all?: true
  }

  export type BatchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Batch to aggregate.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Batches
    **/
    _count?: true | BatchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BatchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BatchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BatchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BatchMaxAggregateInputType
  }

  export type GetBatchAggregateType<T extends BatchAggregateArgs> = {
        [P in keyof T & keyof AggregateBatch]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBatch[P]>
      : GetScalarType<T[P], AggregateBatch[P]>
  }




  export type BatchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BatchWhereInput
    orderBy?: BatchOrderByWithAggregationInput | BatchOrderByWithAggregationInput[]
    by: BatchScalarFieldEnum[] | BatchScalarFieldEnum
    having?: BatchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BatchCountAggregateInputType | true
    _avg?: BatchAvgAggregateInputType
    _sum?: BatchSumAggregateInputType
    _min?: BatchMinAggregateInputType
    _max?: BatchMaxAggregateInputType
  }

  export type BatchGroupByOutputType = {
    id: number
    productionDate: Date
    createdAt: Date
    rawMaterialId: number
    _count: BatchCountAggregateOutputType | null
    _avg: BatchAvgAggregateOutputType | null
    _sum: BatchSumAggregateOutputType | null
    _min: BatchMinAggregateOutputType | null
    _max: BatchMaxAggregateOutputType | null
  }

  type GetBatchGroupByPayload<T extends BatchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BatchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BatchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BatchGroupByOutputType[P]>
            : GetScalarType<T[P], BatchGroupByOutputType[P]>
        }
      >
    >


  export type BatchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productionDate?: boolean
    createdAt?: boolean
    rawMaterialId?: boolean
    rawMaterial?: boolean | RawMaterialDefaultArgs<ExtArgs>
    reports?: boolean | Batch$reportsArgs<ExtArgs>
    samples?: boolean | Batch$samplesArgs<ExtArgs>
    _count?: boolean | BatchCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["batch"]>

  export type BatchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productionDate?: boolean
    createdAt?: boolean
    rawMaterialId?: boolean
    rawMaterial?: boolean | RawMaterialDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["batch"]>

  export type BatchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productionDate?: boolean
    createdAt?: boolean
    rawMaterialId?: boolean
    rawMaterial?: boolean | RawMaterialDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["batch"]>

  export type BatchSelectScalar = {
    id?: boolean
    productionDate?: boolean
    createdAt?: boolean
    rawMaterialId?: boolean
  }

  export type BatchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productionDate" | "createdAt" | "rawMaterialId", ExtArgs["result"]["batch"]>
  export type BatchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rawMaterial?: boolean | RawMaterialDefaultArgs<ExtArgs>
    reports?: boolean | Batch$reportsArgs<ExtArgs>
    samples?: boolean | Batch$samplesArgs<ExtArgs>
    _count?: boolean | BatchCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BatchIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rawMaterial?: boolean | RawMaterialDefaultArgs<ExtArgs>
  }
  export type BatchIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rawMaterial?: boolean | RawMaterialDefaultArgs<ExtArgs>
  }

  export type $BatchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Batch"
    objects: {
      rawMaterial: Prisma.$RawMaterialPayload<ExtArgs>
      reports: Prisma.$ReportPayload<ExtArgs>[]
      samples: Prisma.$SamplePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      productionDate: Date
      createdAt: Date
      rawMaterialId: number
    }, ExtArgs["result"]["batch"]>
    composites: {}
  }

  type BatchGetPayload<S extends boolean | null | undefined | BatchDefaultArgs> = $Result.GetResult<Prisma.$BatchPayload, S>

  type BatchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BatchCountAggregateInputType | true
    }

  export interface BatchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Batch'], meta: { name: 'Batch' } }
    /**
     * Find zero or one Batch that matches the filter.
     * @param {BatchFindUniqueArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BatchFindUniqueArgs>(args: SelectSubset<T, BatchFindUniqueArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Batch that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BatchFindUniqueOrThrowArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BatchFindUniqueOrThrowArgs>(args: SelectSubset<T, BatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Batch that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindFirstArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BatchFindFirstArgs>(args?: SelectSubset<T, BatchFindFirstArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Batch that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindFirstOrThrowArgs} args - Arguments to find a Batch
     * @example
     * // Get one Batch
     * const batch = await prisma.batch.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BatchFindFirstOrThrowArgs>(args?: SelectSubset<T, BatchFindFirstOrThrowArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Batches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Batches
     * const batches = await prisma.batch.findMany()
     * 
     * // Get first 10 Batches
     * const batches = await prisma.batch.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const batchWithIdOnly = await prisma.batch.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BatchFindManyArgs>(args?: SelectSubset<T, BatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Batch.
     * @param {BatchCreateArgs} args - Arguments to create a Batch.
     * @example
     * // Create one Batch
     * const Batch = await prisma.batch.create({
     *   data: {
     *     // ... data to create a Batch
     *   }
     * })
     * 
     */
    create<T extends BatchCreateArgs>(args: SelectSubset<T, BatchCreateArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Batches.
     * @param {BatchCreateManyArgs} args - Arguments to create many Batches.
     * @example
     * // Create many Batches
     * const batch = await prisma.batch.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BatchCreateManyArgs>(args?: SelectSubset<T, BatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Batches and returns the data saved in the database.
     * @param {BatchCreateManyAndReturnArgs} args - Arguments to create many Batches.
     * @example
     * // Create many Batches
     * const batch = await prisma.batch.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Batches and only return the `id`
     * const batchWithIdOnly = await prisma.batch.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BatchCreateManyAndReturnArgs>(args?: SelectSubset<T, BatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Batch.
     * @param {BatchDeleteArgs} args - Arguments to delete one Batch.
     * @example
     * // Delete one Batch
     * const Batch = await prisma.batch.delete({
     *   where: {
     *     // ... filter to delete one Batch
     *   }
     * })
     * 
     */
    delete<T extends BatchDeleteArgs>(args: SelectSubset<T, BatchDeleteArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Batch.
     * @param {BatchUpdateArgs} args - Arguments to update one Batch.
     * @example
     * // Update one Batch
     * const batch = await prisma.batch.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BatchUpdateArgs>(args: SelectSubset<T, BatchUpdateArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Batches.
     * @param {BatchDeleteManyArgs} args - Arguments to filter Batches to delete.
     * @example
     * // Delete a few Batches
     * const { count } = await prisma.batch.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BatchDeleteManyArgs>(args?: SelectSubset<T, BatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Batches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Batches
     * const batch = await prisma.batch.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BatchUpdateManyArgs>(args: SelectSubset<T, BatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Batches and returns the data updated in the database.
     * @param {BatchUpdateManyAndReturnArgs} args - Arguments to update many Batches.
     * @example
     * // Update many Batches
     * const batch = await prisma.batch.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Batches and only return the `id`
     * const batchWithIdOnly = await prisma.batch.updateManyAndReturn({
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
    updateManyAndReturn<T extends BatchUpdateManyAndReturnArgs>(args: SelectSubset<T, BatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Batch.
     * @param {BatchUpsertArgs} args - Arguments to update or create a Batch.
     * @example
     * // Update or create a Batch
     * const batch = await prisma.batch.upsert({
     *   create: {
     *     // ... data to create a Batch
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Batch we want to update
     *   }
     * })
     */
    upsert<T extends BatchUpsertArgs>(args: SelectSubset<T, BatchUpsertArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Batches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchCountArgs} args - Arguments to filter Batches to count.
     * @example
     * // Count the number of Batches
     * const count = await prisma.batch.count({
     *   where: {
     *     // ... the filter for the Batches we want to count
     *   }
     * })
    **/
    count<T extends BatchCountArgs>(
      args?: Subset<T, BatchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BatchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Batch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BatchAggregateArgs>(args: Subset<T, BatchAggregateArgs>): Prisma.PrismaPromise<GetBatchAggregateType<T>>

    /**
     * Group by Batch.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BatchGroupByArgs} args - Group by arguments.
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
      T extends BatchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BatchGroupByArgs['orderBy'] }
        : { orderBy?: BatchGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Batch model
   */
  readonly fields: BatchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Batch.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BatchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rawMaterial<T extends RawMaterialDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RawMaterialDefaultArgs<ExtArgs>>): Prisma__RawMaterialClient<$Result.GetResult<Prisma.$RawMaterialPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    reports<T extends Batch$reportsArgs<ExtArgs> = {}>(args?: Subset<T, Batch$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    samples<T extends Batch$samplesArgs<ExtArgs> = {}>(args?: Subset<T, Batch$samplesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Batch model
   */
  interface BatchFieldRefs {
    readonly id: FieldRef<"Batch", 'Int'>
    readonly productionDate: FieldRef<"Batch", 'DateTime'>
    readonly createdAt: FieldRef<"Batch", 'DateTime'>
    readonly rawMaterialId: FieldRef<"Batch", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Batch findUnique
   */
  export type BatchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch findUniqueOrThrow
   */
  export type BatchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch findFirst
   */
  export type BatchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch findFirstOrThrow
   */
  export type BatchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batch to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch findMany
   */
  export type BatchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter, which Batches to fetch.
     */
    where?: BatchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Batches to fetch.
     */
    orderBy?: BatchOrderByWithRelationInput | BatchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Batches.
     */
    cursor?: BatchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Batches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Batches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Batches.
     */
    distinct?: BatchScalarFieldEnum | BatchScalarFieldEnum[]
  }

  /**
   * Batch create
   */
  export type BatchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The data needed to create a Batch.
     */
    data: XOR<BatchCreateInput, BatchUncheckedCreateInput>
  }

  /**
   * Batch createMany
   */
  export type BatchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Batches.
     */
    data: BatchCreateManyInput | BatchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Batch createManyAndReturn
   */
  export type BatchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * The data used to create many Batches.
     */
    data: BatchCreateManyInput | BatchCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Batch update
   */
  export type BatchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The data needed to update a Batch.
     */
    data: XOR<BatchUpdateInput, BatchUncheckedUpdateInput>
    /**
     * Choose, which Batch to update.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch updateMany
   */
  export type BatchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Batches.
     */
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyInput>
    /**
     * Filter which Batches to update
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to update.
     */
    limit?: number
  }

  /**
   * Batch updateManyAndReturn
   */
  export type BatchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * The data used to update Batches.
     */
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyInput>
    /**
     * Filter which Batches to update
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Batch upsert
   */
  export type BatchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * The filter to search for the Batch to update in case it exists.
     */
    where: BatchWhereUniqueInput
    /**
     * In case the Batch found by the `where` argument doesn't exist, create a new Batch with this data.
     */
    create: XOR<BatchCreateInput, BatchUncheckedCreateInput>
    /**
     * In case the Batch was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BatchUpdateInput, BatchUncheckedUpdateInput>
  }

  /**
   * Batch delete
   */
  export type BatchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
    /**
     * Filter which Batch to delete.
     */
    where: BatchWhereUniqueInput
  }

  /**
   * Batch deleteMany
   */
  export type BatchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Batches to delete
     */
    where?: BatchWhereInput
    /**
     * Limit how many Batches to delete.
     */
    limit?: number
  }

  /**
   * Batch.reports
   */
  export type Batch$reportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    where?: ReportWhereInput
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    cursor?: ReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Batch.samples
   */
  export type Batch$samplesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    where?: SampleWhereInput
    orderBy?: SampleOrderByWithRelationInput | SampleOrderByWithRelationInput[]
    cursor?: SampleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SampleScalarFieldEnum | SampleScalarFieldEnum[]
  }

  /**
   * Batch without action
   */
  export type BatchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Batch
     */
    select?: BatchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Batch
     */
    omit?: BatchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BatchInclude<ExtArgs> | null
  }


  /**
   * Model Sample
   */

  export type AggregateSample = {
    _count: SampleCountAggregateOutputType | null
    _avg: SampleAvgAggregateOutputType | null
    _sum: SampleSumAggregateOutputType | null
    _min: SampleMinAggregateOutputType | null
    _max: SampleMaxAggregateOutputType | null
  }

  export type SampleAvgAggregateOutputType = {
    id: number | null
    batchId: number | null
    materialTypeId: number | null
  }

  export type SampleSumAggregateOutputType = {
    id: number | null
    batchId: number | null
    materialTypeId: number | null
  }

  export type SampleMinAggregateOutputType = {
    id: number | null
    batchId: number | null
    materialTypeId: number | null
    name: string | null
    createdAt: Date | null
  }

  export type SampleMaxAggregateOutputType = {
    id: number | null
    batchId: number | null
    materialTypeId: number | null
    name: string | null
    createdAt: Date | null
  }

  export type SampleCountAggregateOutputType = {
    id: number
    batchId: number
    materialTypeId: number
    name: number
    createdAt: number
    _all: number
  }


  export type SampleAvgAggregateInputType = {
    id?: true
    batchId?: true
    materialTypeId?: true
  }

  export type SampleSumAggregateInputType = {
    id?: true
    batchId?: true
    materialTypeId?: true
  }

  export type SampleMinAggregateInputType = {
    id?: true
    batchId?: true
    materialTypeId?: true
    name?: true
    createdAt?: true
  }

  export type SampleMaxAggregateInputType = {
    id?: true
    batchId?: true
    materialTypeId?: true
    name?: true
    createdAt?: true
  }

  export type SampleCountAggregateInputType = {
    id?: true
    batchId?: true
    materialTypeId?: true
    name?: true
    createdAt?: true
    _all?: true
  }

  export type SampleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sample to aggregate.
     */
    where?: SampleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Samples to fetch.
     */
    orderBy?: SampleOrderByWithRelationInput | SampleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SampleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Samples from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Samples.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Samples
    **/
    _count?: true | SampleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SampleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SampleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SampleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SampleMaxAggregateInputType
  }

  export type GetSampleAggregateType<T extends SampleAggregateArgs> = {
        [P in keyof T & keyof AggregateSample]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSample[P]>
      : GetScalarType<T[P], AggregateSample[P]>
  }




  export type SampleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SampleWhereInput
    orderBy?: SampleOrderByWithAggregationInput | SampleOrderByWithAggregationInput[]
    by: SampleScalarFieldEnum[] | SampleScalarFieldEnum
    having?: SampleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SampleCountAggregateInputType | true
    _avg?: SampleAvgAggregateInputType
    _sum?: SampleSumAggregateInputType
    _min?: SampleMinAggregateInputType
    _max?: SampleMaxAggregateInputType
  }

  export type SampleGroupByOutputType = {
    id: number
    batchId: number
    materialTypeId: number
    name: string
    createdAt: Date
    _count: SampleCountAggregateOutputType | null
    _avg: SampleAvgAggregateOutputType | null
    _sum: SampleSumAggregateOutputType | null
    _min: SampleMinAggregateOutputType | null
    _max: SampleMaxAggregateOutputType | null
  }

  type GetSampleGroupByPayload<T extends SampleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SampleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SampleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SampleGroupByOutputType[P]>
            : GetScalarType<T[P], SampleGroupByOutputType[P]>
        }
      >
    >


  export type SampleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batchId?: boolean
    materialTypeId?: boolean
    name?: boolean
    createdAt?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
    tests?: boolean | Sample$testsArgs<ExtArgs>
    _count?: boolean | SampleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sample"]>

  export type SampleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batchId?: boolean
    materialTypeId?: boolean
    name?: boolean
    createdAt?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sample"]>

  export type SampleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batchId?: boolean
    materialTypeId?: boolean
    name?: boolean
    createdAt?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sample"]>

  export type SampleSelectScalar = {
    id?: boolean
    batchId?: boolean
    materialTypeId?: boolean
    name?: boolean
    createdAt?: boolean
  }

  export type SampleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "batchId" | "materialTypeId" | "name" | "createdAt", ExtArgs["result"]["sample"]>
  export type SampleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
    tests?: boolean | Sample$testsArgs<ExtArgs>
    _count?: boolean | SampleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SampleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }
  export type SampleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
    materialType?: boolean | MaterialTypeDefaultArgs<ExtArgs>
  }

  export type $SamplePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Sample"
    objects: {
      batch: Prisma.$BatchPayload<ExtArgs>
      materialType: Prisma.$MaterialTypePayload<ExtArgs>
      tests: Prisma.$TestPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      batchId: number
      materialTypeId: number
      name: string
      createdAt: Date
    }, ExtArgs["result"]["sample"]>
    composites: {}
  }

  type SampleGetPayload<S extends boolean | null | undefined | SampleDefaultArgs> = $Result.GetResult<Prisma.$SamplePayload, S>

  type SampleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SampleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SampleCountAggregateInputType | true
    }

  export interface SampleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Sample'], meta: { name: 'Sample' } }
    /**
     * Find zero or one Sample that matches the filter.
     * @param {SampleFindUniqueArgs} args - Arguments to find a Sample
     * @example
     * // Get one Sample
     * const sample = await prisma.sample.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SampleFindUniqueArgs>(args: SelectSubset<T, SampleFindUniqueArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Sample that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SampleFindUniqueOrThrowArgs} args - Arguments to find a Sample
     * @example
     * // Get one Sample
     * const sample = await prisma.sample.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SampleFindUniqueOrThrowArgs>(args: SelectSubset<T, SampleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sample that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SampleFindFirstArgs} args - Arguments to find a Sample
     * @example
     * // Get one Sample
     * const sample = await prisma.sample.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SampleFindFirstArgs>(args?: SelectSubset<T, SampleFindFirstArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sample that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SampleFindFirstOrThrowArgs} args - Arguments to find a Sample
     * @example
     * // Get one Sample
     * const sample = await prisma.sample.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SampleFindFirstOrThrowArgs>(args?: SelectSubset<T, SampleFindFirstOrThrowArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Samples that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SampleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Samples
     * const samples = await prisma.sample.findMany()
     * 
     * // Get first 10 Samples
     * const samples = await prisma.sample.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sampleWithIdOnly = await prisma.sample.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SampleFindManyArgs>(args?: SelectSubset<T, SampleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Sample.
     * @param {SampleCreateArgs} args - Arguments to create a Sample.
     * @example
     * // Create one Sample
     * const Sample = await prisma.sample.create({
     *   data: {
     *     // ... data to create a Sample
     *   }
     * })
     * 
     */
    create<T extends SampleCreateArgs>(args: SelectSubset<T, SampleCreateArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Samples.
     * @param {SampleCreateManyArgs} args - Arguments to create many Samples.
     * @example
     * // Create many Samples
     * const sample = await prisma.sample.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SampleCreateManyArgs>(args?: SelectSubset<T, SampleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Samples and returns the data saved in the database.
     * @param {SampleCreateManyAndReturnArgs} args - Arguments to create many Samples.
     * @example
     * // Create many Samples
     * const sample = await prisma.sample.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Samples and only return the `id`
     * const sampleWithIdOnly = await prisma.sample.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SampleCreateManyAndReturnArgs>(args?: SelectSubset<T, SampleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Sample.
     * @param {SampleDeleteArgs} args - Arguments to delete one Sample.
     * @example
     * // Delete one Sample
     * const Sample = await prisma.sample.delete({
     *   where: {
     *     // ... filter to delete one Sample
     *   }
     * })
     * 
     */
    delete<T extends SampleDeleteArgs>(args: SelectSubset<T, SampleDeleteArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Sample.
     * @param {SampleUpdateArgs} args - Arguments to update one Sample.
     * @example
     * // Update one Sample
     * const sample = await prisma.sample.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SampleUpdateArgs>(args: SelectSubset<T, SampleUpdateArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Samples.
     * @param {SampleDeleteManyArgs} args - Arguments to filter Samples to delete.
     * @example
     * // Delete a few Samples
     * const { count } = await prisma.sample.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SampleDeleteManyArgs>(args?: SelectSubset<T, SampleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Samples.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SampleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Samples
     * const sample = await prisma.sample.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SampleUpdateManyArgs>(args: SelectSubset<T, SampleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Samples and returns the data updated in the database.
     * @param {SampleUpdateManyAndReturnArgs} args - Arguments to update many Samples.
     * @example
     * // Update many Samples
     * const sample = await prisma.sample.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Samples and only return the `id`
     * const sampleWithIdOnly = await prisma.sample.updateManyAndReturn({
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
    updateManyAndReturn<T extends SampleUpdateManyAndReturnArgs>(args: SelectSubset<T, SampleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Sample.
     * @param {SampleUpsertArgs} args - Arguments to update or create a Sample.
     * @example
     * // Update or create a Sample
     * const sample = await prisma.sample.upsert({
     *   create: {
     *     // ... data to create a Sample
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Sample we want to update
     *   }
     * })
     */
    upsert<T extends SampleUpsertArgs>(args: SelectSubset<T, SampleUpsertArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Samples.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SampleCountArgs} args - Arguments to filter Samples to count.
     * @example
     * // Count the number of Samples
     * const count = await prisma.sample.count({
     *   where: {
     *     // ... the filter for the Samples we want to count
     *   }
     * })
    **/
    count<T extends SampleCountArgs>(
      args?: Subset<T, SampleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SampleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Sample.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SampleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SampleAggregateArgs>(args: Subset<T, SampleAggregateArgs>): Prisma.PrismaPromise<GetSampleAggregateType<T>>

    /**
     * Group by Sample.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SampleGroupByArgs} args - Group by arguments.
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
      T extends SampleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SampleGroupByArgs['orderBy'] }
        : { orderBy?: SampleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SampleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSampleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Sample model
   */
  readonly fields: SampleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Sample.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SampleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batch<T extends BatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BatchDefaultArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    materialType<T extends MaterialTypeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MaterialTypeDefaultArgs<ExtArgs>>): Prisma__MaterialTypeClient<$Result.GetResult<Prisma.$MaterialTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tests<T extends Sample$testsArgs<ExtArgs> = {}>(args?: Subset<T, Sample$testsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Sample model
   */
  interface SampleFieldRefs {
    readonly id: FieldRef<"Sample", 'Int'>
    readonly batchId: FieldRef<"Sample", 'Int'>
    readonly materialTypeId: FieldRef<"Sample", 'Int'>
    readonly name: FieldRef<"Sample", 'String'>
    readonly createdAt: FieldRef<"Sample", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Sample findUnique
   */
  export type SampleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * Filter, which Sample to fetch.
     */
    where: SampleWhereUniqueInput
  }

  /**
   * Sample findUniqueOrThrow
   */
  export type SampleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * Filter, which Sample to fetch.
     */
    where: SampleWhereUniqueInput
  }

  /**
   * Sample findFirst
   */
  export type SampleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * Filter, which Sample to fetch.
     */
    where?: SampleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Samples to fetch.
     */
    orderBy?: SampleOrderByWithRelationInput | SampleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Samples.
     */
    cursor?: SampleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Samples from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Samples.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Samples.
     */
    distinct?: SampleScalarFieldEnum | SampleScalarFieldEnum[]
  }

  /**
   * Sample findFirstOrThrow
   */
  export type SampleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * Filter, which Sample to fetch.
     */
    where?: SampleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Samples to fetch.
     */
    orderBy?: SampleOrderByWithRelationInput | SampleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Samples.
     */
    cursor?: SampleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Samples from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Samples.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Samples.
     */
    distinct?: SampleScalarFieldEnum | SampleScalarFieldEnum[]
  }

  /**
   * Sample findMany
   */
  export type SampleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * Filter, which Samples to fetch.
     */
    where?: SampleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Samples to fetch.
     */
    orderBy?: SampleOrderByWithRelationInput | SampleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Samples.
     */
    cursor?: SampleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Samples from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Samples.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Samples.
     */
    distinct?: SampleScalarFieldEnum | SampleScalarFieldEnum[]
  }

  /**
   * Sample create
   */
  export type SampleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * The data needed to create a Sample.
     */
    data: XOR<SampleCreateInput, SampleUncheckedCreateInput>
  }

  /**
   * Sample createMany
   */
  export type SampleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Samples.
     */
    data: SampleCreateManyInput | SampleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Sample createManyAndReturn
   */
  export type SampleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * The data used to create many Samples.
     */
    data: SampleCreateManyInput | SampleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Sample update
   */
  export type SampleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * The data needed to update a Sample.
     */
    data: XOR<SampleUpdateInput, SampleUncheckedUpdateInput>
    /**
     * Choose, which Sample to update.
     */
    where: SampleWhereUniqueInput
  }

  /**
   * Sample updateMany
   */
  export type SampleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Samples.
     */
    data: XOR<SampleUpdateManyMutationInput, SampleUncheckedUpdateManyInput>
    /**
     * Filter which Samples to update
     */
    where?: SampleWhereInput
    /**
     * Limit how many Samples to update.
     */
    limit?: number
  }

  /**
   * Sample updateManyAndReturn
   */
  export type SampleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * The data used to update Samples.
     */
    data: XOR<SampleUpdateManyMutationInput, SampleUncheckedUpdateManyInput>
    /**
     * Filter which Samples to update
     */
    where?: SampleWhereInput
    /**
     * Limit how many Samples to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Sample upsert
   */
  export type SampleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * The filter to search for the Sample to update in case it exists.
     */
    where: SampleWhereUniqueInput
    /**
     * In case the Sample found by the `where` argument doesn't exist, create a new Sample with this data.
     */
    create: XOR<SampleCreateInput, SampleUncheckedCreateInput>
    /**
     * In case the Sample was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SampleUpdateInput, SampleUncheckedUpdateInput>
  }

  /**
   * Sample delete
   */
  export type SampleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
    /**
     * Filter which Sample to delete.
     */
    where: SampleWhereUniqueInput
  }

  /**
   * Sample deleteMany
   */
  export type SampleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Samples to delete
     */
    where?: SampleWhereInput
    /**
     * Limit how many Samples to delete.
     */
    limit?: number
  }

  /**
   * Sample.tests
   */
  export type Sample$testsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    where?: TestWhereInput
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    cursor?: TestWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * Sample without action
   */
  export type SampleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Sample
     */
    select?: SampleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Sample
     */
    omit?: SampleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SampleInclude<ExtArgs> | null
  }


  /**
   * Model Test
   */

  export type AggregateTest = {
    _count: TestCountAggregateOutputType | null
    _avg: TestAvgAggregateOutputType | null
    _sum: TestSumAggregateOutputType | null
    _min: TestMinAggregateOutputType | null
    _max: TestMaxAggregateOutputType | null
  }

  export type TestAvgAggregateOutputType = {
    id: number | null
    sampleId: number | null
    testTypeId: number | null
  }

  export type TestSumAggregateOutputType = {
    id: number | null
    sampleId: number | null
    testTypeId: number | null
  }

  export type TestMinAggregateOutputType = {
    id: number | null
    createdAt: Date | null
    sampleId: number | null
    testTypeId: number | null
  }

  export type TestMaxAggregateOutputType = {
    id: number | null
    createdAt: Date | null
    sampleId: number | null
    testTypeId: number | null
  }

  export type TestCountAggregateOutputType = {
    id: number
    createdAt: number
    sampleId: number
    testTypeId: number
    _all: number
  }


  export type TestAvgAggregateInputType = {
    id?: true
    sampleId?: true
    testTypeId?: true
  }

  export type TestSumAggregateInputType = {
    id?: true
    sampleId?: true
    testTypeId?: true
  }

  export type TestMinAggregateInputType = {
    id?: true
    createdAt?: true
    sampleId?: true
    testTypeId?: true
  }

  export type TestMaxAggregateInputType = {
    id?: true
    createdAt?: true
    sampleId?: true
    testTypeId?: true
  }

  export type TestCountAggregateInputType = {
    id?: true
    createdAt?: true
    sampleId?: true
    testTypeId?: true
    _all?: true
  }

  export type TestAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Test to aggregate.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tests
    **/
    _count?: true | TestCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TestAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TestSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TestMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TestMaxAggregateInputType
  }

  export type GetTestAggregateType<T extends TestAggregateArgs> = {
        [P in keyof T & keyof AggregateTest]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTest[P]>
      : GetScalarType<T[P], AggregateTest[P]>
  }




  export type TestGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestWhereInput
    orderBy?: TestOrderByWithAggregationInput | TestOrderByWithAggregationInput[]
    by: TestScalarFieldEnum[] | TestScalarFieldEnum
    having?: TestScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TestCountAggregateInputType | true
    _avg?: TestAvgAggregateInputType
    _sum?: TestSumAggregateInputType
    _min?: TestMinAggregateInputType
    _max?: TestMaxAggregateInputType
  }

  export type TestGroupByOutputType = {
    id: number
    createdAt: Date
    sampleId: number
    testTypeId: number
    _count: TestCountAggregateOutputType | null
    _avg: TestAvgAggregateOutputType | null
    _sum: TestSumAggregateOutputType | null
    _min: TestMinAggregateOutputType | null
    _max: TestMaxAggregateOutputType | null
  }

  type GetTestGroupByPayload<T extends TestGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TestGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TestGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TestGroupByOutputType[P]>
            : GetScalarType<T[P], TestGroupByOutputType[P]>
        }
      >
    >


  export type TestSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    sampleId?: boolean
    testTypeId?: boolean
    alerts?: boolean | Test$alertsArgs<ExtArgs>
    sample?: boolean | SampleDefaultArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    results?: boolean | Test$resultsArgs<ExtArgs>
    _count?: boolean | TestCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["test"]>

  export type TestSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    sampleId?: boolean
    testTypeId?: boolean
    sample?: boolean | SampleDefaultArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["test"]>

  export type TestSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    sampleId?: boolean
    testTypeId?: boolean
    sample?: boolean | SampleDefaultArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["test"]>

  export type TestSelectScalar = {
    id?: boolean
    createdAt?: boolean
    sampleId?: boolean
    testTypeId?: boolean
  }

  export type TestOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt" | "sampleId" | "testTypeId", ExtArgs["result"]["test"]>
  export type TestInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    alerts?: boolean | Test$alertsArgs<ExtArgs>
    sample?: boolean | SampleDefaultArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
    results?: boolean | Test$resultsArgs<ExtArgs>
    _count?: boolean | TestCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TestIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sample?: boolean | SampleDefaultArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
  }
  export type TestIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sample?: boolean | SampleDefaultArgs<ExtArgs>
    testType?: boolean | TestTypeDefaultArgs<ExtArgs>
  }

  export type $TestPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Test"
    objects: {
      alerts: Prisma.$AlertPayload<ExtArgs>[]
      sample: Prisma.$SamplePayload<ExtArgs>
      testType: Prisma.$TestTypePayload<ExtArgs>
      results: Prisma.$TestResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      createdAt: Date
      sampleId: number
      testTypeId: number
    }, ExtArgs["result"]["test"]>
    composites: {}
  }

  type TestGetPayload<S extends boolean | null | undefined | TestDefaultArgs> = $Result.GetResult<Prisma.$TestPayload, S>

  type TestCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TestCountAggregateInputType | true
    }

  export interface TestDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Test'], meta: { name: 'Test' } }
    /**
     * Find zero or one Test that matches the filter.
     * @param {TestFindUniqueArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TestFindUniqueArgs>(args: SelectSubset<T, TestFindUniqueArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Test that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TestFindUniqueOrThrowArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TestFindUniqueOrThrowArgs>(args: SelectSubset<T, TestFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Test that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestFindFirstArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TestFindFirstArgs>(args?: SelectSubset<T, TestFindFirstArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Test that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestFindFirstOrThrowArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TestFindFirstOrThrowArgs>(args?: SelectSubset<T, TestFindFirstOrThrowArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tests that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tests
     * const tests = await prisma.test.findMany()
     * 
     * // Get first 10 Tests
     * const tests = await prisma.test.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const testWithIdOnly = await prisma.test.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TestFindManyArgs>(args?: SelectSubset<T, TestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Test.
     * @param {TestCreateArgs} args - Arguments to create a Test.
     * @example
     * // Create one Test
     * const Test = await prisma.test.create({
     *   data: {
     *     // ... data to create a Test
     *   }
     * })
     * 
     */
    create<T extends TestCreateArgs>(args: SelectSubset<T, TestCreateArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tests.
     * @param {TestCreateManyArgs} args - Arguments to create many Tests.
     * @example
     * // Create many Tests
     * const test = await prisma.test.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TestCreateManyArgs>(args?: SelectSubset<T, TestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tests and returns the data saved in the database.
     * @param {TestCreateManyAndReturnArgs} args - Arguments to create many Tests.
     * @example
     * // Create many Tests
     * const test = await prisma.test.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tests and only return the `id`
     * const testWithIdOnly = await prisma.test.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TestCreateManyAndReturnArgs>(args?: SelectSubset<T, TestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Test.
     * @param {TestDeleteArgs} args - Arguments to delete one Test.
     * @example
     * // Delete one Test
     * const Test = await prisma.test.delete({
     *   where: {
     *     // ... filter to delete one Test
     *   }
     * })
     * 
     */
    delete<T extends TestDeleteArgs>(args: SelectSubset<T, TestDeleteArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Test.
     * @param {TestUpdateArgs} args - Arguments to update one Test.
     * @example
     * // Update one Test
     * const test = await prisma.test.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TestUpdateArgs>(args: SelectSubset<T, TestUpdateArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tests.
     * @param {TestDeleteManyArgs} args - Arguments to filter Tests to delete.
     * @example
     * // Delete a few Tests
     * const { count } = await prisma.test.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TestDeleteManyArgs>(args?: SelectSubset<T, TestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tests
     * const test = await prisma.test.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TestUpdateManyArgs>(args: SelectSubset<T, TestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tests and returns the data updated in the database.
     * @param {TestUpdateManyAndReturnArgs} args - Arguments to update many Tests.
     * @example
     * // Update many Tests
     * const test = await prisma.test.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tests and only return the `id`
     * const testWithIdOnly = await prisma.test.updateManyAndReturn({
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
    updateManyAndReturn<T extends TestUpdateManyAndReturnArgs>(args: SelectSubset<T, TestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Test.
     * @param {TestUpsertArgs} args - Arguments to update or create a Test.
     * @example
     * // Update or create a Test
     * const test = await prisma.test.upsert({
     *   create: {
     *     // ... data to create a Test
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Test we want to update
     *   }
     * })
     */
    upsert<T extends TestUpsertArgs>(args: SelectSubset<T, TestUpsertArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestCountArgs} args - Arguments to filter Tests to count.
     * @example
     * // Count the number of Tests
     * const count = await prisma.test.count({
     *   where: {
     *     // ... the filter for the Tests we want to count
     *   }
     * })
    **/
    count<T extends TestCountArgs>(
      args?: Subset<T, TestCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TestCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Test.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TestAggregateArgs>(args: Subset<T, TestAggregateArgs>): Prisma.PrismaPromise<GetTestAggregateType<T>>

    /**
     * Group by Test.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestGroupByArgs} args - Group by arguments.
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
      T extends TestGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TestGroupByArgs['orderBy'] }
        : { orderBy?: TestGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Test model
   */
  readonly fields: TestFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Test.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TestClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    alerts<T extends Test$alertsArgs<ExtArgs> = {}>(args?: Subset<T, Test$alertsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    sample<T extends SampleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SampleDefaultArgs<ExtArgs>>): Prisma__SampleClient<$Result.GetResult<Prisma.$SamplePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    testType<T extends TestTypeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TestTypeDefaultArgs<ExtArgs>>): Prisma__TestTypeClient<$Result.GetResult<Prisma.$TestTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    results<T extends Test$resultsArgs<ExtArgs> = {}>(args?: Subset<T, Test$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Test model
   */
  interface TestFieldRefs {
    readonly id: FieldRef<"Test", 'Int'>
    readonly createdAt: FieldRef<"Test", 'DateTime'>
    readonly sampleId: FieldRef<"Test", 'Int'>
    readonly testTypeId: FieldRef<"Test", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Test findUnique
   */
  export type TestFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test findUniqueOrThrow
   */
  export type TestFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test findFirst
   */
  export type TestFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tests.
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tests.
     */
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * Test findFirstOrThrow
   */
  export type TestFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tests.
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tests.
     */
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * Test findMany
   */
  export type TestFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * Filter, which Tests to fetch.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tests.
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tests.
     */
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * Test create
   */
  export type TestCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * The data needed to create a Test.
     */
    data: XOR<TestCreateInput, TestUncheckedCreateInput>
  }

  /**
   * Test createMany
   */
  export type TestCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tests.
     */
    data: TestCreateManyInput | TestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Test createManyAndReturn
   */
  export type TestCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * The data used to create many Tests.
     */
    data: TestCreateManyInput | TestCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Test update
   */
  export type TestUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * The data needed to update a Test.
     */
    data: XOR<TestUpdateInput, TestUncheckedUpdateInput>
    /**
     * Choose, which Test to update.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test updateMany
   */
  export type TestUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tests.
     */
    data: XOR<TestUpdateManyMutationInput, TestUncheckedUpdateManyInput>
    /**
     * Filter which Tests to update
     */
    where?: TestWhereInput
    /**
     * Limit how many Tests to update.
     */
    limit?: number
  }

  /**
   * Test updateManyAndReturn
   */
  export type TestUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * The data used to update Tests.
     */
    data: XOR<TestUpdateManyMutationInput, TestUncheckedUpdateManyInput>
    /**
     * Filter which Tests to update
     */
    where?: TestWhereInput
    /**
     * Limit how many Tests to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Test upsert
   */
  export type TestUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * The filter to search for the Test to update in case it exists.
     */
    where: TestWhereUniqueInput
    /**
     * In case the Test found by the `where` argument doesn't exist, create a new Test with this data.
     */
    create: XOR<TestCreateInput, TestUncheckedCreateInput>
    /**
     * In case the Test was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TestUpdateInput, TestUncheckedUpdateInput>
  }

  /**
   * Test delete
   */
  export type TestDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
    /**
     * Filter which Test to delete.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test deleteMany
   */
  export type TestDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tests to delete
     */
    where?: TestWhereInput
    /**
     * Limit how many Tests to delete.
     */
    limit?: number
  }

  /**
   * Test.alerts
   */
  export type Test$alertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    cursor?: AlertWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Test.results
   */
  export type Test$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    where?: TestResultWhereInput
    orderBy?: TestResultOrderByWithRelationInput | TestResultOrderByWithRelationInput[]
    cursor?: TestResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TestResultScalarFieldEnum | TestResultScalarFieldEnum[]
  }

  /**
   * Test without action
   */
  export type TestDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestInclude<ExtArgs> | null
  }


  /**
   * Model TestResult
   */

  export type AggregateTestResult = {
    _count: TestResultCountAggregateOutputType | null
    _avg: TestResultAvgAggregateOutputType | null
    _sum: TestResultSumAggregateOutputType | null
    _min: TestResultMinAggregateOutputType | null
    _max: TestResultMaxAggregateOutputType | null
  }

  export type TestResultAvgAggregateOutputType = {
    id: number | null
    testId: number | null
    parameterId: number | null
    value: number | null
  }

  export type TestResultSumAggregateOutputType = {
    id: number | null
    testId: number | null
    parameterId: number | null
    value: number | null
  }

  export type TestResultMinAggregateOutputType = {
    id: number | null
    testId: number | null
    parameterId: number | null
    value: number | null
    isPassed: boolean | null
    createdAt: Date | null
  }

  export type TestResultMaxAggregateOutputType = {
    id: number | null
    testId: number | null
    parameterId: number | null
    value: number | null
    isPassed: boolean | null
    createdAt: Date | null
  }

  export type TestResultCountAggregateOutputType = {
    id: number
    testId: number
    parameterId: number
    value: number
    isPassed: number
    createdAt: number
    _all: number
  }


  export type TestResultAvgAggregateInputType = {
    id?: true
    testId?: true
    parameterId?: true
    value?: true
  }

  export type TestResultSumAggregateInputType = {
    id?: true
    testId?: true
    parameterId?: true
    value?: true
  }

  export type TestResultMinAggregateInputType = {
    id?: true
    testId?: true
    parameterId?: true
    value?: true
    isPassed?: true
    createdAt?: true
  }

  export type TestResultMaxAggregateInputType = {
    id?: true
    testId?: true
    parameterId?: true
    value?: true
    isPassed?: true
    createdAt?: true
  }

  export type TestResultCountAggregateInputType = {
    id?: true
    testId?: true
    parameterId?: true
    value?: true
    isPassed?: true
    createdAt?: true
    _all?: true
  }

  export type TestResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TestResult to aggregate.
     */
    where?: TestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestResults to fetch.
     */
    orderBy?: TestResultOrderByWithRelationInput | TestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TestResults
    **/
    _count?: true | TestResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TestResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TestResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TestResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TestResultMaxAggregateInputType
  }

  export type GetTestResultAggregateType<T extends TestResultAggregateArgs> = {
        [P in keyof T & keyof AggregateTestResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTestResult[P]>
      : GetScalarType<T[P], AggregateTestResult[P]>
  }




  export type TestResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestResultWhereInput
    orderBy?: TestResultOrderByWithAggregationInput | TestResultOrderByWithAggregationInput[]
    by: TestResultScalarFieldEnum[] | TestResultScalarFieldEnum
    having?: TestResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TestResultCountAggregateInputType | true
    _avg?: TestResultAvgAggregateInputType
    _sum?: TestResultSumAggregateInputType
    _min?: TestResultMinAggregateInputType
    _max?: TestResultMaxAggregateInputType
  }

  export type TestResultGroupByOutputType = {
    id: number
    testId: number
    parameterId: number
    value: number
    isPassed: boolean
    createdAt: Date
    _count: TestResultCountAggregateOutputType | null
    _avg: TestResultAvgAggregateOutputType | null
    _sum: TestResultSumAggregateOutputType | null
    _min: TestResultMinAggregateOutputType | null
    _max: TestResultMaxAggregateOutputType | null
  }

  type GetTestResultGroupByPayload<T extends TestResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TestResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TestResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TestResultGroupByOutputType[P]>
            : GetScalarType<T[P], TestResultGroupByOutputType[P]>
        }
      >
    >


  export type TestResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testId?: boolean
    parameterId?: boolean
    value?: boolean
    isPassed?: boolean
    createdAt?: boolean
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testResult"]>

  export type TestResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testId?: boolean
    parameterId?: boolean
    value?: boolean
    isPassed?: boolean
    createdAt?: boolean
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testResult"]>

  export type TestResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testId?: boolean
    parameterId?: boolean
    value?: boolean
    isPassed?: boolean
    createdAt?: boolean
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["testResult"]>

  export type TestResultSelectScalar = {
    id?: boolean
    testId?: boolean
    parameterId?: boolean
    value?: boolean
    isPassed?: boolean
    createdAt?: boolean
  }

  export type TestResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "testId" | "parameterId" | "value" | "isPassed" | "createdAt", ExtArgs["result"]["testResult"]>
  export type TestResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }
  export type TestResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }
  export type TestResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parameter?: boolean | TestParameterDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }

  export type $TestResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TestResult"
    objects: {
      parameter: Prisma.$TestParameterPayload<ExtArgs>
      test: Prisma.$TestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      testId: number
      parameterId: number
      value: number
      isPassed: boolean
      createdAt: Date
    }, ExtArgs["result"]["testResult"]>
    composites: {}
  }

  type TestResultGetPayload<S extends boolean | null | undefined | TestResultDefaultArgs> = $Result.GetResult<Prisma.$TestResultPayload, S>

  type TestResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TestResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TestResultCountAggregateInputType | true
    }

  export interface TestResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TestResult'], meta: { name: 'TestResult' } }
    /**
     * Find zero or one TestResult that matches the filter.
     * @param {TestResultFindUniqueArgs} args - Arguments to find a TestResult
     * @example
     * // Get one TestResult
     * const testResult = await prisma.testResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TestResultFindUniqueArgs>(args: SelectSubset<T, TestResultFindUniqueArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TestResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TestResultFindUniqueOrThrowArgs} args - Arguments to find a TestResult
     * @example
     * // Get one TestResult
     * const testResult = await prisma.testResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TestResultFindUniqueOrThrowArgs>(args: SelectSubset<T, TestResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TestResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestResultFindFirstArgs} args - Arguments to find a TestResult
     * @example
     * // Get one TestResult
     * const testResult = await prisma.testResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TestResultFindFirstArgs>(args?: SelectSubset<T, TestResultFindFirstArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TestResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestResultFindFirstOrThrowArgs} args - Arguments to find a TestResult
     * @example
     * // Get one TestResult
     * const testResult = await prisma.testResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TestResultFindFirstOrThrowArgs>(args?: SelectSubset<T, TestResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TestResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TestResults
     * const testResults = await prisma.testResult.findMany()
     * 
     * // Get first 10 TestResults
     * const testResults = await prisma.testResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const testResultWithIdOnly = await prisma.testResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TestResultFindManyArgs>(args?: SelectSubset<T, TestResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TestResult.
     * @param {TestResultCreateArgs} args - Arguments to create a TestResult.
     * @example
     * // Create one TestResult
     * const TestResult = await prisma.testResult.create({
     *   data: {
     *     // ... data to create a TestResult
     *   }
     * })
     * 
     */
    create<T extends TestResultCreateArgs>(args: SelectSubset<T, TestResultCreateArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TestResults.
     * @param {TestResultCreateManyArgs} args - Arguments to create many TestResults.
     * @example
     * // Create many TestResults
     * const testResult = await prisma.testResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TestResultCreateManyArgs>(args?: SelectSubset<T, TestResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TestResults and returns the data saved in the database.
     * @param {TestResultCreateManyAndReturnArgs} args - Arguments to create many TestResults.
     * @example
     * // Create many TestResults
     * const testResult = await prisma.testResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TestResults and only return the `id`
     * const testResultWithIdOnly = await prisma.testResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TestResultCreateManyAndReturnArgs>(args?: SelectSubset<T, TestResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TestResult.
     * @param {TestResultDeleteArgs} args - Arguments to delete one TestResult.
     * @example
     * // Delete one TestResult
     * const TestResult = await prisma.testResult.delete({
     *   where: {
     *     // ... filter to delete one TestResult
     *   }
     * })
     * 
     */
    delete<T extends TestResultDeleteArgs>(args: SelectSubset<T, TestResultDeleteArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TestResult.
     * @param {TestResultUpdateArgs} args - Arguments to update one TestResult.
     * @example
     * // Update one TestResult
     * const testResult = await prisma.testResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TestResultUpdateArgs>(args: SelectSubset<T, TestResultUpdateArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TestResults.
     * @param {TestResultDeleteManyArgs} args - Arguments to filter TestResults to delete.
     * @example
     * // Delete a few TestResults
     * const { count } = await prisma.testResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TestResultDeleteManyArgs>(args?: SelectSubset<T, TestResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TestResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TestResults
     * const testResult = await prisma.testResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TestResultUpdateManyArgs>(args: SelectSubset<T, TestResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TestResults and returns the data updated in the database.
     * @param {TestResultUpdateManyAndReturnArgs} args - Arguments to update many TestResults.
     * @example
     * // Update many TestResults
     * const testResult = await prisma.testResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TestResults and only return the `id`
     * const testResultWithIdOnly = await prisma.testResult.updateManyAndReturn({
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
    updateManyAndReturn<T extends TestResultUpdateManyAndReturnArgs>(args: SelectSubset<T, TestResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TestResult.
     * @param {TestResultUpsertArgs} args - Arguments to update or create a TestResult.
     * @example
     * // Update or create a TestResult
     * const testResult = await prisma.testResult.upsert({
     *   create: {
     *     // ... data to create a TestResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TestResult we want to update
     *   }
     * })
     */
    upsert<T extends TestResultUpsertArgs>(args: SelectSubset<T, TestResultUpsertArgs<ExtArgs>>): Prisma__TestResultClient<$Result.GetResult<Prisma.$TestResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TestResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestResultCountArgs} args - Arguments to filter TestResults to count.
     * @example
     * // Count the number of TestResults
     * const count = await prisma.testResult.count({
     *   where: {
     *     // ... the filter for the TestResults we want to count
     *   }
     * })
    **/
    count<T extends TestResultCountArgs>(
      args?: Subset<T, TestResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TestResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TestResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TestResultAggregateArgs>(args: Subset<T, TestResultAggregateArgs>): Prisma.PrismaPromise<GetTestResultAggregateType<T>>

    /**
     * Group by TestResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestResultGroupByArgs} args - Group by arguments.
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
      T extends TestResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TestResultGroupByArgs['orderBy'] }
        : { orderBy?: TestResultGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TestResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTestResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TestResult model
   */
  readonly fields: TestResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TestResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TestResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    parameter<T extends TestParameterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TestParameterDefaultArgs<ExtArgs>>): Prisma__TestParameterClient<$Result.GetResult<Prisma.$TestParameterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    test<T extends TestDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TestDefaultArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the TestResult model
   */
  interface TestResultFieldRefs {
    readonly id: FieldRef<"TestResult", 'Int'>
    readonly testId: FieldRef<"TestResult", 'Int'>
    readonly parameterId: FieldRef<"TestResult", 'Int'>
    readonly value: FieldRef<"TestResult", 'Float'>
    readonly isPassed: FieldRef<"TestResult", 'Boolean'>
    readonly createdAt: FieldRef<"TestResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TestResult findUnique
   */
  export type TestResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * Filter, which TestResult to fetch.
     */
    where: TestResultWhereUniqueInput
  }

  /**
   * TestResult findUniqueOrThrow
   */
  export type TestResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * Filter, which TestResult to fetch.
     */
    where: TestResultWhereUniqueInput
  }

  /**
   * TestResult findFirst
   */
  export type TestResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * Filter, which TestResult to fetch.
     */
    where?: TestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestResults to fetch.
     */
    orderBy?: TestResultOrderByWithRelationInput | TestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TestResults.
     */
    cursor?: TestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestResults.
     */
    distinct?: TestResultScalarFieldEnum | TestResultScalarFieldEnum[]
  }

  /**
   * TestResult findFirstOrThrow
   */
  export type TestResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * Filter, which TestResult to fetch.
     */
    where?: TestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestResults to fetch.
     */
    orderBy?: TestResultOrderByWithRelationInput | TestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TestResults.
     */
    cursor?: TestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestResults.
     */
    distinct?: TestResultScalarFieldEnum | TestResultScalarFieldEnum[]
  }

  /**
   * TestResult findMany
   */
  export type TestResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * Filter, which TestResults to fetch.
     */
    where?: TestResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TestResults to fetch.
     */
    orderBy?: TestResultOrderByWithRelationInput | TestResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TestResults.
     */
    cursor?: TestResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TestResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TestResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TestResults.
     */
    distinct?: TestResultScalarFieldEnum | TestResultScalarFieldEnum[]
  }

  /**
   * TestResult create
   */
  export type TestResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * The data needed to create a TestResult.
     */
    data: XOR<TestResultCreateInput, TestResultUncheckedCreateInput>
  }

  /**
   * TestResult createMany
   */
  export type TestResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TestResults.
     */
    data: TestResultCreateManyInput | TestResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TestResult createManyAndReturn
   */
  export type TestResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * The data used to create many TestResults.
     */
    data: TestResultCreateManyInput | TestResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TestResult update
   */
  export type TestResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * The data needed to update a TestResult.
     */
    data: XOR<TestResultUpdateInput, TestResultUncheckedUpdateInput>
    /**
     * Choose, which TestResult to update.
     */
    where: TestResultWhereUniqueInput
  }

  /**
   * TestResult updateMany
   */
  export type TestResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TestResults.
     */
    data: XOR<TestResultUpdateManyMutationInput, TestResultUncheckedUpdateManyInput>
    /**
     * Filter which TestResults to update
     */
    where?: TestResultWhereInput
    /**
     * Limit how many TestResults to update.
     */
    limit?: number
  }

  /**
   * TestResult updateManyAndReturn
   */
  export type TestResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * The data used to update TestResults.
     */
    data: XOR<TestResultUpdateManyMutationInput, TestResultUncheckedUpdateManyInput>
    /**
     * Filter which TestResults to update
     */
    where?: TestResultWhereInput
    /**
     * Limit how many TestResults to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TestResult upsert
   */
  export type TestResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * The filter to search for the TestResult to update in case it exists.
     */
    where: TestResultWhereUniqueInput
    /**
     * In case the TestResult found by the `where` argument doesn't exist, create a new TestResult with this data.
     */
    create: XOR<TestResultCreateInput, TestResultUncheckedCreateInput>
    /**
     * In case the TestResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TestResultUpdateInput, TestResultUncheckedUpdateInput>
  }

  /**
   * TestResult delete
   */
  export type TestResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
    /**
     * Filter which TestResult to delete.
     */
    where: TestResultWhereUniqueInput
  }

  /**
   * TestResult deleteMany
   */
  export type TestResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TestResults to delete
     */
    where?: TestResultWhereInput
    /**
     * Limit how many TestResults to delete.
     */
    limit?: number
  }

  /**
   * TestResult without action
   */
  export type TestResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TestResult
     */
    select?: TestResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TestResult
     */
    omit?: TestResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TestResultInclude<ExtArgs> | null
  }


  /**
   * Model Alert
   */

  export type AggregateAlert = {
    _count: AlertCountAggregateOutputType | null
    _avg: AlertAvgAggregateOutputType | null
    _sum: AlertSumAggregateOutputType | null
    _min: AlertMinAggregateOutputType | null
    _max: AlertMaxAggregateOutputType | null
  }

  export type AlertAvgAggregateOutputType = {
    id: number | null
    testId: number | null
    severityId: number | null
  }

  export type AlertSumAggregateOutputType = {
    id: number | null
    testId: number | null
    severityId: number | null
  }

  export type AlertMinAggregateOutputType = {
    id: number | null
    testId: number | null
    message: string | null
    createdAt: Date | null
    severityId: number | null
  }

  export type AlertMaxAggregateOutputType = {
    id: number | null
    testId: number | null
    message: string | null
    createdAt: Date | null
    severityId: number | null
  }

  export type AlertCountAggregateOutputType = {
    id: number
    testId: number
    message: number
    createdAt: number
    severityId: number
    _all: number
  }


  export type AlertAvgAggregateInputType = {
    id?: true
    testId?: true
    severityId?: true
  }

  export type AlertSumAggregateInputType = {
    id?: true
    testId?: true
    severityId?: true
  }

  export type AlertMinAggregateInputType = {
    id?: true
    testId?: true
    message?: true
    createdAt?: true
    severityId?: true
  }

  export type AlertMaxAggregateInputType = {
    id?: true
    testId?: true
    message?: true
    createdAt?: true
    severityId?: true
  }

  export type AlertCountAggregateInputType = {
    id?: true
    testId?: true
    message?: true
    createdAt?: true
    severityId?: true
    _all?: true
  }

  export type AlertAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Alert to aggregate.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Alerts
    **/
    _count?: true | AlertCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AlertAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AlertSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AlertMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AlertMaxAggregateInputType
  }

  export type GetAlertAggregateType<T extends AlertAggregateArgs> = {
        [P in keyof T & keyof AggregateAlert]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAlert[P]>
      : GetScalarType<T[P], AggregateAlert[P]>
  }




  export type AlertGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithAggregationInput | AlertOrderByWithAggregationInput[]
    by: AlertScalarFieldEnum[] | AlertScalarFieldEnum
    having?: AlertScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AlertCountAggregateInputType | true
    _avg?: AlertAvgAggregateInputType
    _sum?: AlertSumAggregateInputType
    _min?: AlertMinAggregateInputType
    _max?: AlertMaxAggregateInputType
  }

  export type AlertGroupByOutputType = {
    id: number
    testId: number
    message: string
    createdAt: Date
    severityId: number
    _count: AlertCountAggregateOutputType | null
    _avg: AlertAvgAggregateOutputType | null
    _sum: AlertSumAggregateOutputType | null
    _min: AlertMinAggregateOutputType | null
    _max: AlertMaxAggregateOutputType | null
  }

  type GetAlertGroupByPayload<T extends AlertGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AlertGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AlertGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AlertGroupByOutputType[P]>
            : GetScalarType<T[P], AlertGroupByOutputType[P]>
        }
      >
    >


  export type AlertSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testId?: boolean
    message?: boolean
    createdAt?: boolean
    severityId?: boolean
    severity?: boolean | AlertSeverityDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testId?: boolean
    message?: boolean
    createdAt?: boolean
    severityId?: boolean
    severity?: boolean | AlertSeverityDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    testId?: boolean
    message?: boolean
    createdAt?: boolean
    severityId?: boolean
    severity?: boolean | AlertSeverityDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alert"]>

  export type AlertSelectScalar = {
    id?: boolean
    testId?: boolean
    message?: boolean
    createdAt?: boolean
    severityId?: boolean
  }

  export type AlertOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "testId" | "message" | "createdAt" | "severityId", ExtArgs["result"]["alert"]>
  export type AlertInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    severity?: boolean | AlertSeverityDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }
  export type AlertIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    severity?: boolean | AlertSeverityDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }
  export type AlertIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    severity?: boolean | AlertSeverityDefaultArgs<ExtArgs>
    test?: boolean | TestDefaultArgs<ExtArgs>
  }

  export type $AlertPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Alert"
    objects: {
      severity: Prisma.$AlertSeverityPayload<ExtArgs>
      test: Prisma.$TestPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      testId: number
      message: string
      createdAt: Date
      severityId: number
    }, ExtArgs["result"]["alert"]>
    composites: {}
  }

  type AlertGetPayload<S extends boolean | null | undefined | AlertDefaultArgs> = $Result.GetResult<Prisma.$AlertPayload, S>

  type AlertCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AlertFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AlertCountAggregateInputType | true
    }

  export interface AlertDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Alert'], meta: { name: 'Alert' } }
    /**
     * Find zero or one Alert that matches the filter.
     * @param {AlertFindUniqueArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AlertFindUniqueArgs>(args: SelectSubset<T, AlertFindUniqueArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Alert that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AlertFindUniqueOrThrowArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AlertFindUniqueOrThrowArgs>(args: SelectSubset<T, AlertFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alert that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindFirstArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AlertFindFirstArgs>(args?: SelectSubset<T, AlertFindFirstArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alert that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindFirstOrThrowArgs} args - Arguments to find a Alert
     * @example
     * // Get one Alert
     * const alert = await prisma.alert.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AlertFindFirstOrThrowArgs>(args?: SelectSubset<T, AlertFindFirstOrThrowArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Alerts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Alerts
     * const alerts = await prisma.alert.findMany()
     * 
     * // Get first 10 Alerts
     * const alerts = await prisma.alert.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const alertWithIdOnly = await prisma.alert.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AlertFindManyArgs>(args?: SelectSubset<T, AlertFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Alert.
     * @param {AlertCreateArgs} args - Arguments to create a Alert.
     * @example
     * // Create one Alert
     * const Alert = await prisma.alert.create({
     *   data: {
     *     // ... data to create a Alert
     *   }
     * })
     * 
     */
    create<T extends AlertCreateArgs>(args: SelectSubset<T, AlertCreateArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Alerts.
     * @param {AlertCreateManyArgs} args - Arguments to create many Alerts.
     * @example
     * // Create many Alerts
     * const alert = await prisma.alert.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AlertCreateManyArgs>(args?: SelectSubset<T, AlertCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Alerts and returns the data saved in the database.
     * @param {AlertCreateManyAndReturnArgs} args - Arguments to create many Alerts.
     * @example
     * // Create many Alerts
     * const alert = await prisma.alert.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Alerts and only return the `id`
     * const alertWithIdOnly = await prisma.alert.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AlertCreateManyAndReturnArgs>(args?: SelectSubset<T, AlertCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Alert.
     * @param {AlertDeleteArgs} args - Arguments to delete one Alert.
     * @example
     * // Delete one Alert
     * const Alert = await prisma.alert.delete({
     *   where: {
     *     // ... filter to delete one Alert
     *   }
     * })
     * 
     */
    delete<T extends AlertDeleteArgs>(args: SelectSubset<T, AlertDeleteArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Alert.
     * @param {AlertUpdateArgs} args - Arguments to update one Alert.
     * @example
     * // Update one Alert
     * const alert = await prisma.alert.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AlertUpdateArgs>(args: SelectSubset<T, AlertUpdateArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Alerts.
     * @param {AlertDeleteManyArgs} args - Arguments to filter Alerts to delete.
     * @example
     * // Delete a few Alerts
     * const { count } = await prisma.alert.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AlertDeleteManyArgs>(args?: SelectSubset<T, AlertDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alerts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Alerts
     * const alert = await prisma.alert.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AlertUpdateManyArgs>(args: SelectSubset<T, AlertUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alerts and returns the data updated in the database.
     * @param {AlertUpdateManyAndReturnArgs} args - Arguments to update many Alerts.
     * @example
     * // Update many Alerts
     * const alert = await prisma.alert.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Alerts and only return the `id`
     * const alertWithIdOnly = await prisma.alert.updateManyAndReturn({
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
    updateManyAndReturn<T extends AlertUpdateManyAndReturnArgs>(args: SelectSubset<T, AlertUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Alert.
     * @param {AlertUpsertArgs} args - Arguments to update or create a Alert.
     * @example
     * // Update or create a Alert
     * const alert = await prisma.alert.upsert({
     *   create: {
     *     // ... data to create a Alert
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Alert we want to update
     *   }
     * })
     */
    upsert<T extends AlertUpsertArgs>(args: SelectSubset<T, AlertUpsertArgs<ExtArgs>>): Prisma__AlertClient<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Alerts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertCountArgs} args - Arguments to filter Alerts to count.
     * @example
     * // Count the number of Alerts
     * const count = await prisma.alert.count({
     *   where: {
     *     // ... the filter for the Alerts we want to count
     *   }
     * })
    **/
    count<T extends AlertCountArgs>(
      args?: Subset<T, AlertCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AlertCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Alert.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AlertAggregateArgs>(args: Subset<T, AlertAggregateArgs>): Prisma.PrismaPromise<GetAlertAggregateType<T>>

    /**
     * Group by Alert.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertGroupByArgs} args - Group by arguments.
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
      T extends AlertGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AlertGroupByArgs['orderBy'] }
        : { orderBy?: AlertGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AlertGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlertGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Alert model
   */
  readonly fields: AlertFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Alert.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AlertClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    severity<T extends AlertSeverityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AlertSeverityDefaultArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    test<T extends TestDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TestDefaultArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Alert model
   */
  interface AlertFieldRefs {
    readonly id: FieldRef<"Alert", 'Int'>
    readonly testId: FieldRef<"Alert", 'Int'>
    readonly message: FieldRef<"Alert", 'String'>
    readonly createdAt: FieldRef<"Alert", 'DateTime'>
    readonly severityId: FieldRef<"Alert", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Alert findUnique
   */
  export type AlertFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert findUniqueOrThrow
   */
  export type AlertFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert findFirst
   */
  export type AlertFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert findFirstOrThrow
   */
  export type AlertFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alert to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert findMany
   */
  export type AlertFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter, which Alerts to fetch.
     */
    where?: AlertWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Alerts to fetch.
     */
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Alerts.
     */
    cursor?: AlertWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Alerts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Alerts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Alerts.
     */
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * Alert create
   */
  export type AlertCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The data needed to create a Alert.
     */
    data: XOR<AlertCreateInput, AlertUncheckedCreateInput>
  }

  /**
   * Alert createMany
   */
  export type AlertCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Alerts.
     */
    data: AlertCreateManyInput | AlertCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Alert createManyAndReturn
   */
  export type AlertCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * The data used to create many Alerts.
     */
    data: AlertCreateManyInput | AlertCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Alert update
   */
  export type AlertUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The data needed to update a Alert.
     */
    data: XOR<AlertUpdateInput, AlertUncheckedUpdateInput>
    /**
     * Choose, which Alert to update.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert updateMany
   */
  export type AlertUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Alerts.
     */
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyInput>
    /**
     * Filter which Alerts to update
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to update.
     */
    limit?: number
  }

  /**
   * Alert updateManyAndReturn
   */
  export type AlertUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * The data used to update Alerts.
     */
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyInput>
    /**
     * Filter which Alerts to update
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Alert upsert
   */
  export type AlertUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * The filter to search for the Alert to update in case it exists.
     */
    where: AlertWhereUniqueInput
    /**
     * In case the Alert found by the `where` argument doesn't exist, create a new Alert with this data.
     */
    create: XOR<AlertCreateInput, AlertUncheckedCreateInput>
    /**
     * In case the Alert was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AlertUpdateInput, AlertUncheckedUpdateInput>
  }

  /**
   * Alert delete
   */
  export type AlertDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    /**
     * Filter which Alert to delete.
     */
    where: AlertWhereUniqueInput
  }

  /**
   * Alert deleteMany
   */
  export type AlertDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Alerts to delete
     */
    where?: AlertWhereInput
    /**
     * Limit how many Alerts to delete.
     */
    limit?: number
  }

  /**
   * Alert without action
   */
  export type AlertDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
  }


  /**
   * Model AlertSeverity
   */

  export type AggregateAlertSeverity = {
    _count: AlertSeverityCountAggregateOutputType | null
    _avg: AlertSeverityAvgAggregateOutputType | null
    _sum: AlertSeveritySumAggregateOutputType | null
    _min: AlertSeverityMinAggregateOutputType | null
    _max: AlertSeverityMaxAggregateOutputType | null
  }

  export type AlertSeverityAvgAggregateOutputType = {
    id: number | null
  }

  export type AlertSeveritySumAggregateOutputType = {
    id: number | null
  }

  export type AlertSeverityMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type AlertSeverityMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type AlertSeverityCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type AlertSeverityAvgAggregateInputType = {
    id?: true
  }

  export type AlertSeveritySumAggregateInputType = {
    id?: true
  }

  export type AlertSeverityMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type AlertSeverityMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type AlertSeverityCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type AlertSeverityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AlertSeverity to aggregate.
     */
    where?: AlertSeverityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AlertSeverities to fetch.
     */
    orderBy?: AlertSeverityOrderByWithRelationInput | AlertSeverityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AlertSeverityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AlertSeverities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AlertSeverities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AlertSeverities
    **/
    _count?: true | AlertSeverityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AlertSeverityAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AlertSeveritySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AlertSeverityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AlertSeverityMaxAggregateInputType
  }

  export type GetAlertSeverityAggregateType<T extends AlertSeverityAggregateArgs> = {
        [P in keyof T & keyof AggregateAlertSeverity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAlertSeverity[P]>
      : GetScalarType<T[P], AggregateAlertSeverity[P]>
  }




  export type AlertSeverityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AlertSeverityWhereInput
    orderBy?: AlertSeverityOrderByWithAggregationInput | AlertSeverityOrderByWithAggregationInput[]
    by: AlertSeverityScalarFieldEnum[] | AlertSeverityScalarFieldEnum
    having?: AlertSeverityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AlertSeverityCountAggregateInputType | true
    _avg?: AlertSeverityAvgAggregateInputType
    _sum?: AlertSeveritySumAggregateInputType
    _min?: AlertSeverityMinAggregateInputType
    _max?: AlertSeverityMaxAggregateInputType
  }

  export type AlertSeverityGroupByOutputType = {
    id: number
    name: string
    _count: AlertSeverityCountAggregateOutputType | null
    _avg: AlertSeverityAvgAggregateOutputType | null
    _sum: AlertSeveritySumAggregateOutputType | null
    _min: AlertSeverityMinAggregateOutputType | null
    _max: AlertSeverityMaxAggregateOutputType | null
  }

  type GetAlertSeverityGroupByPayload<T extends AlertSeverityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AlertSeverityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AlertSeverityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AlertSeverityGroupByOutputType[P]>
            : GetScalarType<T[P], AlertSeverityGroupByOutputType[P]>
        }
      >
    >


  export type AlertSeveritySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    alerts?: boolean | AlertSeverity$alertsArgs<ExtArgs>
    _count?: boolean | AlertSeverityCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["alertSeverity"]>

  export type AlertSeveritySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["alertSeverity"]>

  export type AlertSeveritySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["alertSeverity"]>

  export type AlertSeveritySelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type AlertSeverityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["alertSeverity"]>
  export type AlertSeverityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    alerts?: boolean | AlertSeverity$alertsArgs<ExtArgs>
    _count?: boolean | AlertSeverityCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AlertSeverityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AlertSeverityIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AlertSeverityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AlertSeverity"
    objects: {
      alerts: Prisma.$AlertPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["alertSeverity"]>
    composites: {}
  }

  type AlertSeverityGetPayload<S extends boolean | null | undefined | AlertSeverityDefaultArgs> = $Result.GetResult<Prisma.$AlertSeverityPayload, S>

  type AlertSeverityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AlertSeverityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AlertSeverityCountAggregateInputType | true
    }

  export interface AlertSeverityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AlertSeverity'], meta: { name: 'AlertSeverity' } }
    /**
     * Find zero or one AlertSeverity that matches the filter.
     * @param {AlertSeverityFindUniqueArgs} args - Arguments to find a AlertSeverity
     * @example
     * // Get one AlertSeverity
     * const alertSeverity = await prisma.alertSeverity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AlertSeverityFindUniqueArgs>(args: SelectSubset<T, AlertSeverityFindUniqueArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AlertSeverity that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AlertSeverityFindUniqueOrThrowArgs} args - Arguments to find a AlertSeverity
     * @example
     * // Get one AlertSeverity
     * const alertSeverity = await prisma.alertSeverity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AlertSeverityFindUniqueOrThrowArgs>(args: SelectSubset<T, AlertSeverityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AlertSeverity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertSeverityFindFirstArgs} args - Arguments to find a AlertSeverity
     * @example
     * // Get one AlertSeverity
     * const alertSeverity = await prisma.alertSeverity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AlertSeverityFindFirstArgs>(args?: SelectSubset<T, AlertSeverityFindFirstArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AlertSeverity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertSeverityFindFirstOrThrowArgs} args - Arguments to find a AlertSeverity
     * @example
     * // Get one AlertSeverity
     * const alertSeverity = await prisma.alertSeverity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AlertSeverityFindFirstOrThrowArgs>(args?: SelectSubset<T, AlertSeverityFindFirstOrThrowArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AlertSeverities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertSeverityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AlertSeverities
     * const alertSeverities = await prisma.alertSeverity.findMany()
     * 
     * // Get first 10 AlertSeverities
     * const alertSeverities = await prisma.alertSeverity.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const alertSeverityWithIdOnly = await prisma.alertSeverity.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AlertSeverityFindManyArgs>(args?: SelectSubset<T, AlertSeverityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AlertSeverity.
     * @param {AlertSeverityCreateArgs} args - Arguments to create a AlertSeverity.
     * @example
     * // Create one AlertSeverity
     * const AlertSeverity = await prisma.alertSeverity.create({
     *   data: {
     *     // ... data to create a AlertSeverity
     *   }
     * })
     * 
     */
    create<T extends AlertSeverityCreateArgs>(args: SelectSubset<T, AlertSeverityCreateArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AlertSeverities.
     * @param {AlertSeverityCreateManyArgs} args - Arguments to create many AlertSeverities.
     * @example
     * // Create many AlertSeverities
     * const alertSeverity = await prisma.alertSeverity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AlertSeverityCreateManyArgs>(args?: SelectSubset<T, AlertSeverityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AlertSeverities and returns the data saved in the database.
     * @param {AlertSeverityCreateManyAndReturnArgs} args - Arguments to create many AlertSeverities.
     * @example
     * // Create many AlertSeverities
     * const alertSeverity = await prisma.alertSeverity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AlertSeverities and only return the `id`
     * const alertSeverityWithIdOnly = await prisma.alertSeverity.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AlertSeverityCreateManyAndReturnArgs>(args?: SelectSubset<T, AlertSeverityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AlertSeverity.
     * @param {AlertSeverityDeleteArgs} args - Arguments to delete one AlertSeverity.
     * @example
     * // Delete one AlertSeverity
     * const AlertSeverity = await prisma.alertSeverity.delete({
     *   where: {
     *     // ... filter to delete one AlertSeverity
     *   }
     * })
     * 
     */
    delete<T extends AlertSeverityDeleteArgs>(args: SelectSubset<T, AlertSeverityDeleteArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AlertSeverity.
     * @param {AlertSeverityUpdateArgs} args - Arguments to update one AlertSeverity.
     * @example
     * // Update one AlertSeverity
     * const alertSeverity = await prisma.alertSeverity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AlertSeverityUpdateArgs>(args: SelectSubset<T, AlertSeverityUpdateArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AlertSeverities.
     * @param {AlertSeverityDeleteManyArgs} args - Arguments to filter AlertSeverities to delete.
     * @example
     * // Delete a few AlertSeverities
     * const { count } = await prisma.alertSeverity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AlertSeverityDeleteManyArgs>(args?: SelectSubset<T, AlertSeverityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AlertSeverities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertSeverityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AlertSeverities
     * const alertSeverity = await prisma.alertSeverity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AlertSeverityUpdateManyArgs>(args: SelectSubset<T, AlertSeverityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AlertSeverities and returns the data updated in the database.
     * @param {AlertSeverityUpdateManyAndReturnArgs} args - Arguments to update many AlertSeverities.
     * @example
     * // Update many AlertSeverities
     * const alertSeverity = await prisma.alertSeverity.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AlertSeverities and only return the `id`
     * const alertSeverityWithIdOnly = await prisma.alertSeverity.updateManyAndReturn({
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
    updateManyAndReturn<T extends AlertSeverityUpdateManyAndReturnArgs>(args: SelectSubset<T, AlertSeverityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AlertSeverity.
     * @param {AlertSeverityUpsertArgs} args - Arguments to update or create a AlertSeverity.
     * @example
     * // Update or create a AlertSeverity
     * const alertSeverity = await prisma.alertSeverity.upsert({
     *   create: {
     *     // ... data to create a AlertSeverity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AlertSeverity we want to update
     *   }
     * })
     */
    upsert<T extends AlertSeverityUpsertArgs>(args: SelectSubset<T, AlertSeverityUpsertArgs<ExtArgs>>): Prisma__AlertSeverityClient<$Result.GetResult<Prisma.$AlertSeverityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AlertSeverities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertSeverityCountArgs} args - Arguments to filter AlertSeverities to count.
     * @example
     * // Count the number of AlertSeverities
     * const count = await prisma.alertSeverity.count({
     *   where: {
     *     // ... the filter for the AlertSeverities we want to count
     *   }
     * })
    **/
    count<T extends AlertSeverityCountArgs>(
      args?: Subset<T, AlertSeverityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AlertSeverityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AlertSeverity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertSeverityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AlertSeverityAggregateArgs>(args: Subset<T, AlertSeverityAggregateArgs>): Prisma.PrismaPromise<GetAlertSeverityAggregateType<T>>

    /**
     * Group by AlertSeverity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlertSeverityGroupByArgs} args - Group by arguments.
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
      T extends AlertSeverityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AlertSeverityGroupByArgs['orderBy'] }
        : { orderBy?: AlertSeverityGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AlertSeverityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlertSeverityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AlertSeverity model
   */
  readonly fields: AlertSeverityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AlertSeverity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AlertSeverityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    alerts<T extends AlertSeverity$alertsArgs<ExtArgs> = {}>(args?: Subset<T, AlertSeverity$alertsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AlertPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the AlertSeverity model
   */
  interface AlertSeverityFieldRefs {
    readonly id: FieldRef<"AlertSeverity", 'Int'>
    readonly name: FieldRef<"AlertSeverity", 'String'>
  }
    

  // Custom InputTypes
  /**
   * AlertSeverity findUnique
   */
  export type AlertSeverityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * Filter, which AlertSeverity to fetch.
     */
    where: AlertSeverityWhereUniqueInput
  }

  /**
   * AlertSeverity findUniqueOrThrow
   */
  export type AlertSeverityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * Filter, which AlertSeverity to fetch.
     */
    where: AlertSeverityWhereUniqueInput
  }

  /**
   * AlertSeverity findFirst
   */
  export type AlertSeverityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * Filter, which AlertSeverity to fetch.
     */
    where?: AlertSeverityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AlertSeverities to fetch.
     */
    orderBy?: AlertSeverityOrderByWithRelationInput | AlertSeverityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AlertSeverities.
     */
    cursor?: AlertSeverityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AlertSeverities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AlertSeverities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AlertSeverities.
     */
    distinct?: AlertSeverityScalarFieldEnum | AlertSeverityScalarFieldEnum[]
  }

  /**
   * AlertSeverity findFirstOrThrow
   */
  export type AlertSeverityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * Filter, which AlertSeverity to fetch.
     */
    where?: AlertSeverityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AlertSeverities to fetch.
     */
    orderBy?: AlertSeverityOrderByWithRelationInput | AlertSeverityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AlertSeverities.
     */
    cursor?: AlertSeverityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AlertSeverities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AlertSeverities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AlertSeverities.
     */
    distinct?: AlertSeverityScalarFieldEnum | AlertSeverityScalarFieldEnum[]
  }

  /**
   * AlertSeverity findMany
   */
  export type AlertSeverityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * Filter, which AlertSeverities to fetch.
     */
    where?: AlertSeverityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AlertSeverities to fetch.
     */
    orderBy?: AlertSeverityOrderByWithRelationInput | AlertSeverityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AlertSeverities.
     */
    cursor?: AlertSeverityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AlertSeverities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AlertSeverities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AlertSeverities.
     */
    distinct?: AlertSeverityScalarFieldEnum | AlertSeverityScalarFieldEnum[]
  }

  /**
   * AlertSeverity create
   */
  export type AlertSeverityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * The data needed to create a AlertSeverity.
     */
    data: XOR<AlertSeverityCreateInput, AlertSeverityUncheckedCreateInput>
  }

  /**
   * AlertSeverity createMany
   */
  export type AlertSeverityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AlertSeverities.
     */
    data: AlertSeverityCreateManyInput | AlertSeverityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AlertSeverity createManyAndReturn
   */
  export type AlertSeverityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * The data used to create many AlertSeverities.
     */
    data: AlertSeverityCreateManyInput | AlertSeverityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AlertSeverity update
   */
  export type AlertSeverityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * The data needed to update a AlertSeverity.
     */
    data: XOR<AlertSeverityUpdateInput, AlertSeverityUncheckedUpdateInput>
    /**
     * Choose, which AlertSeverity to update.
     */
    where: AlertSeverityWhereUniqueInput
  }

  /**
   * AlertSeverity updateMany
   */
  export type AlertSeverityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AlertSeverities.
     */
    data: XOR<AlertSeverityUpdateManyMutationInput, AlertSeverityUncheckedUpdateManyInput>
    /**
     * Filter which AlertSeverities to update
     */
    where?: AlertSeverityWhereInput
    /**
     * Limit how many AlertSeverities to update.
     */
    limit?: number
  }

  /**
   * AlertSeverity updateManyAndReturn
   */
  export type AlertSeverityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * The data used to update AlertSeverities.
     */
    data: XOR<AlertSeverityUpdateManyMutationInput, AlertSeverityUncheckedUpdateManyInput>
    /**
     * Filter which AlertSeverities to update
     */
    where?: AlertSeverityWhereInput
    /**
     * Limit how many AlertSeverities to update.
     */
    limit?: number
  }

  /**
   * AlertSeverity upsert
   */
  export type AlertSeverityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * The filter to search for the AlertSeverity to update in case it exists.
     */
    where: AlertSeverityWhereUniqueInput
    /**
     * In case the AlertSeverity found by the `where` argument doesn't exist, create a new AlertSeverity with this data.
     */
    create: XOR<AlertSeverityCreateInput, AlertSeverityUncheckedCreateInput>
    /**
     * In case the AlertSeverity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AlertSeverityUpdateInput, AlertSeverityUncheckedUpdateInput>
  }

  /**
   * AlertSeverity delete
   */
  export type AlertSeverityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
    /**
     * Filter which AlertSeverity to delete.
     */
    where: AlertSeverityWhereUniqueInput
  }

  /**
   * AlertSeverity deleteMany
   */
  export type AlertSeverityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AlertSeverities to delete
     */
    where?: AlertSeverityWhereInput
    /**
     * Limit how many AlertSeverities to delete.
     */
    limit?: number
  }

  /**
   * AlertSeverity.alerts
   */
  export type AlertSeverity$alertsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Alert
     */
    select?: AlertSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Alert
     */
    omit?: AlertOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertInclude<ExtArgs> | null
    where?: AlertWhereInput
    orderBy?: AlertOrderByWithRelationInput | AlertOrderByWithRelationInput[]
    cursor?: AlertWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AlertScalarFieldEnum | AlertScalarFieldEnum[]
  }

  /**
   * AlertSeverity without action
   */
  export type AlertSeverityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlertSeverity
     */
    select?: AlertSeveritySelect<ExtArgs> | null
    /**
     * Omit specific fields from the AlertSeverity
     */
    omit?: AlertSeverityOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AlertSeverityInclude<ExtArgs> | null
  }


  /**
   * Model Report
   */

  export type AggregateReport = {
    _count: ReportCountAggregateOutputType | null
    _avg: ReportAvgAggregateOutputType | null
    _sum: ReportSumAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  export type ReportAvgAggregateOutputType = {
    id: number | null
    batchId: number | null
  }

  export type ReportSumAggregateOutputType = {
    id: number | null
    batchId: number | null
  }

  export type ReportMinAggregateOutputType = {
    id: number | null
    batchId: number | null
    createdAt: Date | null
  }

  export type ReportMaxAggregateOutputType = {
    id: number | null
    batchId: number | null
    createdAt: Date | null
  }

  export type ReportCountAggregateOutputType = {
    id: number
    batchId: number
    summary: number
    createdAt: number
    _all: number
  }


  export type ReportAvgAggregateInputType = {
    id?: true
    batchId?: true
  }

  export type ReportSumAggregateInputType = {
    id?: true
    batchId?: true
  }

  export type ReportMinAggregateInputType = {
    id?: true
    batchId?: true
    createdAt?: true
  }

  export type ReportMaxAggregateInputType = {
    id?: true
    batchId?: true
    createdAt?: true
  }

  export type ReportCountAggregateInputType = {
    id?: true
    batchId?: true
    summary?: true
    createdAt?: true
    _all?: true
  }

  export type ReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Report to aggregate.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reports
    **/
    _count?: true | ReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReportMaxAggregateInputType
  }

  export type GetReportAggregateType<T extends ReportAggregateArgs> = {
        [P in keyof T & keyof AggregateReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReport[P]>
      : GetScalarType<T[P], AggregateReport[P]>
  }




  export type ReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportWhereInput
    orderBy?: ReportOrderByWithAggregationInput | ReportOrderByWithAggregationInput[]
    by: ReportScalarFieldEnum[] | ReportScalarFieldEnum
    having?: ReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReportCountAggregateInputType | true
    _avg?: ReportAvgAggregateInputType
    _sum?: ReportSumAggregateInputType
    _min?: ReportMinAggregateInputType
    _max?: ReportMaxAggregateInputType
  }

  export type ReportGroupByOutputType = {
    id: number
    batchId: number
    summary: JsonValue
    createdAt: Date
    _count: ReportCountAggregateOutputType | null
    _avg: ReportAvgAggregateOutputType | null
    _sum: ReportSumAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  type GetReportGroupByPayload<T extends ReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReportGroupByOutputType[P]>
            : GetScalarType<T[P], ReportGroupByOutputType[P]>
        }
      >
    >


  export type ReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batchId?: boolean
    summary?: boolean
    createdAt?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batchId?: boolean
    summary?: boolean
    createdAt?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    batchId?: boolean
    summary?: boolean
    createdAt?: boolean
    batch?: boolean | BatchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectScalar = {
    id?: boolean
    batchId?: boolean
    summary?: boolean
    createdAt?: boolean
  }

  export type ReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "batchId" | "summary" | "createdAt", ExtArgs["result"]["report"]>
  export type ReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
  }
  export type ReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
  }
  export type ReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    batch?: boolean | BatchDefaultArgs<ExtArgs>
  }

  export type $ReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Report"
    objects: {
      batch: Prisma.$BatchPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      batchId: number
      summary: Prisma.JsonValue
      createdAt: Date
    }, ExtArgs["result"]["report"]>
    composites: {}
  }

  type ReportGetPayload<S extends boolean | null | undefined | ReportDefaultArgs> = $Result.GetResult<Prisma.$ReportPayload, S>

  type ReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReportCountAggregateInputType | true
    }

  export interface ReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Report'], meta: { name: 'Report' } }
    /**
     * Find zero or one Report that matches the filter.
     * @param {ReportFindUniqueArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReportFindUniqueArgs>(args: SelectSubset<T, ReportFindUniqueArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Report that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReportFindUniqueOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReportFindUniqueOrThrowArgs>(args: SelectSubset<T, ReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Report that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReportFindFirstArgs>(args?: SelectSubset<T, ReportFindFirstArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Report that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReportFindFirstOrThrowArgs>(args?: SelectSubset<T, ReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reports
     * const reports = await prisma.report.findMany()
     * 
     * // Get first 10 Reports
     * const reports = await prisma.report.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reportWithIdOnly = await prisma.report.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReportFindManyArgs>(args?: SelectSubset<T, ReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Report.
     * @param {ReportCreateArgs} args - Arguments to create a Report.
     * @example
     * // Create one Report
     * const Report = await prisma.report.create({
     *   data: {
     *     // ... data to create a Report
     *   }
     * })
     * 
     */
    create<T extends ReportCreateArgs>(args: SelectSubset<T, ReportCreateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reports.
     * @param {ReportCreateManyArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReportCreateManyArgs>(args?: SelectSubset<T, ReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reports and returns the data saved in the database.
     * @param {ReportCreateManyAndReturnArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reports and only return the `id`
     * const reportWithIdOnly = await prisma.report.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReportCreateManyAndReturnArgs>(args?: SelectSubset<T, ReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Report.
     * @param {ReportDeleteArgs} args - Arguments to delete one Report.
     * @example
     * // Delete one Report
     * const Report = await prisma.report.delete({
     *   where: {
     *     // ... filter to delete one Report
     *   }
     * })
     * 
     */
    delete<T extends ReportDeleteArgs>(args: SelectSubset<T, ReportDeleteArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Report.
     * @param {ReportUpdateArgs} args - Arguments to update one Report.
     * @example
     * // Update one Report
     * const report = await prisma.report.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReportUpdateArgs>(args: SelectSubset<T, ReportUpdateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reports.
     * @param {ReportDeleteManyArgs} args - Arguments to filter Reports to delete.
     * @example
     * // Delete a few Reports
     * const { count } = await prisma.report.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReportDeleteManyArgs>(args?: SelectSubset<T, ReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reports
     * const report = await prisma.report.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReportUpdateManyArgs>(args: SelectSubset<T, ReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports and returns the data updated in the database.
     * @param {ReportUpdateManyAndReturnArgs} args - Arguments to update many Reports.
     * @example
     * // Update many Reports
     * const report = await prisma.report.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Reports and only return the `id`
     * const reportWithIdOnly = await prisma.report.updateManyAndReturn({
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
    updateManyAndReturn<T extends ReportUpdateManyAndReturnArgs>(args: SelectSubset<T, ReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Report.
     * @param {ReportUpsertArgs} args - Arguments to update or create a Report.
     * @example
     * // Update or create a Report
     * const report = await prisma.report.upsert({
     *   create: {
     *     // ... data to create a Report
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Report we want to update
     *   }
     * })
     */
    upsert<T extends ReportUpsertArgs>(args: SelectSubset<T, ReportUpsertArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportCountArgs} args - Arguments to filter Reports to count.
     * @example
     * // Count the number of Reports
     * const count = await prisma.report.count({
     *   where: {
     *     // ... the filter for the Reports we want to count
     *   }
     * })
    **/
    count<T extends ReportCountArgs>(
      args?: Subset<T, ReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReportAggregateArgs>(args: Subset<T, ReportAggregateArgs>): Prisma.PrismaPromise<GetReportAggregateType<T>>

    /**
     * Group by Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportGroupByArgs} args - Group by arguments.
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
      T extends ReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReportGroupByArgs['orderBy'] }
        : { orderBy?: ReportGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Report model
   */
  readonly fields: ReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Report.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    batch<T extends BatchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BatchDefaultArgs<ExtArgs>>): Prisma__BatchClient<$Result.GetResult<Prisma.$BatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Report model
   */
  interface ReportFieldRefs {
    readonly id: FieldRef<"Report", 'Int'>
    readonly batchId: FieldRef<"Report", 'Int'>
    readonly summary: FieldRef<"Report", 'Json'>
    readonly createdAt: FieldRef<"Report", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Report findUnique
   */
  export type ReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findUniqueOrThrow
   */
  export type ReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findFirst
   */
  export type ReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findFirstOrThrow
   */
  export type ReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findMany
   */
  export type ReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report create
   */
  export type ReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The data needed to create a Report.
     */
    data: XOR<ReportCreateInput, ReportUncheckedCreateInput>
  }

  /**
   * Report createMany
   */
  export type ReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Report createManyAndReturn
   */
  export type ReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Report update
   */
  export type ReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The data needed to update a Report.
     */
    data: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
    /**
     * Choose, which Report to update.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report updateMany
   */
  export type ReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
  }

  /**
   * Report updateManyAndReturn
   */
  export type ReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Report upsert
   */
  export type ReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The filter to search for the Report to update in case it exists.
     */
    where: ReportWhereUniqueInput
    /**
     * In case the Report found by the `where` argument doesn't exist, create a new Report with this data.
     */
    create: XOR<ReportCreateInput, ReportUncheckedCreateInput>
    /**
     * In case the Report was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
  }

  /**
   * Report delete
   */
  export type ReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter which Report to delete.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report deleteMany
   */
  export type ReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to delete
     */
    where?: ReportWhereInput
    /**
     * Limit how many Reports to delete.
     */
    limit?: number
  }

  /**
   * Report without action
   */
  export type ReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Report
     */
    omit?: ReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
  }


  /**
   * Model Role
   */

  export type AggregateRole = {
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  export type RoleAvgAggregateOutputType = {
    id: number | null
  }

  export type RoleSumAggregateOutputType = {
    id: number | null
  }

  export type RoleMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type RoleMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type RoleCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type RoleAvgAggregateInputType = {
    id?: true
  }

  export type RoleSumAggregateInputType = {
    id?: true
  }

  export type RoleMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type RoleMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type RoleCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type RoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Role to aggregate.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Roles
    **/
    _count?: true | RoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoleMaxAggregateInputType
  }

  export type GetRoleAggregateType<T extends RoleAggregateArgs> = {
        [P in keyof T & keyof AggregateRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole[P]>
      : GetScalarType<T[P], AggregateRole[P]>
  }




  export type RoleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoleWhereInput
    orderBy?: RoleOrderByWithAggregationInput | RoleOrderByWithAggregationInput[]
    by: RoleScalarFieldEnum[] | RoleScalarFieldEnum
    having?: RoleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoleCountAggregateInputType | true
    _avg?: RoleAvgAggregateInputType
    _sum?: RoleSumAggregateInputType
    _min?: RoleMinAggregateInputType
    _max?: RoleMaxAggregateInputType
  }

  export type RoleGroupByOutputType = {
    id: number
    name: string
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  type GetRoleGroupByPayload<T extends RoleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoleGroupByOutputType[P]>
            : GetScalarType<T[P], RoleGroupByOutputType[P]>
        }
      >
    >


  export type RoleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role"]>

  export type RoleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type RoleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["role"]>
  export type RoleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RoleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Role"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["role"]>
    composites: {}
  }

  type RoleGetPayload<S extends boolean | null | undefined | RoleDefaultArgs> = $Result.GetResult<Prisma.$RolePayload, S>

  type RoleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoleCountAggregateInputType | true
    }

  export interface RoleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Role'], meta: { name: 'Role' } }
    /**
     * Find zero or one Role that matches the filter.
     * @param {RoleFindUniqueArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoleFindUniqueArgs>(args: SelectSubset<T, RoleFindUniqueArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoleFindUniqueOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoleFindUniqueOrThrowArgs>(args: SelectSubset<T, RoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoleFindFirstArgs>(args?: SelectSubset<T, RoleFindFirstArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoleFindFirstOrThrowArgs>(args?: SelectSubset<T, RoleFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.role.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.role.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roleWithIdOnly = await prisma.role.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoleFindManyArgs>(args?: SelectSubset<T, RoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role.
     * @param {RoleCreateArgs} args - Arguments to create a Role.
     * @example
     * // Create one Role
     * const Role = await prisma.role.create({
     *   data: {
     *     // ... data to create a Role
     *   }
     * })
     * 
     */
    create<T extends RoleCreateArgs>(args: SelectSubset<T, RoleCreateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {RoleCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoleCreateManyArgs>(args?: SelectSubset<T, RoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Roles and returns the data saved in the database.
     * @param {RoleCreateManyAndReturnArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoleCreateManyAndReturnArgs>(args?: SelectSubset<T, RoleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Role.
     * @param {RoleDeleteArgs} args - Arguments to delete one Role.
     * @example
     * // Delete one Role
     * const Role = await prisma.role.delete({
     *   where: {
     *     // ... filter to delete one Role
     *   }
     * })
     * 
     */
    delete<T extends RoleDeleteArgs>(args: SelectSubset<T, RoleDeleteArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role.
     * @param {RoleUpdateArgs} args - Arguments to update one Role.
     * @example
     * // Update one Role
     * const role = await prisma.role.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoleUpdateArgs>(args: SelectSubset<T, RoleUpdateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {RoleDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.role.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoleDeleteManyArgs>(args?: SelectSubset<T, RoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoleUpdateManyArgs>(args: SelectSubset<T, RoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles and returns the data updated in the database.
     * @param {RoleUpdateManyAndReturnArgs} args - Arguments to update many Roles.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.updateManyAndReturn({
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
    updateManyAndReturn<T extends RoleUpdateManyAndReturnArgs>(args: SelectSubset<T, RoleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Role.
     * @param {RoleUpsertArgs} args - Arguments to update or create a Role.
     * @example
     * // Update or create a Role
     * const role = await prisma.role.upsert({
     *   create: {
     *     // ... data to create a Role
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role we want to update
     *   }
     * })
     */
    upsert<T extends RoleUpsertArgs>(args: SelectSubset<T, RoleUpsertArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.role.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends RoleCountArgs>(
      args?: Subset<T, RoleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RoleAggregateArgs>(args: Subset<T, RoleAggregateArgs>): Prisma.PrismaPromise<GetRoleAggregateType<T>>

    /**
     * Group by Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleGroupByArgs} args - Group by arguments.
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
      T extends RoleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoleGroupByArgs['orderBy'] }
        : { orderBy?: RoleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Role model
   */
  readonly fields: RoleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Role.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Role$usersArgs<ExtArgs> = {}>(args?: Subset<T, Role$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Role model
   */
  interface RoleFieldRefs {
    readonly id: FieldRef<"Role", 'Int'>
    readonly name: FieldRef<"Role", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Role findUnique
   */
  export type RoleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findUniqueOrThrow
   */
  export type RoleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findFirst
   */
  export type RoleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findFirstOrThrow
   */
  export type RoleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findMany
   */
  export type RoleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role create
   */
  export type RoleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to create a Role.
     */
    data: XOR<RoleCreateInput, RoleUncheckedCreateInput>
  }

  /**
   * Role createMany
   */
  export type RoleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role createManyAndReturn
   */
  export type RoleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role update
   */
  export type RoleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to update a Role.
     */
    data: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
    /**
     * Choose, which Role to update.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role updateMany
   */
  export type RoleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role updateManyAndReturn
   */
  export type RoleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role upsert
   */
  export type RoleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The filter to search for the Role to update in case it exists.
     */
    where: RoleWhereUniqueInput
    /**
     * In case the Role found by the `where` argument doesn't exist, create a new Role with this data.
     */
    create: XOR<RoleCreateInput, RoleUncheckedCreateInput>
    /**
     * In case the Role was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
  }

  /**
   * Role delete
   */
  export type RoleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter which Role to delete.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role deleteMany
   */
  export type RoleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to delete
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to delete.
     */
    limit?: number
  }

  /**
   * Role.users
   */
  export type Role$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Role without action
   */
  export type RoleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    email: string | null
    name: string | null
    createdAt: Date | null
    password: string | null
    roleId: number | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    email: string | null
    name: string | null
    createdAt: Date | null
    password: string | null
    roleId: number | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    name: number
    createdAt: number
    password: number
    roleId: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    name?: true
    createdAt?: true
    password?: true
    roleId?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    name?: true
    createdAt?: true
    password?: true
    roleId?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    name?: true
    createdAt?: true
    password?: true
    roleId?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    email: string
    name: string
    createdAt: Date
    password: string
    roleId: number
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    createdAt?: boolean
    password?: boolean
    roleId?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    createdAt?: boolean
    password?: boolean
    roleId?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    name?: boolean
    createdAt?: boolean
    password?: boolean
    roleId?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    name?: boolean
    createdAt?: boolean
    password?: boolean
    roleId?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "name" | "createdAt" | "password" | "roleId", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      role: Prisma.$RolePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      name: string
      createdAt: Date
      password: string
      roleId: number
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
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
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    role<T extends RoleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoleDefaultArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly email: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly password: FieldRef<"User", 'String'>
    readonly roleId: FieldRef<"User", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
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


  export const MaterialCategoryScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type MaterialCategoryScalarFieldEnum = (typeof MaterialCategoryScalarFieldEnum)[keyof typeof MaterialCategoryScalarFieldEnum]


  export const MaterialTypeScalarFieldEnum: {
    id: 'id',
    categoryId: 'categoryId',
    name: 'name'
  };

  export type MaterialTypeScalarFieldEnum = (typeof MaterialTypeScalarFieldEnum)[keyof typeof MaterialTypeScalarFieldEnum]


  export const GostScalarFieldEnum: {
    id: 'id',
    code: 'code',
    title: 'title'
  };

  export type GostScalarFieldEnum = (typeof GostScalarFieldEnum)[keyof typeof GostScalarFieldEnum]


  export const MeasurementUnitScalarFieldEnum: {
    id: 'id',
    name: 'name',
    symbol: 'symbol'
  };

  export type MeasurementUnitScalarFieldEnum = (typeof MeasurementUnitScalarFieldEnum)[keyof typeof MeasurementUnitScalarFieldEnum]


  export const TestTypeScalarFieldEnum: {
    id: 'id',
    materialTypeId: 'materialTypeId',
    gostId: 'gostId',
    name: 'name'
  };

  export type TestTypeScalarFieldEnum = (typeof TestTypeScalarFieldEnum)[keyof typeof TestTypeScalarFieldEnum]


  export const TestParameterScalarFieldEnum: {
    id: 'id',
    testTypeId: 'testTypeId',
    unitId: 'unitId',
    name: 'name'
  };

  export type TestParameterScalarFieldEnum = (typeof TestParameterScalarFieldEnum)[keyof typeof TestParameterScalarFieldEnum]


  export const NormativeScalarFieldEnum: {
    id: 'id',
    parameterId: 'parameterId',
    minValue: 'minValue',
    maxValue: 'maxValue'
  };

  export type NormativeScalarFieldEnum = (typeof NormativeScalarFieldEnum)[keyof typeof NormativeScalarFieldEnum]


  export const RawMaterialScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type RawMaterialScalarFieldEnum = (typeof RawMaterialScalarFieldEnum)[keyof typeof RawMaterialScalarFieldEnum]


  export const BatchScalarFieldEnum: {
    id: 'id',
    productionDate: 'productionDate',
    createdAt: 'createdAt',
    rawMaterialId: 'rawMaterialId'
  };

  export type BatchScalarFieldEnum = (typeof BatchScalarFieldEnum)[keyof typeof BatchScalarFieldEnum]


  export const SampleScalarFieldEnum: {
    id: 'id',
    batchId: 'batchId',
    materialTypeId: 'materialTypeId',
    name: 'name',
    createdAt: 'createdAt'
  };

  export type SampleScalarFieldEnum = (typeof SampleScalarFieldEnum)[keyof typeof SampleScalarFieldEnum]


  export const TestScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    sampleId: 'sampleId',
    testTypeId: 'testTypeId'
  };

  export type TestScalarFieldEnum = (typeof TestScalarFieldEnum)[keyof typeof TestScalarFieldEnum]


  export const TestResultScalarFieldEnum: {
    id: 'id',
    testId: 'testId',
    parameterId: 'parameterId',
    value: 'value',
    isPassed: 'isPassed',
    createdAt: 'createdAt'
  };

  export type TestResultScalarFieldEnum = (typeof TestResultScalarFieldEnum)[keyof typeof TestResultScalarFieldEnum]


  export const AlertScalarFieldEnum: {
    id: 'id',
    testId: 'testId',
    message: 'message',
    createdAt: 'createdAt',
    severityId: 'severityId'
  };

  export type AlertScalarFieldEnum = (typeof AlertScalarFieldEnum)[keyof typeof AlertScalarFieldEnum]


  export const AlertSeverityScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type AlertSeverityScalarFieldEnum = (typeof AlertSeverityScalarFieldEnum)[keyof typeof AlertSeverityScalarFieldEnum]


  export const ReportScalarFieldEnum: {
    id: 'id',
    batchId: 'batchId',
    summary: 'summary',
    createdAt: 'createdAt'
  };

  export type ReportScalarFieldEnum = (typeof ReportScalarFieldEnum)[keyof typeof ReportScalarFieldEnum]


  export const RoleScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    name: 'name',
    createdAt: 'createdAt',
    password: 'password',
    roleId: 'roleId'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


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


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    
  /**
   * Deep Input Types
   */


  export type MaterialCategoryWhereInput = {
    AND?: MaterialCategoryWhereInput | MaterialCategoryWhereInput[]
    OR?: MaterialCategoryWhereInput[]
    NOT?: MaterialCategoryWhereInput | MaterialCategoryWhereInput[]
    id?: IntFilter<"MaterialCategory"> | number
    name?: StringFilter<"MaterialCategory"> | string
    materialTypes?: MaterialTypeListRelationFilter
  }

  export type MaterialCategoryOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    materialTypes?: MaterialTypeOrderByRelationAggregateInput
  }

  export type MaterialCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: MaterialCategoryWhereInput | MaterialCategoryWhereInput[]
    OR?: MaterialCategoryWhereInput[]
    NOT?: MaterialCategoryWhereInput | MaterialCategoryWhereInput[]
    materialTypes?: MaterialTypeListRelationFilter
  }, "id" | "name">

  export type MaterialCategoryOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: MaterialCategoryCountOrderByAggregateInput
    _avg?: MaterialCategoryAvgOrderByAggregateInput
    _max?: MaterialCategoryMaxOrderByAggregateInput
    _min?: MaterialCategoryMinOrderByAggregateInput
    _sum?: MaterialCategorySumOrderByAggregateInput
  }

  export type MaterialCategoryScalarWhereWithAggregatesInput = {
    AND?: MaterialCategoryScalarWhereWithAggregatesInput | MaterialCategoryScalarWhereWithAggregatesInput[]
    OR?: MaterialCategoryScalarWhereWithAggregatesInput[]
    NOT?: MaterialCategoryScalarWhereWithAggregatesInput | MaterialCategoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MaterialCategory"> | number
    name?: StringWithAggregatesFilter<"MaterialCategory"> | string
  }

  export type MaterialTypeWhereInput = {
    AND?: MaterialTypeWhereInput | MaterialTypeWhereInput[]
    OR?: MaterialTypeWhereInput[]
    NOT?: MaterialTypeWhereInput | MaterialTypeWhereInput[]
    id?: IntFilter<"MaterialType"> | number
    categoryId?: IntFilter<"MaterialType"> | number
    name?: StringFilter<"MaterialType"> | string
    category?: XOR<MaterialCategoryScalarRelationFilter, MaterialCategoryWhereInput>
    samples?: SampleListRelationFilter
    testTypes?: TestTypeListRelationFilter
  }

  export type MaterialTypeOrderByWithRelationInput = {
    id?: SortOrder
    categoryId?: SortOrder
    name?: SortOrder
    category?: MaterialCategoryOrderByWithRelationInput
    samples?: SampleOrderByRelationAggregateInput
    testTypes?: TestTypeOrderByRelationAggregateInput
  }

  export type MaterialTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    categoryId_name?: MaterialTypeCategoryIdNameCompoundUniqueInput
    AND?: MaterialTypeWhereInput | MaterialTypeWhereInput[]
    OR?: MaterialTypeWhereInput[]
    NOT?: MaterialTypeWhereInput | MaterialTypeWhereInput[]
    categoryId?: IntFilter<"MaterialType"> | number
    name?: StringFilter<"MaterialType"> | string
    category?: XOR<MaterialCategoryScalarRelationFilter, MaterialCategoryWhereInput>
    samples?: SampleListRelationFilter
    testTypes?: TestTypeListRelationFilter
  }, "id" | "categoryId_name">

  export type MaterialTypeOrderByWithAggregationInput = {
    id?: SortOrder
    categoryId?: SortOrder
    name?: SortOrder
    _count?: MaterialTypeCountOrderByAggregateInput
    _avg?: MaterialTypeAvgOrderByAggregateInput
    _max?: MaterialTypeMaxOrderByAggregateInput
    _min?: MaterialTypeMinOrderByAggregateInput
    _sum?: MaterialTypeSumOrderByAggregateInput
  }

  export type MaterialTypeScalarWhereWithAggregatesInput = {
    AND?: MaterialTypeScalarWhereWithAggregatesInput | MaterialTypeScalarWhereWithAggregatesInput[]
    OR?: MaterialTypeScalarWhereWithAggregatesInput[]
    NOT?: MaterialTypeScalarWhereWithAggregatesInput | MaterialTypeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MaterialType"> | number
    categoryId?: IntWithAggregatesFilter<"MaterialType"> | number
    name?: StringWithAggregatesFilter<"MaterialType"> | string
  }

  export type GostWhereInput = {
    AND?: GostWhereInput | GostWhereInput[]
    OR?: GostWhereInput[]
    NOT?: GostWhereInput | GostWhereInput[]
    id?: IntFilter<"Gost"> | number
    code?: StringFilter<"Gost"> | string
    title?: StringFilter<"Gost"> | string
    testTypes?: TestTypeListRelationFilter
  }

  export type GostOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
    testTypes?: TestTypeOrderByRelationAggregateInput
  }

  export type GostWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: GostWhereInput | GostWhereInput[]
    OR?: GostWhereInput[]
    NOT?: GostWhereInput | GostWhereInput[]
    title?: StringFilter<"Gost"> | string
    testTypes?: TestTypeListRelationFilter
  }, "id" | "code">

  export type GostOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
    _count?: GostCountOrderByAggregateInput
    _avg?: GostAvgOrderByAggregateInput
    _max?: GostMaxOrderByAggregateInput
    _min?: GostMinOrderByAggregateInput
    _sum?: GostSumOrderByAggregateInput
  }

  export type GostScalarWhereWithAggregatesInput = {
    AND?: GostScalarWhereWithAggregatesInput | GostScalarWhereWithAggregatesInput[]
    OR?: GostScalarWhereWithAggregatesInput[]
    NOT?: GostScalarWhereWithAggregatesInput | GostScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Gost"> | number
    code?: StringWithAggregatesFilter<"Gost"> | string
    title?: StringWithAggregatesFilter<"Gost"> | string
  }

  export type MeasurementUnitWhereInput = {
    AND?: MeasurementUnitWhereInput | MeasurementUnitWhereInput[]
    OR?: MeasurementUnitWhereInput[]
    NOT?: MeasurementUnitWhereInput | MeasurementUnitWhereInput[]
    id?: IntFilter<"MeasurementUnit"> | number
    name?: StringFilter<"MeasurementUnit"> | string
    symbol?: StringFilter<"MeasurementUnit"> | string
    parameters?: TestParameterListRelationFilter
  }

  export type MeasurementUnitOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
    parameters?: TestParameterOrderByRelationAggregateInput
  }

  export type MeasurementUnitWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    symbol?: string
    AND?: MeasurementUnitWhereInput | MeasurementUnitWhereInput[]
    OR?: MeasurementUnitWhereInput[]
    NOT?: MeasurementUnitWhereInput | MeasurementUnitWhereInput[]
    parameters?: TestParameterListRelationFilter
  }, "id" | "name" | "symbol">

  export type MeasurementUnitOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
    _count?: MeasurementUnitCountOrderByAggregateInput
    _avg?: MeasurementUnitAvgOrderByAggregateInput
    _max?: MeasurementUnitMaxOrderByAggregateInput
    _min?: MeasurementUnitMinOrderByAggregateInput
    _sum?: MeasurementUnitSumOrderByAggregateInput
  }

  export type MeasurementUnitScalarWhereWithAggregatesInput = {
    AND?: MeasurementUnitScalarWhereWithAggregatesInput | MeasurementUnitScalarWhereWithAggregatesInput[]
    OR?: MeasurementUnitScalarWhereWithAggregatesInput[]
    NOT?: MeasurementUnitScalarWhereWithAggregatesInput | MeasurementUnitScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MeasurementUnit"> | number
    name?: StringWithAggregatesFilter<"MeasurementUnit"> | string
    symbol?: StringWithAggregatesFilter<"MeasurementUnit"> | string
  }

  export type TestTypeWhereInput = {
    AND?: TestTypeWhereInput | TestTypeWhereInput[]
    OR?: TestTypeWhereInput[]
    NOT?: TestTypeWhereInput | TestTypeWhereInput[]
    id?: IntFilter<"TestType"> | number
    materialTypeId?: IntFilter<"TestType"> | number
    gostId?: IntFilter<"TestType"> | number
    name?: StringFilter<"TestType"> | string
    tests?: TestListRelationFilter
    parameters?: TestParameterListRelationFilter
    gost?: XOR<GostScalarRelationFilter, GostWhereInput>
    materialType?: XOR<MaterialTypeScalarRelationFilter, MaterialTypeWhereInput>
  }

  export type TestTypeOrderByWithRelationInput = {
    id?: SortOrder
    materialTypeId?: SortOrder
    gostId?: SortOrder
    name?: SortOrder
    tests?: TestOrderByRelationAggregateInput
    parameters?: TestParameterOrderByRelationAggregateInput
    gost?: GostOrderByWithRelationInput
    materialType?: MaterialTypeOrderByWithRelationInput
  }

  export type TestTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    materialTypeId_name?: TestTypeMaterialTypeIdNameCompoundUniqueInput
    AND?: TestTypeWhereInput | TestTypeWhereInput[]
    OR?: TestTypeWhereInput[]
    NOT?: TestTypeWhereInput | TestTypeWhereInput[]
    materialTypeId?: IntFilter<"TestType"> | number
    gostId?: IntFilter<"TestType"> | number
    name?: StringFilter<"TestType"> | string
    tests?: TestListRelationFilter
    parameters?: TestParameterListRelationFilter
    gost?: XOR<GostScalarRelationFilter, GostWhereInput>
    materialType?: XOR<MaterialTypeScalarRelationFilter, MaterialTypeWhereInput>
  }, "id" | "materialTypeId_name">

  export type TestTypeOrderByWithAggregationInput = {
    id?: SortOrder
    materialTypeId?: SortOrder
    gostId?: SortOrder
    name?: SortOrder
    _count?: TestTypeCountOrderByAggregateInput
    _avg?: TestTypeAvgOrderByAggregateInput
    _max?: TestTypeMaxOrderByAggregateInput
    _min?: TestTypeMinOrderByAggregateInput
    _sum?: TestTypeSumOrderByAggregateInput
  }

  export type TestTypeScalarWhereWithAggregatesInput = {
    AND?: TestTypeScalarWhereWithAggregatesInput | TestTypeScalarWhereWithAggregatesInput[]
    OR?: TestTypeScalarWhereWithAggregatesInput[]
    NOT?: TestTypeScalarWhereWithAggregatesInput | TestTypeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TestType"> | number
    materialTypeId?: IntWithAggregatesFilter<"TestType"> | number
    gostId?: IntWithAggregatesFilter<"TestType"> | number
    name?: StringWithAggregatesFilter<"TestType"> | string
  }

  export type TestParameterWhereInput = {
    AND?: TestParameterWhereInput | TestParameterWhereInput[]
    OR?: TestParameterWhereInput[]
    NOT?: TestParameterWhereInput | TestParameterWhereInput[]
    id?: IntFilter<"TestParameter"> | number
    testTypeId?: IntFilter<"TestParameter"> | number
    unitId?: IntFilter<"TestParameter"> | number
    name?: StringFilter<"TestParameter"> | string
    normative?: XOR<NormativeNullableScalarRelationFilter, NormativeWhereInput> | null
    testType?: XOR<TestTypeScalarRelationFilter, TestTypeWhereInput>
    unit?: XOR<MeasurementUnitScalarRelationFilter, MeasurementUnitWhereInput>
    results?: TestResultListRelationFilter
  }

  export type TestParameterOrderByWithRelationInput = {
    id?: SortOrder
    testTypeId?: SortOrder
    unitId?: SortOrder
    name?: SortOrder
    normative?: NormativeOrderByWithRelationInput
    testType?: TestTypeOrderByWithRelationInput
    unit?: MeasurementUnitOrderByWithRelationInput
    results?: TestResultOrderByRelationAggregateInput
  }

  export type TestParameterWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    testTypeId_name?: TestParameterTestTypeIdNameCompoundUniqueInput
    AND?: TestParameterWhereInput | TestParameterWhereInput[]
    OR?: TestParameterWhereInput[]
    NOT?: TestParameterWhereInput | TestParameterWhereInput[]
    testTypeId?: IntFilter<"TestParameter"> | number
    unitId?: IntFilter<"TestParameter"> | number
    name?: StringFilter<"TestParameter"> | string
    normative?: XOR<NormativeNullableScalarRelationFilter, NormativeWhereInput> | null
    testType?: XOR<TestTypeScalarRelationFilter, TestTypeWhereInput>
    unit?: XOR<MeasurementUnitScalarRelationFilter, MeasurementUnitWhereInput>
    results?: TestResultListRelationFilter
  }, "id" | "testTypeId_name">

  export type TestParameterOrderByWithAggregationInput = {
    id?: SortOrder
    testTypeId?: SortOrder
    unitId?: SortOrder
    name?: SortOrder
    _count?: TestParameterCountOrderByAggregateInput
    _avg?: TestParameterAvgOrderByAggregateInput
    _max?: TestParameterMaxOrderByAggregateInput
    _min?: TestParameterMinOrderByAggregateInput
    _sum?: TestParameterSumOrderByAggregateInput
  }

  export type TestParameterScalarWhereWithAggregatesInput = {
    AND?: TestParameterScalarWhereWithAggregatesInput | TestParameterScalarWhereWithAggregatesInput[]
    OR?: TestParameterScalarWhereWithAggregatesInput[]
    NOT?: TestParameterScalarWhereWithAggregatesInput | TestParameterScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TestParameter"> | number
    testTypeId?: IntWithAggregatesFilter<"TestParameter"> | number
    unitId?: IntWithAggregatesFilter<"TestParameter"> | number
    name?: StringWithAggregatesFilter<"TestParameter"> | string
  }

  export type NormativeWhereInput = {
    AND?: NormativeWhereInput | NormativeWhereInput[]
    OR?: NormativeWhereInput[]
    NOT?: NormativeWhereInput | NormativeWhereInput[]
    id?: IntFilter<"Normative"> | number
    parameterId?: IntFilter<"Normative"> | number
    minValue?: FloatNullableFilter<"Normative"> | number | null
    maxValue?: FloatNullableFilter<"Normative"> | number | null
    parameter?: XOR<TestParameterScalarRelationFilter, TestParameterWhereInput>
  }

  export type NormativeOrderByWithRelationInput = {
    id?: SortOrder
    parameterId?: SortOrder
    minValue?: SortOrderInput | SortOrder
    maxValue?: SortOrderInput | SortOrder
    parameter?: TestParameterOrderByWithRelationInput
  }

  export type NormativeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    parameterId?: number
    AND?: NormativeWhereInput | NormativeWhereInput[]
    OR?: NormativeWhereInput[]
    NOT?: NormativeWhereInput | NormativeWhereInput[]
    minValue?: FloatNullableFilter<"Normative"> | number | null
    maxValue?: FloatNullableFilter<"Normative"> | number | null
    parameter?: XOR<TestParameterScalarRelationFilter, TestParameterWhereInput>
  }, "id" | "parameterId">

  export type NormativeOrderByWithAggregationInput = {
    id?: SortOrder
    parameterId?: SortOrder
    minValue?: SortOrderInput | SortOrder
    maxValue?: SortOrderInput | SortOrder
    _count?: NormativeCountOrderByAggregateInput
    _avg?: NormativeAvgOrderByAggregateInput
    _max?: NormativeMaxOrderByAggregateInput
    _min?: NormativeMinOrderByAggregateInput
    _sum?: NormativeSumOrderByAggregateInput
  }

  export type NormativeScalarWhereWithAggregatesInput = {
    AND?: NormativeScalarWhereWithAggregatesInput | NormativeScalarWhereWithAggregatesInput[]
    OR?: NormativeScalarWhereWithAggregatesInput[]
    NOT?: NormativeScalarWhereWithAggregatesInput | NormativeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Normative"> | number
    parameterId?: IntWithAggregatesFilter<"Normative"> | number
    minValue?: FloatNullableWithAggregatesFilter<"Normative"> | number | null
    maxValue?: FloatNullableWithAggregatesFilter<"Normative"> | number | null
  }

  export type RawMaterialWhereInput = {
    AND?: RawMaterialWhereInput | RawMaterialWhereInput[]
    OR?: RawMaterialWhereInput[]
    NOT?: RawMaterialWhereInput | RawMaterialWhereInput[]
    id?: IntFilter<"RawMaterial"> | number
    name?: StringFilter<"RawMaterial"> | string
    batches?: BatchListRelationFilter
  }

  export type RawMaterialOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    batches?: BatchOrderByRelationAggregateInput
  }

  export type RawMaterialWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: RawMaterialWhereInput | RawMaterialWhereInput[]
    OR?: RawMaterialWhereInput[]
    NOT?: RawMaterialWhereInput | RawMaterialWhereInput[]
    batches?: BatchListRelationFilter
  }, "id" | "name">

  export type RawMaterialOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: RawMaterialCountOrderByAggregateInput
    _avg?: RawMaterialAvgOrderByAggregateInput
    _max?: RawMaterialMaxOrderByAggregateInput
    _min?: RawMaterialMinOrderByAggregateInput
    _sum?: RawMaterialSumOrderByAggregateInput
  }

  export type RawMaterialScalarWhereWithAggregatesInput = {
    AND?: RawMaterialScalarWhereWithAggregatesInput | RawMaterialScalarWhereWithAggregatesInput[]
    OR?: RawMaterialScalarWhereWithAggregatesInput[]
    NOT?: RawMaterialScalarWhereWithAggregatesInput | RawMaterialScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"RawMaterial"> | number
    name?: StringWithAggregatesFilter<"RawMaterial"> | string
  }

  export type BatchWhereInput = {
    AND?: BatchWhereInput | BatchWhereInput[]
    OR?: BatchWhereInput[]
    NOT?: BatchWhereInput | BatchWhereInput[]
    id?: IntFilter<"Batch"> | number
    productionDate?: DateTimeFilter<"Batch"> | Date | string
    createdAt?: DateTimeFilter<"Batch"> | Date | string
    rawMaterialId?: IntFilter<"Batch"> | number
    rawMaterial?: XOR<RawMaterialScalarRelationFilter, RawMaterialWhereInput>
    reports?: ReportListRelationFilter
    samples?: SampleListRelationFilter
  }

  export type BatchOrderByWithRelationInput = {
    id?: SortOrder
    productionDate?: SortOrder
    createdAt?: SortOrder
    rawMaterialId?: SortOrder
    rawMaterial?: RawMaterialOrderByWithRelationInput
    reports?: ReportOrderByRelationAggregateInput
    samples?: SampleOrderByRelationAggregateInput
  }

  export type BatchWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BatchWhereInput | BatchWhereInput[]
    OR?: BatchWhereInput[]
    NOT?: BatchWhereInput | BatchWhereInput[]
    productionDate?: DateTimeFilter<"Batch"> | Date | string
    createdAt?: DateTimeFilter<"Batch"> | Date | string
    rawMaterialId?: IntFilter<"Batch"> | number
    rawMaterial?: XOR<RawMaterialScalarRelationFilter, RawMaterialWhereInput>
    reports?: ReportListRelationFilter
    samples?: SampleListRelationFilter
  }, "id">

  export type BatchOrderByWithAggregationInput = {
    id?: SortOrder
    productionDate?: SortOrder
    createdAt?: SortOrder
    rawMaterialId?: SortOrder
    _count?: BatchCountOrderByAggregateInput
    _avg?: BatchAvgOrderByAggregateInput
    _max?: BatchMaxOrderByAggregateInput
    _min?: BatchMinOrderByAggregateInput
    _sum?: BatchSumOrderByAggregateInput
  }

  export type BatchScalarWhereWithAggregatesInput = {
    AND?: BatchScalarWhereWithAggregatesInput | BatchScalarWhereWithAggregatesInput[]
    OR?: BatchScalarWhereWithAggregatesInput[]
    NOT?: BatchScalarWhereWithAggregatesInput | BatchScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Batch"> | number
    productionDate?: DateTimeWithAggregatesFilter<"Batch"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Batch"> | Date | string
    rawMaterialId?: IntWithAggregatesFilter<"Batch"> | number
  }

  export type SampleWhereInput = {
    AND?: SampleWhereInput | SampleWhereInput[]
    OR?: SampleWhereInput[]
    NOT?: SampleWhereInput | SampleWhereInput[]
    id?: IntFilter<"Sample"> | number
    batchId?: IntFilter<"Sample"> | number
    materialTypeId?: IntFilter<"Sample"> | number
    name?: StringFilter<"Sample"> | string
    createdAt?: DateTimeFilter<"Sample"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    materialType?: XOR<MaterialTypeScalarRelationFilter, MaterialTypeWhereInput>
    tests?: TestListRelationFilter
  }

  export type SampleOrderByWithRelationInput = {
    id?: SortOrder
    batchId?: SortOrder
    materialTypeId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    batch?: BatchOrderByWithRelationInput
    materialType?: MaterialTypeOrderByWithRelationInput
    tests?: TestOrderByRelationAggregateInput
  }

  export type SampleWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SampleWhereInput | SampleWhereInput[]
    OR?: SampleWhereInput[]
    NOT?: SampleWhereInput | SampleWhereInput[]
    batchId?: IntFilter<"Sample"> | number
    materialTypeId?: IntFilter<"Sample"> | number
    name?: StringFilter<"Sample"> | string
    createdAt?: DateTimeFilter<"Sample"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
    materialType?: XOR<MaterialTypeScalarRelationFilter, MaterialTypeWhereInput>
    tests?: TestListRelationFilter
  }, "id">

  export type SampleOrderByWithAggregationInput = {
    id?: SortOrder
    batchId?: SortOrder
    materialTypeId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    _count?: SampleCountOrderByAggregateInput
    _avg?: SampleAvgOrderByAggregateInput
    _max?: SampleMaxOrderByAggregateInput
    _min?: SampleMinOrderByAggregateInput
    _sum?: SampleSumOrderByAggregateInput
  }

  export type SampleScalarWhereWithAggregatesInput = {
    AND?: SampleScalarWhereWithAggregatesInput | SampleScalarWhereWithAggregatesInput[]
    OR?: SampleScalarWhereWithAggregatesInput[]
    NOT?: SampleScalarWhereWithAggregatesInput | SampleScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Sample"> | number
    batchId?: IntWithAggregatesFilter<"Sample"> | number
    materialTypeId?: IntWithAggregatesFilter<"Sample"> | number
    name?: StringWithAggregatesFilter<"Sample"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Sample"> | Date | string
  }

  export type TestWhereInput = {
    AND?: TestWhereInput | TestWhereInput[]
    OR?: TestWhereInput[]
    NOT?: TestWhereInput | TestWhereInput[]
    id?: IntFilter<"Test"> | number
    createdAt?: DateTimeFilter<"Test"> | Date | string
    sampleId?: IntFilter<"Test"> | number
    testTypeId?: IntFilter<"Test"> | number
    alerts?: AlertListRelationFilter
    sample?: XOR<SampleScalarRelationFilter, SampleWhereInput>
    testType?: XOR<TestTypeScalarRelationFilter, TestTypeWhereInput>
    results?: TestResultListRelationFilter
  }

  export type TestOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    sampleId?: SortOrder
    testTypeId?: SortOrder
    alerts?: AlertOrderByRelationAggregateInput
    sample?: SampleOrderByWithRelationInput
    testType?: TestTypeOrderByWithRelationInput
    results?: TestResultOrderByRelationAggregateInput
  }

  export type TestWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TestWhereInput | TestWhereInput[]
    OR?: TestWhereInput[]
    NOT?: TestWhereInput | TestWhereInput[]
    createdAt?: DateTimeFilter<"Test"> | Date | string
    sampleId?: IntFilter<"Test"> | number
    testTypeId?: IntFilter<"Test"> | number
    alerts?: AlertListRelationFilter
    sample?: XOR<SampleScalarRelationFilter, SampleWhereInput>
    testType?: XOR<TestTypeScalarRelationFilter, TestTypeWhereInput>
    results?: TestResultListRelationFilter
  }, "id">

  export type TestOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    sampleId?: SortOrder
    testTypeId?: SortOrder
    _count?: TestCountOrderByAggregateInput
    _avg?: TestAvgOrderByAggregateInput
    _max?: TestMaxOrderByAggregateInput
    _min?: TestMinOrderByAggregateInput
    _sum?: TestSumOrderByAggregateInput
  }

  export type TestScalarWhereWithAggregatesInput = {
    AND?: TestScalarWhereWithAggregatesInput | TestScalarWhereWithAggregatesInput[]
    OR?: TestScalarWhereWithAggregatesInput[]
    NOT?: TestScalarWhereWithAggregatesInput | TestScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Test"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Test"> | Date | string
    sampleId?: IntWithAggregatesFilter<"Test"> | number
    testTypeId?: IntWithAggregatesFilter<"Test"> | number
  }

  export type TestResultWhereInput = {
    AND?: TestResultWhereInput | TestResultWhereInput[]
    OR?: TestResultWhereInput[]
    NOT?: TestResultWhereInput | TestResultWhereInput[]
    id?: IntFilter<"TestResult"> | number
    testId?: IntFilter<"TestResult"> | number
    parameterId?: IntFilter<"TestResult"> | number
    value?: FloatFilter<"TestResult"> | number
    isPassed?: BoolFilter<"TestResult"> | boolean
    createdAt?: DateTimeFilter<"TestResult"> | Date | string
    parameter?: XOR<TestParameterScalarRelationFilter, TestParameterWhereInput>
    test?: XOR<TestScalarRelationFilter, TestWhereInput>
  }

  export type TestResultOrderByWithRelationInput = {
    id?: SortOrder
    testId?: SortOrder
    parameterId?: SortOrder
    value?: SortOrder
    isPassed?: SortOrder
    createdAt?: SortOrder
    parameter?: TestParameterOrderByWithRelationInput
    test?: TestOrderByWithRelationInput
  }

  export type TestResultWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    testId_parameterId?: TestResultTestIdParameterIdCompoundUniqueInput
    AND?: TestResultWhereInput | TestResultWhereInput[]
    OR?: TestResultWhereInput[]
    NOT?: TestResultWhereInput | TestResultWhereInput[]
    testId?: IntFilter<"TestResult"> | number
    parameterId?: IntFilter<"TestResult"> | number
    value?: FloatFilter<"TestResult"> | number
    isPassed?: BoolFilter<"TestResult"> | boolean
    createdAt?: DateTimeFilter<"TestResult"> | Date | string
    parameter?: XOR<TestParameterScalarRelationFilter, TestParameterWhereInput>
    test?: XOR<TestScalarRelationFilter, TestWhereInput>
  }, "id" | "testId_parameterId">

  export type TestResultOrderByWithAggregationInput = {
    id?: SortOrder
    testId?: SortOrder
    parameterId?: SortOrder
    value?: SortOrder
    isPassed?: SortOrder
    createdAt?: SortOrder
    _count?: TestResultCountOrderByAggregateInput
    _avg?: TestResultAvgOrderByAggregateInput
    _max?: TestResultMaxOrderByAggregateInput
    _min?: TestResultMinOrderByAggregateInput
    _sum?: TestResultSumOrderByAggregateInput
  }

  export type TestResultScalarWhereWithAggregatesInput = {
    AND?: TestResultScalarWhereWithAggregatesInput | TestResultScalarWhereWithAggregatesInput[]
    OR?: TestResultScalarWhereWithAggregatesInput[]
    NOT?: TestResultScalarWhereWithAggregatesInput | TestResultScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TestResult"> | number
    testId?: IntWithAggregatesFilter<"TestResult"> | number
    parameterId?: IntWithAggregatesFilter<"TestResult"> | number
    value?: FloatWithAggregatesFilter<"TestResult"> | number
    isPassed?: BoolWithAggregatesFilter<"TestResult"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"TestResult"> | Date | string
  }

  export type AlertWhereInput = {
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    id?: IntFilter<"Alert"> | number
    testId?: IntFilter<"Alert"> | number
    message?: StringFilter<"Alert"> | string
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    severityId?: IntFilter<"Alert"> | number
    severity?: XOR<AlertSeverityScalarRelationFilter, AlertSeverityWhereInput>
    test?: XOR<TestScalarRelationFilter, TestWhereInput>
  }

  export type AlertOrderByWithRelationInput = {
    id?: SortOrder
    testId?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
    severityId?: SortOrder
    severity?: AlertSeverityOrderByWithRelationInput
    test?: TestOrderByWithRelationInput
  }

  export type AlertWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AlertWhereInput | AlertWhereInput[]
    OR?: AlertWhereInput[]
    NOT?: AlertWhereInput | AlertWhereInput[]
    testId?: IntFilter<"Alert"> | number
    message?: StringFilter<"Alert"> | string
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    severityId?: IntFilter<"Alert"> | number
    severity?: XOR<AlertSeverityScalarRelationFilter, AlertSeverityWhereInput>
    test?: XOR<TestScalarRelationFilter, TestWhereInput>
  }, "id">

  export type AlertOrderByWithAggregationInput = {
    id?: SortOrder
    testId?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
    severityId?: SortOrder
    _count?: AlertCountOrderByAggregateInput
    _avg?: AlertAvgOrderByAggregateInput
    _max?: AlertMaxOrderByAggregateInput
    _min?: AlertMinOrderByAggregateInput
    _sum?: AlertSumOrderByAggregateInput
  }

  export type AlertScalarWhereWithAggregatesInput = {
    AND?: AlertScalarWhereWithAggregatesInput | AlertScalarWhereWithAggregatesInput[]
    OR?: AlertScalarWhereWithAggregatesInput[]
    NOT?: AlertScalarWhereWithAggregatesInput | AlertScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Alert"> | number
    testId?: IntWithAggregatesFilter<"Alert"> | number
    message?: StringWithAggregatesFilter<"Alert"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Alert"> | Date | string
    severityId?: IntWithAggregatesFilter<"Alert"> | number
  }

  export type AlertSeverityWhereInput = {
    AND?: AlertSeverityWhereInput | AlertSeverityWhereInput[]
    OR?: AlertSeverityWhereInput[]
    NOT?: AlertSeverityWhereInput | AlertSeverityWhereInput[]
    id?: IntFilter<"AlertSeverity"> | number
    name?: StringFilter<"AlertSeverity"> | string
    alerts?: AlertListRelationFilter
  }

  export type AlertSeverityOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    alerts?: AlertOrderByRelationAggregateInput
  }

  export type AlertSeverityWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: AlertSeverityWhereInput | AlertSeverityWhereInput[]
    OR?: AlertSeverityWhereInput[]
    NOT?: AlertSeverityWhereInput | AlertSeverityWhereInput[]
    alerts?: AlertListRelationFilter
  }, "id" | "name">

  export type AlertSeverityOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: AlertSeverityCountOrderByAggregateInput
    _avg?: AlertSeverityAvgOrderByAggregateInput
    _max?: AlertSeverityMaxOrderByAggregateInput
    _min?: AlertSeverityMinOrderByAggregateInput
    _sum?: AlertSeveritySumOrderByAggregateInput
  }

  export type AlertSeverityScalarWhereWithAggregatesInput = {
    AND?: AlertSeverityScalarWhereWithAggregatesInput | AlertSeverityScalarWhereWithAggregatesInput[]
    OR?: AlertSeverityScalarWhereWithAggregatesInput[]
    NOT?: AlertSeverityScalarWhereWithAggregatesInput | AlertSeverityScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AlertSeverity"> | number
    name?: StringWithAggregatesFilter<"AlertSeverity"> | string
  }

  export type ReportWhereInput = {
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    id?: IntFilter<"Report"> | number
    batchId?: IntFilter<"Report"> | number
    summary?: JsonFilter<"Report">
    createdAt?: DateTimeFilter<"Report"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
  }

  export type ReportOrderByWithRelationInput = {
    id?: SortOrder
    batchId?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
    batch?: BatchOrderByWithRelationInput
  }

  export type ReportWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    batchId?: IntFilter<"Report"> | number
    summary?: JsonFilter<"Report">
    createdAt?: DateTimeFilter<"Report"> | Date | string
    batch?: XOR<BatchScalarRelationFilter, BatchWhereInput>
  }, "id">

  export type ReportOrderByWithAggregationInput = {
    id?: SortOrder
    batchId?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
    _count?: ReportCountOrderByAggregateInput
    _avg?: ReportAvgOrderByAggregateInput
    _max?: ReportMaxOrderByAggregateInput
    _min?: ReportMinOrderByAggregateInput
    _sum?: ReportSumOrderByAggregateInput
  }

  export type ReportScalarWhereWithAggregatesInput = {
    AND?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    OR?: ReportScalarWhereWithAggregatesInput[]
    NOT?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Report"> | number
    batchId?: IntWithAggregatesFilter<"Report"> | number
    summary?: JsonWithAggregatesFilter<"Report">
    createdAt?: DateTimeWithAggregatesFilter<"Report"> | Date | string
  }

  export type RoleWhereInput = {
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    id?: IntFilter<"Role"> | number
    name?: StringFilter<"Role"> | string
    users?: UserListRelationFilter
  }

  export type RoleOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    users?: UserOrderByRelationAggregateInput
  }

  export type RoleWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    users?: UserListRelationFilter
  }, "id" | "name">

  export type RoleOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: RoleCountOrderByAggregateInput
    _avg?: RoleAvgOrderByAggregateInput
    _max?: RoleMaxOrderByAggregateInput
    _min?: RoleMinOrderByAggregateInput
    _sum?: RoleSumOrderByAggregateInput
  }

  export type RoleScalarWhereWithAggregatesInput = {
    AND?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    OR?: RoleScalarWhereWithAggregatesInput[]
    NOT?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Role"> | number
    name?: StringWithAggregatesFilter<"Role"> | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    email?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    password?: StringFilter<"User"> | string
    roleId?: IntFilter<"User"> | number
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    password?: SortOrder
    roleId?: SortOrder
    role?: RoleOrderByWithRelationInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    password?: StringFilter<"User"> | string
    roleId?: IntFilter<"User"> | number
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    password?: SortOrder
    roleId?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    email?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    password?: StringWithAggregatesFilter<"User"> | string
    roleId?: IntWithAggregatesFilter<"User"> | number
  }

  export type MaterialCategoryCreateInput = {
    name: string
    materialTypes?: MaterialTypeCreateNestedManyWithoutCategoryInput
  }

  export type MaterialCategoryUncheckedCreateInput = {
    id?: number
    name: string
    materialTypes?: MaterialTypeUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type MaterialCategoryUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    materialTypes?: MaterialTypeUpdateManyWithoutCategoryNestedInput
  }

  export type MaterialCategoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    materialTypes?: MaterialTypeUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type MaterialCategoryCreateManyInput = {
    id?: number
    name: string
  }

  export type MaterialCategoryUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type MaterialCategoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type MaterialTypeCreateInput = {
    name: string
    category: MaterialCategoryCreateNestedOneWithoutMaterialTypesInput
    samples?: SampleCreateNestedManyWithoutMaterialTypeInput
    testTypes?: TestTypeCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeUncheckedCreateInput = {
    id?: number
    categoryId: number
    name: string
    samples?: SampleUncheckedCreateNestedManyWithoutMaterialTypeInput
    testTypes?: TestTypeUncheckedCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: MaterialCategoryUpdateOneRequiredWithoutMaterialTypesNestedInput
    samples?: SampleUpdateManyWithoutMaterialTypeNestedInput
    testTypes?: TestTypeUpdateManyWithoutMaterialTypeNestedInput
  }

  export type MaterialTypeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    samples?: SampleUncheckedUpdateManyWithoutMaterialTypeNestedInput
    testTypes?: TestTypeUncheckedUpdateManyWithoutMaterialTypeNestedInput
  }

  export type MaterialTypeCreateManyInput = {
    id?: number
    categoryId: number
    name: string
  }

  export type MaterialTypeUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type MaterialTypeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type GostCreateInput = {
    code: string
    title: string
    testTypes?: TestTypeCreateNestedManyWithoutGostInput
  }

  export type GostUncheckedCreateInput = {
    id?: number
    code: string
    title: string
    testTypes?: TestTypeUncheckedCreateNestedManyWithoutGostInput
  }

  export type GostUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    testTypes?: TestTypeUpdateManyWithoutGostNestedInput
  }

  export type GostUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    testTypes?: TestTypeUncheckedUpdateManyWithoutGostNestedInput
  }

  export type GostCreateManyInput = {
    id?: number
    code: string
    title: string
  }

  export type GostUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
  }

  export type GostUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
  }

  export type MeasurementUnitCreateInput = {
    name: string
    symbol: string
    parameters?: TestParameterCreateNestedManyWithoutUnitInput
  }

  export type MeasurementUnitUncheckedCreateInput = {
    id?: number
    name: string
    symbol: string
    parameters?: TestParameterUncheckedCreateNestedManyWithoutUnitInput
  }

  export type MeasurementUnitUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    parameters?: TestParameterUpdateManyWithoutUnitNestedInput
  }

  export type MeasurementUnitUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
    parameters?: TestParameterUncheckedUpdateManyWithoutUnitNestedInput
  }

  export type MeasurementUnitCreateManyInput = {
    id?: number
    name: string
    symbol: string
  }

  export type MeasurementUnitUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
  }

  export type MeasurementUnitUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
  }

  export type TestTypeCreateInput = {
    name: string
    tests?: TestCreateNestedManyWithoutTestTypeInput
    parameters?: TestParameterCreateNestedManyWithoutTestTypeInput
    gost: GostCreateNestedOneWithoutTestTypesInput
    materialType: MaterialTypeCreateNestedOneWithoutTestTypesInput
  }

  export type TestTypeUncheckedCreateInput = {
    id?: number
    materialTypeId: number
    gostId: number
    name: string
    tests?: TestUncheckedCreateNestedManyWithoutTestTypeInput
    parameters?: TestParameterUncheckedCreateNestedManyWithoutTestTypeInput
  }

  export type TestTypeUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUpdateManyWithoutTestTypeNestedInput
    parameters?: TestParameterUpdateManyWithoutTestTypeNestedInput
    gost?: GostUpdateOneRequiredWithoutTestTypesNestedInput
    materialType?: MaterialTypeUpdateOneRequiredWithoutTestTypesNestedInput
  }

  export type TestTypeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    gostId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUncheckedUpdateManyWithoutTestTypeNestedInput
    parameters?: TestParameterUncheckedUpdateManyWithoutTestTypeNestedInput
  }

  export type TestTypeCreateManyInput = {
    id?: number
    materialTypeId: number
    gostId: number
    name: string
  }

  export type TestTypeUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestTypeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    gostId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestParameterCreateInput = {
    name: string
    normative?: NormativeCreateNestedOneWithoutParameterInput
    testType: TestTypeCreateNestedOneWithoutParametersInput
    unit: MeasurementUnitCreateNestedOneWithoutParametersInput
    results?: TestResultCreateNestedManyWithoutParameterInput
  }

  export type TestParameterUncheckedCreateInput = {
    id?: number
    testTypeId: number
    unitId: number
    name: string
    normative?: NormativeUncheckedCreateNestedOneWithoutParameterInput
    results?: TestResultUncheckedCreateNestedManyWithoutParameterInput
  }

  export type TestParameterUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUpdateOneWithoutParameterNestedInput
    testType?: TestTypeUpdateOneRequiredWithoutParametersNestedInput
    unit?: MeasurementUnitUpdateOneRequiredWithoutParametersNestedInput
    results?: TestResultUpdateManyWithoutParameterNestedInput
  }

  export type TestParameterUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    unitId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUncheckedUpdateOneWithoutParameterNestedInput
    results?: TestResultUncheckedUpdateManyWithoutParameterNestedInput
  }

  export type TestParameterCreateManyInput = {
    id?: number
    testTypeId: number
    unitId: number
    name: string
  }

  export type TestParameterUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestParameterUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    unitId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type NormativeCreateInput = {
    minValue?: number | null
    maxValue?: number | null
    parameter: TestParameterCreateNestedOneWithoutNormativeInput
  }

  export type NormativeUncheckedCreateInput = {
    id?: number
    parameterId: number
    minValue?: number | null
    maxValue?: number | null
  }

  export type NormativeUpdateInput = {
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    parameter?: TestParameterUpdateOneRequiredWithoutNormativeNestedInput
  }

  export type NormativeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    parameterId?: IntFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type NormativeCreateManyInput = {
    id?: number
    parameterId: number
    minValue?: number | null
    maxValue?: number | null
  }

  export type NormativeUpdateManyMutationInput = {
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type NormativeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    parameterId?: IntFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type RawMaterialCreateInput = {
    name: string
    batches?: BatchCreateNestedManyWithoutRawMaterialInput
  }

  export type RawMaterialUncheckedCreateInput = {
    id?: number
    name: string
    batches?: BatchUncheckedCreateNestedManyWithoutRawMaterialInput
  }

  export type RawMaterialUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    batches?: BatchUpdateManyWithoutRawMaterialNestedInput
  }

  export type RawMaterialUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    batches?: BatchUncheckedUpdateManyWithoutRawMaterialNestedInput
  }

  export type RawMaterialCreateManyInput = {
    id?: number
    name: string
  }

  export type RawMaterialUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type RawMaterialUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type BatchCreateInput = {
    productionDate: Date | string
    createdAt?: Date | string
    rawMaterial: RawMaterialCreateNestedOneWithoutBatchesInput
    reports?: ReportCreateNestedManyWithoutBatchInput
    samples?: SampleCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateInput = {
    id?: number
    productionDate: Date | string
    createdAt?: Date | string
    rawMaterialId: number
    reports?: ReportUncheckedCreateNestedManyWithoutBatchInput
    samples?: SampleUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchUpdateInput = {
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rawMaterial?: RawMaterialUpdateOneRequiredWithoutBatchesNestedInput
    reports?: ReportUpdateManyWithoutBatchNestedInput
    samples?: SampleUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rawMaterialId?: IntFieldUpdateOperationsInput | number
    reports?: ReportUncheckedUpdateManyWithoutBatchNestedInput
    samples?: SampleUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type BatchCreateManyInput = {
    id?: number
    productionDate: Date | string
    createdAt?: Date | string
    rawMaterialId: number
  }

  export type BatchUpdateManyMutationInput = {
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatchUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rawMaterialId?: IntFieldUpdateOperationsInput | number
  }

  export type SampleCreateInput = {
    name: string
    createdAt?: Date | string
    batch: BatchCreateNestedOneWithoutSamplesInput
    materialType: MaterialTypeCreateNestedOneWithoutSamplesInput
    tests?: TestCreateNestedManyWithoutSampleInput
  }

  export type SampleUncheckedCreateInput = {
    id?: number
    batchId: number
    materialTypeId: number
    name: string
    createdAt?: Date | string
    tests?: TestUncheckedCreateNestedManyWithoutSampleInput
  }

  export type SampleUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutSamplesNestedInput
    materialType?: MaterialTypeUpdateOneRequiredWithoutSamplesNestedInput
    tests?: TestUpdateManyWithoutSampleNestedInput
  }

  export type SampleUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    batchId?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tests?: TestUncheckedUpdateManyWithoutSampleNestedInput
  }

  export type SampleCreateManyInput = {
    id?: number
    batchId: number
    materialTypeId: number
    name: string
    createdAt?: Date | string
  }

  export type SampleUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SampleUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    batchId?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestCreateInput = {
    createdAt?: Date | string
    alerts?: AlertCreateNestedManyWithoutTestInput
    sample: SampleCreateNestedOneWithoutTestsInput
    testType: TestTypeCreateNestedOneWithoutTestsInput
    results?: TestResultCreateNestedManyWithoutTestInput
  }

  export type TestUncheckedCreateInput = {
    id?: number
    createdAt?: Date | string
    sampleId: number
    testTypeId: number
    alerts?: AlertUncheckedCreateNestedManyWithoutTestInput
    results?: TestResultUncheckedCreateNestedManyWithoutTestInput
  }

  export type TestUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUpdateManyWithoutTestNestedInput
    sample?: SampleUpdateOneRequiredWithoutTestsNestedInput
    testType?: TestTypeUpdateOneRequiredWithoutTestsNestedInput
    results?: TestResultUpdateManyWithoutTestNestedInput
  }

  export type TestUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sampleId?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    alerts?: AlertUncheckedUpdateManyWithoutTestNestedInput
    results?: TestResultUncheckedUpdateManyWithoutTestNestedInput
  }

  export type TestCreateManyInput = {
    id?: number
    createdAt?: Date | string
    sampleId: number
    testTypeId: number
  }

  export type TestUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sampleId?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
  }

  export type TestResultCreateInput = {
    value: number
    isPassed: boolean
    createdAt?: Date | string
    parameter: TestParameterCreateNestedOneWithoutResultsInput
    test: TestCreateNestedOneWithoutResultsInput
  }

  export type TestResultUncheckedCreateInput = {
    id?: number
    testId: number
    parameterId: number
    value: number
    isPassed: boolean
    createdAt?: Date | string
  }

  export type TestResultUpdateInput = {
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parameter?: TestParameterUpdateOneRequiredWithoutResultsNestedInput
    test?: TestUpdateOneRequiredWithoutResultsNestedInput
  }

  export type TestResultUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    parameterId?: IntFieldUpdateOperationsInput | number
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestResultCreateManyInput = {
    id?: number
    testId: number
    parameterId: number
    value: number
    isPassed: boolean
    createdAt?: Date | string
  }

  export type TestResultUpdateManyMutationInput = {
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestResultUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    parameterId?: IntFieldUpdateOperationsInput | number
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateInput = {
    message: string
    createdAt?: Date | string
    severity: AlertSeverityCreateNestedOneWithoutAlertsInput
    test: TestCreateNestedOneWithoutAlertsInput
  }

  export type AlertUncheckedCreateInput = {
    id?: number
    testId: number
    message: string
    createdAt?: Date | string
    severityId: number
  }

  export type AlertUpdateInput = {
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    severity?: AlertSeverityUpdateOneRequiredWithoutAlertsNestedInput
    test?: TestUpdateOneRequiredWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    severityId?: IntFieldUpdateOperationsInput | number
  }

  export type AlertCreateManyInput = {
    id?: number
    testId: number
    message: string
    createdAt?: Date | string
    severityId: number
  }

  export type AlertUpdateManyMutationInput = {
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    severityId?: IntFieldUpdateOperationsInput | number
  }

  export type AlertSeverityCreateInput = {
    name: string
    alerts?: AlertCreateNestedManyWithoutSeverityInput
  }

  export type AlertSeverityUncheckedCreateInput = {
    id?: number
    name: string
    alerts?: AlertUncheckedCreateNestedManyWithoutSeverityInput
  }

  export type AlertSeverityUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    alerts?: AlertUpdateManyWithoutSeverityNestedInput
  }

  export type AlertSeverityUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    alerts?: AlertUncheckedUpdateManyWithoutSeverityNestedInput
  }

  export type AlertSeverityCreateManyInput = {
    id?: number
    name: string
  }

  export type AlertSeverityUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type AlertSeverityUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type ReportCreateInput = {
    summary: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    batch: BatchCreateNestedOneWithoutReportsInput
  }

  export type ReportUncheckedCreateInput = {
    id?: number
    batchId: number
    summary: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportUpdateInput = {
    summary?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutReportsNestedInput
  }

  export type ReportUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    batchId?: IntFieldUpdateOperationsInput | number
    summary?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportCreateManyInput = {
    id?: number
    batchId: number
    summary: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportUpdateManyMutationInput = {
    summary?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    batchId?: IntFieldUpdateOperationsInput | number
    summary?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleCreateInput = {
    name: string
    users?: UserCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateInput = {
    id?: number
    name: string
    users?: UserUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    users?: UserUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    users?: UserUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RoleCreateManyInput = {
    id?: number
    name: string
  }

  export type RoleUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type RoleUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type UserCreateInput = {
    email: string
    name: string
    createdAt?: Date | string
    password: string
    role: RoleCreateNestedOneWithoutUsersInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    email: string
    name: string
    createdAt?: Date | string
    password: string
    roleId: number
  }

  export type UserUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roleId?: IntFieldUpdateOperationsInput | number
  }

  export type UserCreateManyInput = {
    id?: number
    email: string
    name: string
    createdAt?: Date | string
    password: string
    roleId: number
  }

  export type UserUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roleId?: IntFieldUpdateOperationsInput | number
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

  export type MaterialTypeListRelationFilter = {
    every?: MaterialTypeWhereInput
    some?: MaterialTypeWhereInput
    none?: MaterialTypeWhereInput
  }

  export type MaterialTypeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MaterialCategoryCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type MaterialCategoryAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type MaterialCategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type MaterialCategoryMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type MaterialCategorySumOrderByAggregateInput = {
    id?: SortOrder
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

  export type MaterialCategoryScalarRelationFilter = {
    is?: MaterialCategoryWhereInput
    isNot?: MaterialCategoryWhereInput
  }

  export type SampleListRelationFilter = {
    every?: SampleWhereInput
    some?: SampleWhereInput
    none?: SampleWhereInput
  }

  export type TestTypeListRelationFilter = {
    every?: TestTypeWhereInput
    some?: TestTypeWhereInput
    none?: TestTypeWhereInput
  }

  export type SampleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TestTypeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MaterialTypeCategoryIdNameCompoundUniqueInput = {
    categoryId: number
    name: string
  }

  export type MaterialTypeCountOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
    name?: SortOrder
  }

  export type MaterialTypeAvgOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
  }

  export type MaterialTypeMaxOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
    name?: SortOrder
  }

  export type MaterialTypeMinOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
    name?: SortOrder
  }

  export type MaterialTypeSumOrderByAggregateInput = {
    id?: SortOrder
    categoryId?: SortOrder
  }

  export type GostCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
  }

  export type GostAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type GostMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
  }

  export type GostMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    title?: SortOrder
  }

  export type GostSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TestParameterListRelationFilter = {
    every?: TestParameterWhereInput
    some?: TestParameterWhereInput
    none?: TestParameterWhereInput
  }

  export type TestParameterOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MeasurementUnitCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
  }

  export type MeasurementUnitAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type MeasurementUnitMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
  }

  export type MeasurementUnitMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    symbol?: SortOrder
  }

  export type MeasurementUnitSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TestListRelationFilter = {
    every?: TestWhereInput
    some?: TestWhereInput
    none?: TestWhereInput
  }

  export type GostScalarRelationFilter = {
    is?: GostWhereInput
    isNot?: GostWhereInput
  }

  export type MaterialTypeScalarRelationFilter = {
    is?: MaterialTypeWhereInput
    isNot?: MaterialTypeWhereInput
  }

  export type TestOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TestTypeMaterialTypeIdNameCompoundUniqueInput = {
    materialTypeId: number
    name: string
  }

  export type TestTypeCountOrderByAggregateInput = {
    id?: SortOrder
    materialTypeId?: SortOrder
    gostId?: SortOrder
    name?: SortOrder
  }

  export type TestTypeAvgOrderByAggregateInput = {
    id?: SortOrder
    materialTypeId?: SortOrder
    gostId?: SortOrder
  }

  export type TestTypeMaxOrderByAggregateInput = {
    id?: SortOrder
    materialTypeId?: SortOrder
    gostId?: SortOrder
    name?: SortOrder
  }

  export type TestTypeMinOrderByAggregateInput = {
    id?: SortOrder
    materialTypeId?: SortOrder
    gostId?: SortOrder
    name?: SortOrder
  }

  export type TestTypeSumOrderByAggregateInput = {
    id?: SortOrder
    materialTypeId?: SortOrder
    gostId?: SortOrder
  }

  export type NormativeNullableScalarRelationFilter = {
    is?: NormativeWhereInput | null
    isNot?: NormativeWhereInput | null
  }

  export type TestTypeScalarRelationFilter = {
    is?: TestTypeWhereInput
    isNot?: TestTypeWhereInput
  }

  export type MeasurementUnitScalarRelationFilter = {
    is?: MeasurementUnitWhereInput
    isNot?: MeasurementUnitWhereInput
  }

  export type TestResultListRelationFilter = {
    every?: TestResultWhereInput
    some?: TestResultWhereInput
    none?: TestResultWhereInput
  }

  export type TestResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TestParameterTestTypeIdNameCompoundUniqueInput = {
    testTypeId: number
    name: string
  }

  export type TestParameterCountOrderByAggregateInput = {
    id?: SortOrder
    testTypeId?: SortOrder
    unitId?: SortOrder
    name?: SortOrder
  }

  export type TestParameterAvgOrderByAggregateInput = {
    id?: SortOrder
    testTypeId?: SortOrder
    unitId?: SortOrder
  }

  export type TestParameterMaxOrderByAggregateInput = {
    id?: SortOrder
    testTypeId?: SortOrder
    unitId?: SortOrder
    name?: SortOrder
  }

  export type TestParameterMinOrderByAggregateInput = {
    id?: SortOrder
    testTypeId?: SortOrder
    unitId?: SortOrder
    name?: SortOrder
  }

  export type TestParameterSumOrderByAggregateInput = {
    id?: SortOrder
    testTypeId?: SortOrder
    unitId?: SortOrder
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type TestParameterScalarRelationFilter = {
    is?: TestParameterWhereInput
    isNot?: TestParameterWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type NormativeCountOrderByAggregateInput = {
    id?: SortOrder
    parameterId?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
  }

  export type NormativeAvgOrderByAggregateInput = {
    id?: SortOrder
    parameterId?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
  }

  export type NormativeMaxOrderByAggregateInput = {
    id?: SortOrder
    parameterId?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
  }

  export type NormativeMinOrderByAggregateInput = {
    id?: SortOrder
    parameterId?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
  }

  export type NormativeSumOrderByAggregateInput = {
    id?: SortOrder
    parameterId?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type BatchListRelationFilter = {
    every?: BatchWhereInput
    some?: BatchWhereInput
    none?: BatchWhereInput
  }

  export type BatchOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RawMaterialCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type RawMaterialAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RawMaterialMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type RawMaterialMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type RawMaterialSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type RawMaterialScalarRelationFilter = {
    is?: RawMaterialWhereInput
    isNot?: RawMaterialWhereInput
  }

  export type ReportListRelationFilter = {
    every?: ReportWhereInput
    some?: ReportWhereInput
    none?: ReportWhereInput
  }

  export type ReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BatchCountOrderByAggregateInput = {
    id?: SortOrder
    productionDate?: SortOrder
    createdAt?: SortOrder
    rawMaterialId?: SortOrder
  }

  export type BatchAvgOrderByAggregateInput = {
    id?: SortOrder
    rawMaterialId?: SortOrder
  }

  export type BatchMaxOrderByAggregateInput = {
    id?: SortOrder
    productionDate?: SortOrder
    createdAt?: SortOrder
    rawMaterialId?: SortOrder
  }

  export type BatchMinOrderByAggregateInput = {
    id?: SortOrder
    productionDate?: SortOrder
    createdAt?: SortOrder
    rawMaterialId?: SortOrder
  }

  export type BatchSumOrderByAggregateInput = {
    id?: SortOrder
    rawMaterialId?: SortOrder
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

  export type BatchScalarRelationFilter = {
    is?: BatchWhereInput
    isNot?: BatchWhereInput
  }

  export type SampleCountOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    materialTypeId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type SampleAvgOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    materialTypeId?: SortOrder
  }

  export type SampleMaxOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    materialTypeId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type SampleMinOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    materialTypeId?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type SampleSumOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    materialTypeId?: SortOrder
  }

  export type AlertListRelationFilter = {
    every?: AlertWhereInput
    some?: AlertWhereInput
    none?: AlertWhereInput
  }

  export type SampleScalarRelationFilter = {
    is?: SampleWhereInput
    isNot?: SampleWhereInput
  }

  export type AlertOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TestCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    sampleId?: SortOrder
    testTypeId?: SortOrder
  }

  export type TestAvgOrderByAggregateInput = {
    id?: SortOrder
    sampleId?: SortOrder
    testTypeId?: SortOrder
  }

  export type TestMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    sampleId?: SortOrder
    testTypeId?: SortOrder
  }

  export type TestMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    sampleId?: SortOrder
    testTypeId?: SortOrder
  }

  export type TestSumOrderByAggregateInput = {
    id?: SortOrder
    sampleId?: SortOrder
    testTypeId?: SortOrder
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type TestScalarRelationFilter = {
    is?: TestWhereInput
    isNot?: TestWhereInput
  }

  export type TestResultTestIdParameterIdCompoundUniqueInput = {
    testId: number
    parameterId: number
  }

  export type TestResultCountOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    parameterId?: SortOrder
    value?: SortOrder
    isPassed?: SortOrder
    createdAt?: SortOrder
  }

  export type TestResultAvgOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    parameterId?: SortOrder
    value?: SortOrder
  }

  export type TestResultMaxOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    parameterId?: SortOrder
    value?: SortOrder
    isPassed?: SortOrder
    createdAt?: SortOrder
  }

  export type TestResultMinOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    parameterId?: SortOrder
    value?: SortOrder
    isPassed?: SortOrder
    createdAt?: SortOrder
  }

  export type TestResultSumOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    parameterId?: SortOrder
    value?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type AlertSeverityScalarRelationFilter = {
    is?: AlertSeverityWhereInput
    isNot?: AlertSeverityWhereInput
  }

  export type AlertCountOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
    severityId?: SortOrder
  }

  export type AlertAvgOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    severityId?: SortOrder
  }

  export type AlertMaxOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
    severityId?: SortOrder
  }

  export type AlertMinOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
    severityId?: SortOrder
  }

  export type AlertSumOrderByAggregateInput = {
    id?: SortOrder
    testId?: SortOrder
    severityId?: SortOrder
  }

  export type AlertSeverityCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type AlertSeverityAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type AlertSeverityMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type AlertSeverityMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type AlertSeveritySumOrderByAggregateInput = {
    id?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ReportCountOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    summary?: SortOrder
    createdAt?: SortOrder
  }

  export type ReportAvgOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
  }

  export type ReportMaxOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
  }

  export type ReportMinOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
  }

  export type ReportSumOrderByAggregateInput = {
    id?: SortOrder
    batchId?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoleCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type RoleAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RoleMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type RoleMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type RoleSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RoleScalarRelationFilter = {
    is?: RoleWhereInput
    isNot?: RoleWhereInput
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    password?: SortOrder
    roleId?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    password?: SortOrder
    roleId?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    password?: SortOrder
    roleId?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type MaterialTypeCreateNestedManyWithoutCategoryInput = {
    create?: XOR<MaterialTypeCreateWithoutCategoryInput, MaterialTypeUncheckedCreateWithoutCategoryInput> | MaterialTypeCreateWithoutCategoryInput[] | MaterialTypeUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutCategoryInput | MaterialTypeCreateOrConnectWithoutCategoryInput[]
    createMany?: MaterialTypeCreateManyCategoryInputEnvelope
    connect?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
  }

  export type MaterialTypeUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<MaterialTypeCreateWithoutCategoryInput, MaterialTypeUncheckedCreateWithoutCategoryInput> | MaterialTypeCreateWithoutCategoryInput[] | MaterialTypeUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutCategoryInput | MaterialTypeCreateOrConnectWithoutCategoryInput[]
    createMany?: MaterialTypeCreateManyCategoryInputEnvelope
    connect?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type MaterialTypeUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<MaterialTypeCreateWithoutCategoryInput, MaterialTypeUncheckedCreateWithoutCategoryInput> | MaterialTypeCreateWithoutCategoryInput[] | MaterialTypeUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutCategoryInput | MaterialTypeCreateOrConnectWithoutCategoryInput[]
    upsert?: MaterialTypeUpsertWithWhereUniqueWithoutCategoryInput | MaterialTypeUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: MaterialTypeCreateManyCategoryInputEnvelope
    set?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    disconnect?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    delete?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    connect?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    update?: MaterialTypeUpdateWithWhereUniqueWithoutCategoryInput | MaterialTypeUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: MaterialTypeUpdateManyWithWhereWithoutCategoryInput | MaterialTypeUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: MaterialTypeScalarWhereInput | MaterialTypeScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MaterialTypeUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<MaterialTypeCreateWithoutCategoryInput, MaterialTypeUncheckedCreateWithoutCategoryInput> | MaterialTypeCreateWithoutCategoryInput[] | MaterialTypeUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutCategoryInput | MaterialTypeCreateOrConnectWithoutCategoryInput[]
    upsert?: MaterialTypeUpsertWithWhereUniqueWithoutCategoryInput | MaterialTypeUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: MaterialTypeCreateManyCategoryInputEnvelope
    set?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    disconnect?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    delete?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    connect?: MaterialTypeWhereUniqueInput | MaterialTypeWhereUniqueInput[]
    update?: MaterialTypeUpdateWithWhereUniqueWithoutCategoryInput | MaterialTypeUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: MaterialTypeUpdateManyWithWhereWithoutCategoryInput | MaterialTypeUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: MaterialTypeScalarWhereInput | MaterialTypeScalarWhereInput[]
  }

  export type MaterialCategoryCreateNestedOneWithoutMaterialTypesInput = {
    create?: XOR<MaterialCategoryCreateWithoutMaterialTypesInput, MaterialCategoryUncheckedCreateWithoutMaterialTypesInput>
    connectOrCreate?: MaterialCategoryCreateOrConnectWithoutMaterialTypesInput
    connect?: MaterialCategoryWhereUniqueInput
  }

  export type SampleCreateNestedManyWithoutMaterialTypeInput = {
    create?: XOR<SampleCreateWithoutMaterialTypeInput, SampleUncheckedCreateWithoutMaterialTypeInput> | SampleCreateWithoutMaterialTypeInput[] | SampleUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutMaterialTypeInput | SampleCreateOrConnectWithoutMaterialTypeInput[]
    createMany?: SampleCreateManyMaterialTypeInputEnvelope
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
  }

  export type TestTypeCreateNestedManyWithoutMaterialTypeInput = {
    create?: XOR<TestTypeCreateWithoutMaterialTypeInput, TestTypeUncheckedCreateWithoutMaterialTypeInput> | TestTypeCreateWithoutMaterialTypeInput[] | TestTypeUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutMaterialTypeInput | TestTypeCreateOrConnectWithoutMaterialTypeInput[]
    createMany?: TestTypeCreateManyMaterialTypeInputEnvelope
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
  }

  export type SampleUncheckedCreateNestedManyWithoutMaterialTypeInput = {
    create?: XOR<SampleCreateWithoutMaterialTypeInput, SampleUncheckedCreateWithoutMaterialTypeInput> | SampleCreateWithoutMaterialTypeInput[] | SampleUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutMaterialTypeInput | SampleCreateOrConnectWithoutMaterialTypeInput[]
    createMany?: SampleCreateManyMaterialTypeInputEnvelope
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
  }

  export type TestTypeUncheckedCreateNestedManyWithoutMaterialTypeInput = {
    create?: XOR<TestTypeCreateWithoutMaterialTypeInput, TestTypeUncheckedCreateWithoutMaterialTypeInput> | TestTypeCreateWithoutMaterialTypeInput[] | TestTypeUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutMaterialTypeInput | TestTypeCreateOrConnectWithoutMaterialTypeInput[]
    createMany?: TestTypeCreateManyMaterialTypeInputEnvelope
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
  }

  export type MaterialCategoryUpdateOneRequiredWithoutMaterialTypesNestedInput = {
    create?: XOR<MaterialCategoryCreateWithoutMaterialTypesInput, MaterialCategoryUncheckedCreateWithoutMaterialTypesInput>
    connectOrCreate?: MaterialCategoryCreateOrConnectWithoutMaterialTypesInput
    upsert?: MaterialCategoryUpsertWithoutMaterialTypesInput
    connect?: MaterialCategoryWhereUniqueInput
    update?: XOR<XOR<MaterialCategoryUpdateToOneWithWhereWithoutMaterialTypesInput, MaterialCategoryUpdateWithoutMaterialTypesInput>, MaterialCategoryUncheckedUpdateWithoutMaterialTypesInput>
  }

  export type SampleUpdateManyWithoutMaterialTypeNestedInput = {
    create?: XOR<SampleCreateWithoutMaterialTypeInput, SampleUncheckedCreateWithoutMaterialTypeInput> | SampleCreateWithoutMaterialTypeInput[] | SampleUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutMaterialTypeInput | SampleCreateOrConnectWithoutMaterialTypeInput[]
    upsert?: SampleUpsertWithWhereUniqueWithoutMaterialTypeInput | SampleUpsertWithWhereUniqueWithoutMaterialTypeInput[]
    createMany?: SampleCreateManyMaterialTypeInputEnvelope
    set?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    disconnect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    delete?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    update?: SampleUpdateWithWhereUniqueWithoutMaterialTypeInput | SampleUpdateWithWhereUniqueWithoutMaterialTypeInput[]
    updateMany?: SampleUpdateManyWithWhereWithoutMaterialTypeInput | SampleUpdateManyWithWhereWithoutMaterialTypeInput[]
    deleteMany?: SampleScalarWhereInput | SampleScalarWhereInput[]
  }

  export type TestTypeUpdateManyWithoutMaterialTypeNestedInput = {
    create?: XOR<TestTypeCreateWithoutMaterialTypeInput, TestTypeUncheckedCreateWithoutMaterialTypeInput> | TestTypeCreateWithoutMaterialTypeInput[] | TestTypeUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutMaterialTypeInput | TestTypeCreateOrConnectWithoutMaterialTypeInput[]
    upsert?: TestTypeUpsertWithWhereUniqueWithoutMaterialTypeInput | TestTypeUpsertWithWhereUniqueWithoutMaterialTypeInput[]
    createMany?: TestTypeCreateManyMaterialTypeInputEnvelope
    set?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    disconnect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    delete?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    update?: TestTypeUpdateWithWhereUniqueWithoutMaterialTypeInput | TestTypeUpdateWithWhereUniqueWithoutMaterialTypeInput[]
    updateMany?: TestTypeUpdateManyWithWhereWithoutMaterialTypeInput | TestTypeUpdateManyWithWhereWithoutMaterialTypeInput[]
    deleteMany?: TestTypeScalarWhereInput | TestTypeScalarWhereInput[]
  }

  export type SampleUncheckedUpdateManyWithoutMaterialTypeNestedInput = {
    create?: XOR<SampleCreateWithoutMaterialTypeInput, SampleUncheckedCreateWithoutMaterialTypeInput> | SampleCreateWithoutMaterialTypeInput[] | SampleUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutMaterialTypeInput | SampleCreateOrConnectWithoutMaterialTypeInput[]
    upsert?: SampleUpsertWithWhereUniqueWithoutMaterialTypeInput | SampleUpsertWithWhereUniqueWithoutMaterialTypeInput[]
    createMany?: SampleCreateManyMaterialTypeInputEnvelope
    set?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    disconnect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    delete?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    update?: SampleUpdateWithWhereUniqueWithoutMaterialTypeInput | SampleUpdateWithWhereUniqueWithoutMaterialTypeInput[]
    updateMany?: SampleUpdateManyWithWhereWithoutMaterialTypeInput | SampleUpdateManyWithWhereWithoutMaterialTypeInput[]
    deleteMany?: SampleScalarWhereInput | SampleScalarWhereInput[]
  }

  export type TestTypeUncheckedUpdateManyWithoutMaterialTypeNestedInput = {
    create?: XOR<TestTypeCreateWithoutMaterialTypeInput, TestTypeUncheckedCreateWithoutMaterialTypeInput> | TestTypeCreateWithoutMaterialTypeInput[] | TestTypeUncheckedCreateWithoutMaterialTypeInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutMaterialTypeInput | TestTypeCreateOrConnectWithoutMaterialTypeInput[]
    upsert?: TestTypeUpsertWithWhereUniqueWithoutMaterialTypeInput | TestTypeUpsertWithWhereUniqueWithoutMaterialTypeInput[]
    createMany?: TestTypeCreateManyMaterialTypeInputEnvelope
    set?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    disconnect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    delete?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    update?: TestTypeUpdateWithWhereUniqueWithoutMaterialTypeInput | TestTypeUpdateWithWhereUniqueWithoutMaterialTypeInput[]
    updateMany?: TestTypeUpdateManyWithWhereWithoutMaterialTypeInput | TestTypeUpdateManyWithWhereWithoutMaterialTypeInput[]
    deleteMany?: TestTypeScalarWhereInput | TestTypeScalarWhereInput[]
  }

  export type TestTypeCreateNestedManyWithoutGostInput = {
    create?: XOR<TestTypeCreateWithoutGostInput, TestTypeUncheckedCreateWithoutGostInput> | TestTypeCreateWithoutGostInput[] | TestTypeUncheckedCreateWithoutGostInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutGostInput | TestTypeCreateOrConnectWithoutGostInput[]
    createMany?: TestTypeCreateManyGostInputEnvelope
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
  }

  export type TestTypeUncheckedCreateNestedManyWithoutGostInput = {
    create?: XOR<TestTypeCreateWithoutGostInput, TestTypeUncheckedCreateWithoutGostInput> | TestTypeCreateWithoutGostInput[] | TestTypeUncheckedCreateWithoutGostInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutGostInput | TestTypeCreateOrConnectWithoutGostInput[]
    createMany?: TestTypeCreateManyGostInputEnvelope
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
  }

  export type TestTypeUpdateManyWithoutGostNestedInput = {
    create?: XOR<TestTypeCreateWithoutGostInput, TestTypeUncheckedCreateWithoutGostInput> | TestTypeCreateWithoutGostInput[] | TestTypeUncheckedCreateWithoutGostInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutGostInput | TestTypeCreateOrConnectWithoutGostInput[]
    upsert?: TestTypeUpsertWithWhereUniqueWithoutGostInput | TestTypeUpsertWithWhereUniqueWithoutGostInput[]
    createMany?: TestTypeCreateManyGostInputEnvelope
    set?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    disconnect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    delete?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    update?: TestTypeUpdateWithWhereUniqueWithoutGostInput | TestTypeUpdateWithWhereUniqueWithoutGostInput[]
    updateMany?: TestTypeUpdateManyWithWhereWithoutGostInput | TestTypeUpdateManyWithWhereWithoutGostInput[]
    deleteMany?: TestTypeScalarWhereInput | TestTypeScalarWhereInput[]
  }

  export type TestTypeUncheckedUpdateManyWithoutGostNestedInput = {
    create?: XOR<TestTypeCreateWithoutGostInput, TestTypeUncheckedCreateWithoutGostInput> | TestTypeCreateWithoutGostInput[] | TestTypeUncheckedCreateWithoutGostInput[]
    connectOrCreate?: TestTypeCreateOrConnectWithoutGostInput | TestTypeCreateOrConnectWithoutGostInput[]
    upsert?: TestTypeUpsertWithWhereUniqueWithoutGostInput | TestTypeUpsertWithWhereUniqueWithoutGostInput[]
    createMany?: TestTypeCreateManyGostInputEnvelope
    set?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    disconnect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    delete?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    connect?: TestTypeWhereUniqueInput | TestTypeWhereUniqueInput[]
    update?: TestTypeUpdateWithWhereUniqueWithoutGostInput | TestTypeUpdateWithWhereUniqueWithoutGostInput[]
    updateMany?: TestTypeUpdateManyWithWhereWithoutGostInput | TestTypeUpdateManyWithWhereWithoutGostInput[]
    deleteMany?: TestTypeScalarWhereInput | TestTypeScalarWhereInput[]
  }

  export type TestParameterCreateNestedManyWithoutUnitInput = {
    create?: XOR<TestParameterCreateWithoutUnitInput, TestParameterUncheckedCreateWithoutUnitInput> | TestParameterCreateWithoutUnitInput[] | TestParameterUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutUnitInput | TestParameterCreateOrConnectWithoutUnitInput[]
    createMany?: TestParameterCreateManyUnitInputEnvelope
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
  }

  export type TestParameterUncheckedCreateNestedManyWithoutUnitInput = {
    create?: XOR<TestParameterCreateWithoutUnitInput, TestParameterUncheckedCreateWithoutUnitInput> | TestParameterCreateWithoutUnitInput[] | TestParameterUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutUnitInput | TestParameterCreateOrConnectWithoutUnitInput[]
    createMany?: TestParameterCreateManyUnitInputEnvelope
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
  }

  export type TestParameterUpdateManyWithoutUnitNestedInput = {
    create?: XOR<TestParameterCreateWithoutUnitInput, TestParameterUncheckedCreateWithoutUnitInput> | TestParameterCreateWithoutUnitInput[] | TestParameterUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutUnitInput | TestParameterCreateOrConnectWithoutUnitInput[]
    upsert?: TestParameterUpsertWithWhereUniqueWithoutUnitInput | TestParameterUpsertWithWhereUniqueWithoutUnitInput[]
    createMany?: TestParameterCreateManyUnitInputEnvelope
    set?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    disconnect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    delete?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    update?: TestParameterUpdateWithWhereUniqueWithoutUnitInput | TestParameterUpdateWithWhereUniqueWithoutUnitInput[]
    updateMany?: TestParameterUpdateManyWithWhereWithoutUnitInput | TestParameterUpdateManyWithWhereWithoutUnitInput[]
    deleteMany?: TestParameterScalarWhereInput | TestParameterScalarWhereInput[]
  }

  export type TestParameterUncheckedUpdateManyWithoutUnitNestedInput = {
    create?: XOR<TestParameterCreateWithoutUnitInput, TestParameterUncheckedCreateWithoutUnitInput> | TestParameterCreateWithoutUnitInput[] | TestParameterUncheckedCreateWithoutUnitInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutUnitInput | TestParameterCreateOrConnectWithoutUnitInput[]
    upsert?: TestParameterUpsertWithWhereUniqueWithoutUnitInput | TestParameterUpsertWithWhereUniqueWithoutUnitInput[]
    createMany?: TestParameterCreateManyUnitInputEnvelope
    set?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    disconnect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    delete?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    update?: TestParameterUpdateWithWhereUniqueWithoutUnitInput | TestParameterUpdateWithWhereUniqueWithoutUnitInput[]
    updateMany?: TestParameterUpdateManyWithWhereWithoutUnitInput | TestParameterUpdateManyWithWhereWithoutUnitInput[]
    deleteMany?: TestParameterScalarWhereInput | TestParameterScalarWhereInput[]
  }

  export type TestCreateNestedManyWithoutTestTypeInput = {
    create?: XOR<TestCreateWithoutTestTypeInput, TestUncheckedCreateWithoutTestTypeInput> | TestCreateWithoutTestTypeInput[] | TestUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestCreateOrConnectWithoutTestTypeInput | TestCreateOrConnectWithoutTestTypeInput[]
    createMany?: TestCreateManyTestTypeInputEnvelope
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
  }

  export type TestParameterCreateNestedManyWithoutTestTypeInput = {
    create?: XOR<TestParameterCreateWithoutTestTypeInput, TestParameterUncheckedCreateWithoutTestTypeInput> | TestParameterCreateWithoutTestTypeInput[] | TestParameterUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutTestTypeInput | TestParameterCreateOrConnectWithoutTestTypeInput[]
    createMany?: TestParameterCreateManyTestTypeInputEnvelope
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
  }

  export type GostCreateNestedOneWithoutTestTypesInput = {
    create?: XOR<GostCreateWithoutTestTypesInput, GostUncheckedCreateWithoutTestTypesInput>
    connectOrCreate?: GostCreateOrConnectWithoutTestTypesInput
    connect?: GostWhereUniqueInput
  }

  export type MaterialTypeCreateNestedOneWithoutTestTypesInput = {
    create?: XOR<MaterialTypeCreateWithoutTestTypesInput, MaterialTypeUncheckedCreateWithoutTestTypesInput>
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutTestTypesInput
    connect?: MaterialTypeWhereUniqueInput
  }

  export type TestUncheckedCreateNestedManyWithoutTestTypeInput = {
    create?: XOR<TestCreateWithoutTestTypeInput, TestUncheckedCreateWithoutTestTypeInput> | TestCreateWithoutTestTypeInput[] | TestUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestCreateOrConnectWithoutTestTypeInput | TestCreateOrConnectWithoutTestTypeInput[]
    createMany?: TestCreateManyTestTypeInputEnvelope
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
  }

  export type TestParameterUncheckedCreateNestedManyWithoutTestTypeInput = {
    create?: XOR<TestParameterCreateWithoutTestTypeInput, TestParameterUncheckedCreateWithoutTestTypeInput> | TestParameterCreateWithoutTestTypeInput[] | TestParameterUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutTestTypeInput | TestParameterCreateOrConnectWithoutTestTypeInput[]
    createMany?: TestParameterCreateManyTestTypeInputEnvelope
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
  }

  export type TestUpdateManyWithoutTestTypeNestedInput = {
    create?: XOR<TestCreateWithoutTestTypeInput, TestUncheckedCreateWithoutTestTypeInput> | TestCreateWithoutTestTypeInput[] | TestUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestCreateOrConnectWithoutTestTypeInput | TestCreateOrConnectWithoutTestTypeInput[]
    upsert?: TestUpsertWithWhereUniqueWithoutTestTypeInput | TestUpsertWithWhereUniqueWithoutTestTypeInput[]
    createMany?: TestCreateManyTestTypeInputEnvelope
    set?: TestWhereUniqueInput | TestWhereUniqueInput[]
    disconnect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    delete?: TestWhereUniqueInput | TestWhereUniqueInput[]
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    update?: TestUpdateWithWhereUniqueWithoutTestTypeInput | TestUpdateWithWhereUniqueWithoutTestTypeInput[]
    updateMany?: TestUpdateManyWithWhereWithoutTestTypeInput | TestUpdateManyWithWhereWithoutTestTypeInput[]
    deleteMany?: TestScalarWhereInput | TestScalarWhereInput[]
  }

  export type TestParameterUpdateManyWithoutTestTypeNestedInput = {
    create?: XOR<TestParameterCreateWithoutTestTypeInput, TestParameterUncheckedCreateWithoutTestTypeInput> | TestParameterCreateWithoutTestTypeInput[] | TestParameterUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutTestTypeInput | TestParameterCreateOrConnectWithoutTestTypeInput[]
    upsert?: TestParameterUpsertWithWhereUniqueWithoutTestTypeInput | TestParameterUpsertWithWhereUniqueWithoutTestTypeInput[]
    createMany?: TestParameterCreateManyTestTypeInputEnvelope
    set?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    disconnect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    delete?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    update?: TestParameterUpdateWithWhereUniqueWithoutTestTypeInput | TestParameterUpdateWithWhereUniqueWithoutTestTypeInput[]
    updateMany?: TestParameterUpdateManyWithWhereWithoutTestTypeInput | TestParameterUpdateManyWithWhereWithoutTestTypeInput[]
    deleteMany?: TestParameterScalarWhereInput | TestParameterScalarWhereInput[]
  }

  export type GostUpdateOneRequiredWithoutTestTypesNestedInput = {
    create?: XOR<GostCreateWithoutTestTypesInput, GostUncheckedCreateWithoutTestTypesInput>
    connectOrCreate?: GostCreateOrConnectWithoutTestTypesInput
    upsert?: GostUpsertWithoutTestTypesInput
    connect?: GostWhereUniqueInput
    update?: XOR<XOR<GostUpdateToOneWithWhereWithoutTestTypesInput, GostUpdateWithoutTestTypesInput>, GostUncheckedUpdateWithoutTestTypesInput>
  }

  export type MaterialTypeUpdateOneRequiredWithoutTestTypesNestedInput = {
    create?: XOR<MaterialTypeCreateWithoutTestTypesInput, MaterialTypeUncheckedCreateWithoutTestTypesInput>
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutTestTypesInput
    upsert?: MaterialTypeUpsertWithoutTestTypesInput
    connect?: MaterialTypeWhereUniqueInput
    update?: XOR<XOR<MaterialTypeUpdateToOneWithWhereWithoutTestTypesInput, MaterialTypeUpdateWithoutTestTypesInput>, MaterialTypeUncheckedUpdateWithoutTestTypesInput>
  }

  export type TestUncheckedUpdateManyWithoutTestTypeNestedInput = {
    create?: XOR<TestCreateWithoutTestTypeInput, TestUncheckedCreateWithoutTestTypeInput> | TestCreateWithoutTestTypeInput[] | TestUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestCreateOrConnectWithoutTestTypeInput | TestCreateOrConnectWithoutTestTypeInput[]
    upsert?: TestUpsertWithWhereUniqueWithoutTestTypeInput | TestUpsertWithWhereUniqueWithoutTestTypeInput[]
    createMany?: TestCreateManyTestTypeInputEnvelope
    set?: TestWhereUniqueInput | TestWhereUniqueInput[]
    disconnect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    delete?: TestWhereUniqueInput | TestWhereUniqueInput[]
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    update?: TestUpdateWithWhereUniqueWithoutTestTypeInput | TestUpdateWithWhereUniqueWithoutTestTypeInput[]
    updateMany?: TestUpdateManyWithWhereWithoutTestTypeInput | TestUpdateManyWithWhereWithoutTestTypeInput[]
    deleteMany?: TestScalarWhereInput | TestScalarWhereInput[]
  }

  export type TestParameterUncheckedUpdateManyWithoutTestTypeNestedInput = {
    create?: XOR<TestParameterCreateWithoutTestTypeInput, TestParameterUncheckedCreateWithoutTestTypeInput> | TestParameterCreateWithoutTestTypeInput[] | TestParameterUncheckedCreateWithoutTestTypeInput[]
    connectOrCreate?: TestParameterCreateOrConnectWithoutTestTypeInput | TestParameterCreateOrConnectWithoutTestTypeInput[]
    upsert?: TestParameterUpsertWithWhereUniqueWithoutTestTypeInput | TestParameterUpsertWithWhereUniqueWithoutTestTypeInput[]
    createMany?: TestParameterCreateManyTestTypeInputEnvelope
    set?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    disconnect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    delete?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    connect?: TestParameterWhereUniqueInput | TestParameterWhereUniqueInput[]
    update?: TestParameterUpdateWithWhereUniqueWithoutTestTypeInput | TestParameterUpdateWithWhereUniqueWithoutTestTypeInput[]
    updateMany?: TestParameterUpdateManyWithWhereWithoutTestTypeInput | TestParameterUpdateManyWithWhereWithoutTestTypeInput[]
    deleteMany?: TestParameterScalarWhereInput | TestParameterScalarWhereInput[]
  }

  export type NormativeCreateNestedOneWithoutParameterInput = {
    create?: XOR<NormativeCreateWithoutParameterInput, NormativeUncheckedCreateWithoutParameterInput>
    connectOrCreate?: NormativeCreateOrConnectWithoutParameterInput
    connect?: NormativeWhereUniqueInput
  }

  export type TestTypeCreateNestedOneWithoutParametersInput = {
    create?: XOR<TestTypeCreateWithoutParametersInput, TestTypeUncheckedCreateWithoutParametersInput>
    connectOrCreate?: TestTypeCreateOrConnectWithoutParametersInput
    connect?: TestTypeWhereUniqueInput
  }

  export type MeasurementUnitCreateNestedOneWithoutParametersInput = {
    create?: XOR<MeasurementUnitCreateWithoutParametersInput, MeasurementUnitUncheckedCreateWithoutParametersInput>
    connectOrCreate?: MeasurementUnitCreateOrConnectWithoutParametersInput
    connect?: MeasurementUnitWhereUniqueInput
  }

  export type TestResultCreateNestedManyWithoutParameterInput = {
    create?: XOR<TestResultCreateWithoutParameterInput, TestResultUncheckedCreateWithoutParameterInput> | TestResultCreateWithoutParameterInput[] | TestResultUncheckedCreateWithoutParameterInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutParameterInput | TestResultCreateOrConnectWithoutParameterInput[]
    createMany?: TestResultCreateManyParameterInputEnvelope
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
  }

  export type NormativeUncheckedCreateNestedOneWithoutParameterInput = {
    create?: XOR<NormativeCreateWithoutParameterInput, NormativeUncheckedCreateWithoutParameterInput>
    connectOrCreate?: NormativeCreateOrConnectWithoutParameterInput
    connect?: NormativeWhereUniqueInput
  }

  export type TestResultUncheckedCreateNestedManyWithoutParameterInput = {
    create?: XOR<TestResultCreateWithoutParameterInput, TestResultUncheckedCreateWithoutParameterInput> | TestResultCreateWithoutParameterInput[] | TestResultUncheckedCreateWithoutParameterInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutParameterInput | TestResultCreateOrConnectWithoutParameterInput[]
    createMany?: TestResultCreateManyParameterInputEnvelope
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
  }

  export type NormativeUpdateOneWithoutParameterNestedInput = {
    create?: XOR<NormativeCreateWithoutParameterInput, NormativeUncheckedCreateWithoutParameterInput>
    connectOrCreate?: NormativeCreateOrConnectWithoutParameterInput
    upsert?: NormativeUpsertWithoutParameterInput
    disconnect?: NormativeWhereInput | boolean
    delete?: NormativeWhereInput | boolean
    connect?: NormativeWhereUniqueInput
    update?: XOR<XOR<NormativeUpdateToOneWithWhereWithoutParameterInput, NormativeUpdateWithoutParameterInput>, NormativeUncheckedUpdateWithoutParameterInput>
  }

  export type TestTypeUpdateOneRequiredWithoutParametersNestedInput = {
    create?: XOR<TestTypeCreateWithoutParametersInput, TestTypeUncheckedCreateWithoutParametersInput>
    connectOrCreate?: TestTypeCreateOrConnectWithoutParametersInput
    upsert?: TestTypeUpsertWithoutParametersInput
    connect?: TestTypeWhereUniqueInput
    update?: XOR<XOR<TestTypeUpdateToOneWithWhereWithoutParametersInput, TestTypeUpdateWithoutParametersInput>, TestTypeUncheckedUpdateWithoutParametersInput>
  }

  export type MeasurementUnitUpdateOneRequiredWithoutParametersNestedInput = {
    create?: XOR<MeasurementUnitCreateWithoutParametersInput, MeasurementUnitUncheckedCreateWithoutParametersInput>
    connectOrCreate?: MeasurementUnitCreateOrConnectWithoutParametersInput
    upsert?: MeasurementUnitUpsertWithoutParametersInput
    connect?: MeasurementUnitWhereUniqueInput
    update?: XOR<XOR<MeasurementUnitUpdateToOneWithWhereWithoutParametersInput, MeasurementUnitUpdateWithoutParametersInput>, MeasurementUnitUncheckedUpdateWithoutParametersInput>
  }

  export type TestResultUpdateManyWithoutParameterNestedInput = {
    create?: XOR<TestResultCreateWithoutParameterInput, TestResultUncheckedCreateWithoutParameterInput> | TestResultCreateWithoutParameterInput[] | TestResultUncheckedCreateWithoutParameterInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutParameterInput | TestResultCreateOrConnectWithoutParameterInput[]
    upsert?: TestResultUpsertWithWhereUniqueWithoutParameterInput | TestResultUpsertWithWhereUniqueWithoutParameterInput[]
    createMany?: TestResultCreateManyParameterInputEnvelope
    set?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    disconnect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    delete?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    update?: TestResultUpdateWithWhereUniqueWithoutParameterInput | TestResultUpdateWithWhereUniqueWithoutParameterInput[]
    updateMany?: TestResultUpdateManyWithWhereWithoutParameterInput | TestResultUpdateManyWithWhereWithoutParameterInput[]
    deleteMany?: TestResultScalarWhereInput | TestResultScalarWhereInput[]
  }

  export type NormativeUncheckedUpdateOneWithoutParameterNestedInput = {
    create?: XOR<NormativeCreateWithoutParameterInput, NormativeUncheckedCreateWithoutParameterInput>
    connectOrCreate?: NormativeCreateOrConnectWithoutParameterInput
    upsert?: NormativeUpsertWithoutParameterInput
    disconnect?: NormativeWhereInput | boolean
    delete?: NormativeWhereInput | boolean
    connect?: NormativeWhereUniqueInput
    update?: XOR<XOR<NormativeUpdateToOneWithWhereWithoutParameterInput, NormativeUpdateWithoutParameterInput>, NormativeUncheckedUpdateWithoutParameterInput>
  }

  export type TestResultUncheckedUpdateManyWithoutParameterNestedInput = {
    create?: XOR<TestResultCreateWithoutParameterInput, TestResultUncheckedCreateWithoutParameterInput> | TestResultCreateWithoutParameterInput[] | TestResultUncheckedCreateWithoutParameterInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutParameterInput | TestResultCreateOrConnectWithoutParameterInput[]
    upsert?: TestResultUpsertWithWhereUniqueWithoutParameterInput | TestResultUpsertWithWhereUniqueWithoutParameterInput[]
    createMany?: TestResultCreateManyParameterInputEnvelope
    set?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    disconnect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    delete?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    update?: TestResultUpdateWithWhereUniqueWithoutParameterInput | TestResultUpdateWithWhereUniqueWithoutParameterInput[]
    updateMany?: TestResultUpdateManyWithWhereWithoutParameterInput | TestResultUpdateManyWithWhereWithoutParameterInput[]
    deleteMany?: TestResultScalarWhereInput | TestResultScalarWhereInput[]
  }

  export type TestParameterCreateNestedOneWithoutNormativeInput = {
    create?: XOR<TestParameterCreateWithoutNormativeInput, TestParameterUncheckedCreateWithoutNormativeInput>
    connectOrCreate?: TestParameterCreateOrConnectWithoutNormativeInput
    connect?: TestParameterWhereUniqueInput
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TestParameterUpdateOneRequiredWithoutNormativeNestedInput = {
    create?: XOR<TestParameterCreateWithoutNormativeInput, TestParameterUncheckedCreateWithoutNormativeInput>
    connectOrCreate?: TestParameterCreateOrConnectWithoutNormativeInput
    upsert?: TestParameterUpsertWithoutNormativeInput
    connect?: TestParameterWhereUniqueInput
    update?: XOR<XOR<TestParameterUpdateToOneWithWhereWithoutNormativeInput, TestParameterUpdateWithoutNormativeInput>, TestParameterUncheckedUpdateWithoutNormativeInput>
  }

  export type BatchCreateNestedManyWithoutRawMaterialInput = {
    create?: XOR<BatchCreateWithoutRawMaterialInput, BatchUncheckedCreateWithoutRawMaterialInput> | BatchCreateWithoutRawMaterialInput[] | BatchUncheckedCreateWithoutRawMaterialInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutRawMaterialInput | BatchCreateOrConnectWithoutRawMaterialInput[]
    createMany?: BatchCreateManyRawMaterialInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type BatchUncheckedCreateNestedManyWithoutRawMaterialInput = {
    create?: XOR<BatchCreateWithoutRawMaterialInput, BatchUncheckedCreateWithoutRawMaterialInput> | BatchCreateWithoutRawMaterialInput[] | BatchUncheckedCreateWithoutRawMaterialInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutRawMaterialInput | BatchCreateOrConnectWithoutRawMaterialInput[]
    createMany?: BatchCreateManyRawMaterialInputEnvelope
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
  }

  export type BatchUpdateManyWithoutRawMaterialNestedInput = {
    create?: XOR<BatchCreateWithoutRawMaterialInput, BatchUncheckedCreateWithoutRawMaterialInput> | BatchCreateWithoutRawMaterialInput[] | BatchUncheckedCreateWithoutRawMaterialInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutRawMaterialInput | BatchCreateOrConnectWithoutRawMaterialInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutRawMaterialInput | BatchUpsertWithWhereUniqueWithoutRawMaterialInput[]
    createMany?: BatchCreateManyRawMaterialInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutRawMaterialInput | BatchUpdateWithWhereUniqueWithoutRawMaterialInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutRawMaterialInput | BatchUpdateManyWithWhereWithoutRawMaterialInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type BatchUncheckedUpdateManyWithoutRawMaterialNestedInput = {
    create?: XOR<BatchCreateWithoutRawMaterialInput, BatchUncheckedCreateWithoutRawMaterialInput> | BatchCreateWithoutRawMaterialInput[] | BatchUncheckedCreateWithoutRawMaterialInput[]
    connectOrCreate?: BatchCreateOrConnectWithoutRawMaterialInput | BatchCreateOrConnectWithoutRawMaterialInput[]
    upsert?: BatchUpsertWithWhereUniqueWithoutRawMaterialInput | BatchUpsertWithWhereUniqueWithoutRawMaterialInput[]
    createMany?: BatchCreateManyRawMaterialInputEnvelope
    set?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    disconnect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    delete?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    connect?: BatchWhereUniqueInput | BatchWhereUniqueInput[]
    update?: BatchUpdateWithWhereUniqueWithoutRawMaterialInput | BatchUpdateWithWhereUniqueWithoutRawMaterialInput[]
    updateMany?: BatchUpdateManyWithWhereWithoutRawMaterialInput | BatchUpdateManyWithWhereWithoutRawMaterialInput[]
    deleteMany?: BatchScalarWhereInput | BatchScalarWhereInput[]
  }

  export type RawMaterialCreateNestedOneWithoutBatchesInput = {
    create?: XOR<RawMaterialCreateWithoutBatchesInput, RawMaterialUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: RawMaterialCreateOrConnectWithoutBatchesInput
    connect?: RawMaterialWhereUniqueInput
  }

  export type ReportCreateNestedManyWithoutBatchInput = {
    create?: XOR<ReportCreateWithoutBatchInput, ReportUncheckedCreateWithoutBatchInput> | ReportCreateWithoutBatchInput[] | ReportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutBatchInput | ReportCreateOrConnectWithoutBatchInput[]
    createMany?: ReportCreateManyBatchInputEnvelope
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
  }

  export type SampleCreateNestedManyWithoutBatchInput = {
    create?: XOR<SampleCreateWithoutBatchInput, SampleUncheckedCreateWithoutBatchInput> | SampleCreateWithoutBatchInput[] | SampleUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutBatchInput | SampleCreateOrConnectWithoutBatchInput[]
    createMany?: SampleCreateManyBatchInputEnvelope
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
  }

  export type ReportUncheckedCreateNestedManyWithoutBatchInput = {
    create?: XOR<ReportCreateWithoutBatchInput, ReportUncheckedCreateWithoutBatchInput> | ReportCreateWithoutBatchInput[] | ReportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutBatchInput | ReportCreateOrConnectWithoutBatchInput[]
    createMany?: ReportCreateManyBatchInputEnvelope
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
  }

  export type SampleUncheckedCreateNestedManyWithoutBatchInput = {
    create?: XOR<SampleCreateWithoutBatchInput, SampleUncheckedCreateWithoutBatchInput> | SampleCreateWithoutBatchInput[] | SampleUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutBatchInput | SampleCreateOrConnectWithoutBatchInput[]
    createMany?: SampleCreateManyBatchInputEnvelope
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type RawMaterialUpdateOneRequiredWithoutBatchesNestedInput = {
    create?: XOR<RawMaterialCreateWithoutBatchesInput, RawMaterialUncheckedCreateWithoutBatchesInput>
    connectOrCreate?: RawMaterialCreateOrConnectWithoutBatchesInput
    upsert?: RawMaterialUpsertWithoutBatchesInput
    connect?: RawMaterialWhereUniqueInput
    update?: XOR<XOR<RawMaterialUpdateToOneWithWhereWithoutBatchesInput, RawMaterialUpdateWithoutBatchesInput>, RawMaterialUncheckedUpdateWithoutBatchesInput>
  }

  export type ReportUpdateManyWithoutBatchNestedInput = {
    create?: XOR<ReportCreateWithoutBatchInput, ReportUncheckedCreateWithoutBatchInput> | ReportCreateWithoutBatchInput[] | ReportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutBatchInput | ReportCreateOrConnectWithoutBatchInput[]
    upsert?: ReportUpsertWithWhereUniqueWithoutBatchInput | ReportUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: ReportCreateManyBatchInputEnvelope
    set?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    disconnect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    delete?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    update?: ReportUpdateWithWhereUniqueWithoutBatchInput | ReportUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: ReportUpdateManyWithWhereWithoutBatchInput | ReportUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: ReportScalarWhereInput | ReportScalarWhereInput[]
  }

  export type SampleUpdateManyWithoutBatchNestedInput = {
    create?: XOR<SampleCreateWithoutBatchInput, SampleUncheckedCreateWithoutBatchInput> | SampleCreateWithoutBatchInput[] | SampleUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutBatchInput | SampleCreateOrConnectWithoutBatchInput[]
    upsert?: SampleUpsertWithWhereUniqueWithoutBatchInput | SampleUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: SampleCreateManyBatchInputEnvelope
    set?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    disconnect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    delete?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    update?: SampleUpdateWithWhereUniqueWithoutBatchInput | SampleUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: SampleUpdateManyWithWhereWithoutBatchInput | SampleUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: SampleScalarWhereInput | SampleScalarWhereInput[]
  }

  export type ReportUncheckedUpdateManyWithoutBatchNestedInput = {
    create?: XOR<ReportCreateWithoutBatchInput, ReportUncheckedCreateWithoutBatchInput> | ReportCreateWithoutBatchInput[] | ReportUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutBatchInput | ReportCreateOrConnectWithoutBatchInput[]
    upsert?: ReportUpsertWithWhereUniqueWithoutBatchInput | ReportUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: ReportCreateManyBatchInputEnvelope
    set?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    disconnect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    delete?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    update?: ReportUpdateWithWhereUniqueWithoutBatchInput | ReportUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: ReportUpdateManyWithWhereWithoutBatchInput | ReportUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: ReportScalarWhereInput | ReportScalarWhereInput[]
  }

  export type SampleUncheckedUpdateManyWithoutBatchNestedInput = {
    create?: XOR<SampleCreateWithoutBatchInput, SampleUncheckedCreateWithoutBatchInput> | SampleCreateWithoutBatchInput[] | SampleUncheckedCreateWithoutBatchInput[]
    connectOrCreate?: SampleCreateOrConnectWithoutBatchInput | SampleCreateOrConnectWithoutBatchInput[]
    upsert?: SampleUpsertWithWhereUniqueWithoutBatchInput | SampleUpsertWithWhereUniqueWithoutBatchInput[]
    createMany?: SampleCreateManyBatchInputEnvelope
    set?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    disconnect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    delete?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    connect?: SampleWhereUniqueInput | SampleWhereUniqueInput[]
    update?: SampleUpdateWithWhereUniqueWithoutBatchInput | SampleUpdateWithWhereUniqueWithoutBatchInput[]
    updateMany?: SampleUpdateManyWithWhereWithoutBatchInput | SampleUpdateManyWithWhereWithoutBatchInput[]
    deleteMany?: SampleScalarWhereInput | SampleScalarWhereInput[]
  }

  export type BatchCreateNestedOneWithoutSamplesInput = {
    create?: XOR<BatchCreateWithoutSamplesInput, BatchUncheckedCreateWithoutSamplesInput>
    connectOrCreate?: BatchCreateOrConnectWithoutSamplesInput
    connect?: BatchWhereUniqueInput
  }

  export type MaterialTypeCreateNestedOneWithoutSamplesInput = {
    create?: XOR<MaterialTypeCreateWithoutSamplesInput, MaterialTypeUncheckedCreateWithoutSamplesInput>
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutSamplesInput
    connect?: MaterialTypeWhereUniqueInput
  }

  export type TestCreateNestedManyWithoutSampleInput = {
    create?: XOR<TestCreateWithoutSampleInput, TestUncheckedCreateWithoutSampleInput> | TestCreateWithoutSampleInput[] | TestUncheckedCreateWithoutSampleInput[]
    connectOrCreate?: TestCreateOrConnectWithoutSampleInput | TestCreateOrConnectWithoutSampleInput[]
    createMany?: TestCreateManySampleInputEnvelope
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
  }

  export type TestUncheckedCreateNestedManyWithoutSampleInput = {
    create?: XOR<TestCreateWithoutSampleInput, TestUncheckedCreateWithoutSampleInput> | TestCreateWithoutSampleInput[] | TestUncheckedCreateWithoutSampleInput[]
    connectOrCreate?: TestCreateOrConnectWithoutSampleInput | TestCreateOrConnectWithoutSampleInput[]
    createMany?: TestCreateManySampleInputEnvelope
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
  }

  export type BatchUpdateOneRequiredWithoutSamplesNestedInput = {
    create?: XOR<BatchCreateWithoutSamplesInput, BatchUncheckedCreateWithoutSamplesInput>
    connectOrCreate?: BatchCreateOrConnectWithoutSamplesInput
    upsert?: BatchUpsertWithoutSamplesInput
    connect?: BatchWhereUniqueInput
    update?: XOR<XOR<BatchUpdateToOneWithWhereWithoutSamplesInput, BatchUpdateWithoutSamplesInput>, BatchUncheckedUpdateWithoutSamplesInput>
  }

  export type MaterialTypeUpdateOneRequiredWithoutSamplesNestedInput = {
    create?: XOR<MaterialTypeCreateWithoutSamplesInput, MaterialTypeUncheckedCreateWithoutSamplesInput>
    connectOrCreate?: MaterialTypeCreateOrConnectWithoutSamplesInput
    upsert?: MaterialTypeUpsertWithoutSamplesInput
    connect?: MaterialTypeWhereUniqueInput
    update?: XOR<XOR<MaterialTypeUpdateToOneWithWhereWithoutSamplesInput, MaterialTypeUpdateWithoutSamplesInput>, MaterialTypeUncheckedUpdateWithoutSamplesInput>
  }

  export type TestUpdateManyWithoutSampleNestedInput = {
    create?: XOR<TestCreateWithoutSampleInput, TestUncheckedCreateWithoutSampleInput> | TestCreateWithoutSampleInput[] | TestUncheckedCreateWithoutSampleInput[]
    connectOrCreate?: TestCreateOrConnectWithoutSampleInput | TestCreateOrConnectWithoutSampleInput[]
    upsert?: TestUpsertWithWhereUniqueWithoutSampleInput | TestUpsertWithWhereUniqueWithoutSampleInput[]
    createMany?: TestCreateManySampleInputEnvelope
    set?: TestWhereUniqueInput | TestWhereUniqueInput[]
    disconnect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    delete?: TestWhereUniqueInput | TestWhereUniqueInput[]
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    update?: TestUpdateWithWhereUniqueWithoutSampleInput | TestUpdateWithWhereUniqueWithoutSampleInput[]
    updateMany?: TestUpdateManyWithWhereWithoutSampleInput | TestUpdateManyWithWhereWithoutSampleInput[]
    deleteMany?: TestScalarWhereInput | TestScalarWhereInput[]
  }

  export type TestUncheckedUpdateManyWithoutSampleNestedInput = {
    create?: XOR<TestCreateWithoutSampleInput, TestUncheckedCreateWithoutSampleInput> | TestCreateWithoutSampleInput[] | TestUncheckedCreateWithoutSampleInput[]
    connectOrCreate?: TestCreateOrConnectWithoutSampleInput | TestCreateOrConnectWithoutSampleInput[]
    upsert?: TestUpsertWithWhereUniqueWithoutSampleInput | TestUpsertWithWhereUniqueWithoutSampleInput[]
    createMany?: TestCreateManySampleInputEnvelope
    set?: TestWhereUniqueInput | TestWhereUniqueInput[]
    disconnect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    delete?: TestWhereUniqueInput | TestWhereUniqueInput[]
    connect?: TestWhereUniqueInput | TestWhereUniqueInput[]
    update?: TestUpdateWithWhereUniqueWithoutSampleInput | TestUpdateWithWhereUniqueWithoutSampleInput[]
    updateMany?: TestUpdateManyWithWhereWithoutSampleInput | TestUpdateManyWithWhereWithoutSampleInput[]
    deleteMany?: TestScalarWhereInput | TestScalarWhereInput[]
  }

  export type AlertCreateNestedManyWithoutTestInput = {
    create?: XOR<AlertCreateWithoutTestInput, AlertUncheckedCreateWithoutTestInput> | AlertCreateWithoutTestInput[] | AlertUncheckedCreateWithoutTestInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutTestInput | AlertCreateOrConnectWithoutTestInput[]
    createMany?: AlertCreateManyTestInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type SampleCreateNestedOneWithoutTestsInput = {
    create?: XOR<SampleCreateWithoutTestsInput, SampleUncheckedCreateWithoutTestsInput>
    connectOrCreate?: SampleCreateOrConnectWithoutTestsInput
    connect?: SampleWhereUniqueInput
  }

  export type TestTypeCreateNestedOneWithoutTestsInput = {
    create?: XOR<TestTypeCreateWithoutTestsInput, TestTypeUncheckedCreateWithoutTestsInput>
    connectOrCreate?: TestTypeCreateOrConnectWithoutTestsInput
    connect?: TestTypeWhereUniqueInput
  }

  export type TestResultCreateNestedManyWithoutTestInput = {
    create?: XOR<TestResultCreateWithoutTestInput, TestResultUncheckedCreateWithoutTestInput> | TestResultCreateWithoutTestInput[] | TestResultUncheckedCreateWithoutTestInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutTestInput | TestResultCreateOrConnectWithoutTestInput[]
    createMany?: TestResultCreateManyTestInputEnvelope
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
  }

  export type AlertUncheckedCreateNestedManyWithoutTestInput = {
    create?: XOR<AlertCreateWithoutTestInput, AlertUncheckedCreateWithoutTestInput> | AlertCreateWithoutTestInput[] | AlertUncheckedCreateWithoutTestInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutTestInput | AlertCreateOrConnectWithoutTestInput[]
    createMany?: AlertCreateManyTestInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type TestResultUncheckedCreateNestedManyWithoutTestInput = {
    create?: XOR<TestResultCreateWithoutTestInput, TestResultUncheckedCreateWithoutTestInput> | TestResultCreateWithoutTestInput[] | TestResultUncheckedCreateWithoutTestInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutTestInput | TestResultCreateOrConnectWithoutTestInput[]
    createMany?: TestResultCreateManyTestInputEnvelope
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
  }

  export type AlertUpdateManyWithoutTestNestedInput = {
    create?: XOR<AlertCreateWithoutTestInput, AlertUncheckedCreateWithoutTestInput> | AlertCreateWithoutTestInput[] | AlertUncheckedCreateWithoutTestInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutTestInput | AlertCreateOrConnectWithoutTestInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutTestInput | AlertUpsertWithWhereUniqueWithoutTestInput[]
    createMany?: AlertCreateManyTestInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutTestInput | AlertUpdateWithWhereUniqueWithoutTestInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutTestInput | AlertUpdateManyWithWhereWithoutTestInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type SampleUpdateOneRequiredWithoutTestsNestedInput = {
    create?: XOR<SampleCreateWithoutTestsInput, SampleUncheckedCreateWithoutTestsInput>
    connectOrCreate?: SampleCreateOrConnectWithoutTestsInput
    upsert?: SampleUpsertWithoutTestsInput
    connect?: SampleWhereUniqueInput
    update?: XOR<XOR<SampleUpdateToOneWithWhereWithoutTestsInput, SampleUpdateWithoutTestsInput>, SampleUncheckedUpdateWithoutTestsInput>
  }

  export type TestTypeUpdateOneRequiredWithoutTestsNestedInput = {
    create?: XOR<TestTypeCreateWithoutTestsInput, TestTypeUncheckedCreateWithoutTestsInput>
    connectOrCreate?: TestTypeCreateOrConnectWithoutTestsInput
    upsert?: TestTypeUpsertWithoutTestsInput
    connect?: TestTypeWhereUniqueInput
    update?: XOR<XOR<TestTypeUpdateToOneWithWhereWithoutTestsInput, TestTypeUpdateWithoutTestsInput>, TestTypeUncheckedUpdateWithoutTestsInput>
  }

  export type TestResultUpdateManyWithoutTestNestedInput = {
    create?: XOR<TestResultCreateWithoutTestInput, TestResultUncheckedCreateWithoutTestInput> | TestResultCreateWithoutTestInput[] | TestResultUncheckedCreateWithoutTestInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutTestInput | TestResultCreateOrConnectWithoutTestInput[]
    upsert?: TestResultUpsertWithWhereUniqueWithoutTestInput | TestResultUpsertWithWhereUniqueWithoutTestInput[]
    createMany?: TestResultCreateManyTestInputEnvelope
    set?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    disconnect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    delete?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    update?: TestResultUpdateWithWhereUniqueWithoutTestInput | TestResultUpdateWithWhereUniqueWithoutTestInput[]
    updateMany?: TestResultUpdateManyWithWhereWithoutTestInput | TestResultUpdateManyWithWhereWithoutTestInput[]
    deleteMany?: TestResultScalarWhereInput | TestResultScalarWhereInput[]
  }

  export type AlertUncheckedUpdateManyWithoutTestNestedInput = {
    create?: XOR<AlertCreateWithoutTestInput, AlertUncheckedCreateWithoutTestInput> | AlertCreateWithoutTestInput[] | AlertUncheckedCreateWithoutTestInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutTestInput | AlertCreateOrConnectWithoutTestInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutTestInput | AlertUpsertWithWhereUniqueWithoutTestInput[]
    createMany?: AlertCreateManyTestInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutTestInput | AlertUpdateWithWhereUniqueWithoutTestInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutTestInput | AlertUpdateManyWithWhereWithoutTestInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type TestResultUncheckedUpdateManyWithoutTestNestedInput = {
    create?: XOR<TestResultCreateWithoutTestInput, TestResultUncheckedCreateWithoutTestInput> | TestResultCreateWithoutTestInput[] | TestResultUncheckedCreateWithoutTestInput[]
    connectOrCreate?: TestResultCreateOrConnectWithoutTestInput | TestResultCreateOrConnectWithoutTestInput[]
    upsert?: TestResultUpsertWithWhereUniqueWithoutTestInput | TestResultUpsertWithWhereUniqueWithoutTestInput[]
    createMany?: TestResultCreateManyTestInputEnvelope
    set?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    disconnect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    delete?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    connect?: TestResultWhereUniqueInput | TestResultWhereUniqueInput[]
    update?: TestResultUpdateWithWhereUniqueWithoutTestInput | TestResultUpdateWithWhereUniqueWithoutTestInput[]
    updateMany?: TestResultUpdateManyWithWhereWithoutTestInput | TestResultUpdateManyWithWhereWithoutTestInput[]
    deleteMany?: TestResultScalarWhereInput | TestResultScalarWhereInput[]
  }

  export type TestParameterCreateNestedOneWithoutResultsInput = {
    create?: XOR<TestParameterCreateWithoutResultsInput, TestParameterUncheckedCreateWithoutResultsInput>
    connectOrCreate?: TestParameterCreateOrConnectWithoutResultsInput
    connect?: TestParameterWhereUniqueInput
  }

  export type TestCreateNestedOneWithoutResultsInput = {
    create?: XOR<TestCreateWithoutResultsInput, TestUncheckedCreateWithoutResultsInput>
    connectOrCreate?: TestCreateOrConnectWithoutResultsInput
    connect?: TestWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type TestParameterUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<TestParameterCreateWithoutResultsInput, TestParameterUncheckedCreateWithoutResultsInput>
    connectOrCreate?: TestParameterCreateOrConnectWithoutResultsInput
    upsert?: TestParameterUpsertWithoutResultsInput
    connect?: TestParameterWhereUniqueInput
    update?: XOR<XOR<TestParameterUpdateToOneWithWhereWithoutResultsInput, TestParameterUpdateWithoutResultsInput>, TestParameterUncheckedUpdateWithoutResultsInput>
  }

  export type TestUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<TestCreateWithoutResultsInput, TestUncheckedCreateWithoutResultsInput>
    connectOrCreate?: TestCreateOrConnectWithoutResultsInput
    upsert?: TestUpsertWithoutResultsInput
    connect?: TestWhereUniqueInput
    update?: XOR<XOR<TestUpdateToOneWithWhereWithoutResultsInput, TestUpdateWithoutResultsInput>, TestUncheckedUpdateWithoutResultsInput>
  }

  export type AlertSeverityCreateNestedOneWithoutAlertsInput = {
    create?: XOR<AlertSeverityCreateWithoutAlertsInput, AlertSeverityUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: AlertSeverityCreateOrConnectWithoutAlertsInput
    connect?: AlertSeverityWhereUniqueInput
  }

  export type TestCreateNestedOneWithoutAlertsInput = {
    create?: XOR<TestCreateWithoutAlertsInput, TestUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: TestCreateOrConnectWithoutAlertsInput
    connect?: TestWhereUniqueInput
  }

  export type AlertSeverityUpdateOneRequiredWithoutAlertsNestedInput = {
    create?: XOR<AlertSeverityCreateWithoutAlertsInput, AlertSeverityUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: AlertSeverityCreateOrConnectWithoutAlertsInput
    upsert?: AlertSeverityUpsertWithoutAlertsInput
    connect?: AlertSeverityWhereUniqueInput
    update?: XOR<XOR<AlertSeverityUpdateToOneWithWhereWithoutAlertsInput, AlertSeverityUpdateWithoutAlertsInput>, AlertSeverityUncheckedUpdateWithoutAlertsInput>
  }

  export type TestUpdateOneRequiredWithoutAlertsNestedInput = {
    create?: XOR<TestCreateWithoutAlertsInput, TestUncheckedCreateWithoutAlertsInput>
    connectOrCreate?: TestCreateOrConnectWithoutAlertsInput
    upsert?: TestUpsertWithoutAlertsInput
    connect?: TestWhereUniqueInput
    update?: XOR<XOR<TestUpdateToOneWithWhereWithoutAlertsInput, TestUpdateWithoutAlertsInput>, TestUncheckedUpdateWithoutAlertsInput>
  }

  export type AlertCreateNestedManyWithoutSeverityInput = {
    create?: XOR<AlertCreateWithoutSeverityInput, AlertUncheckedCreateWithoutSeverityInput> | AlertCreateWithoutSeverityInput[] | AlertUncheckedCreateWithoutSeverityInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutSeverityInput | AlertCreateOrConnectWithoutSeverityInput[]
    createMany?: AlertCreateManySeverityInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type AlertUncheckedCreateNestedManyWithoutSeverityInput = {
    create?: XOR<AlertCreateWithoutSeverityInput, AlertUncheckedCreateWithoutSeverityInput> | AlertCreateWithoutSeverityInput[] | AlertUncheckedCreateWithoutSeverityInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutSeverityInput | AlertCreateOrConnectWithoutSeverityInput[]
    createMany?: AlertCreateManySeverityInputEnvelope
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
  }

  export type AlertUpdateManyWithoutSeverityNestedInput = {
    create?: XOR<AlertCreateWithoutSeverityInput, AlertUncheckedCreateWithoutSeverityInput> | AlertCreateWithoutSeverityInput[] | AlertUncheckedCreateWithoutSeverityInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutSeverityInput | AlertCreateOrConnectWithoutSeverityInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutSeverityInput | AlertUpsertWithWhereUniqueWithoutSeverityInput[]
    createMany?: AlertCreateManySeverityInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutSeverityInput | AlertUpdateWithWhereUniqueWithoutSeverityInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutSeverityInput | AlertUpdateManyWithWhereWithoutSeverityInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type AlertUncheckedUpdateManyWithoutSeverityNestedInput = {
    create?: XOR<AlertCreateWithoutSeverityInput, AlertUncheckedCreateWithoutSeverityInput> | AlertCreateWithoutSeverityInput[] | AlertUncheckedCreateWithoutSeverityInput[]
    connectOrCreate?: AlertCreateOrConnectWithoutSeverityInput | AlertCreateOrConnectWithoutSeverityInput[]
    upsert?: AlertUpsertWithWhereUniqueWithoutSeverityInput | AlertUpsertWithWhereUniqueWithoutSeverityInput[]
    createMany?: AlertCreateManySeverityInputEnvelope
    set?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    disconnect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    delete?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    connect?: AlertWhereUniqueInput | AlertWhereUniqueInput[]
    update?: AlertUpdateWithWhereUniqueWithoutSeverityInput | AlertUpdateWithWhereUniqueWithoutSeverityInput[]
    updateMany?: AlertUpdateManyWithWhereWithoutSeverityInput | AlertUpdateManyWithWhereWithoutSeverityInput[]
    deleteMany?: AlertScalarWhereInput | AlertScalarWhereInput[]
  }

  export type BatchCreateNestedOneWithoutReportsInput = {
    create?: XOR<BatchCreateWithoutReportsInput, BatchUncheckedCreateWithoutReportsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutReportsInput
    connect?: BatchWhereUniqueInput
  }

  export type BatchUpdateOneRequiredWithoutReportsNestedInput = {
    create?: XOR<BatchCreateWithoutReportsInput, BatchUncheckedCreateWithoutReportsInput>
    connectOrCreate?: BatchCreateOrConnectWithoutReportsInput
    upsert?: BatchUpsertWithoutReportsInput
    connect?: BatchWhereUniqueInput
    update?: XOR<XOR<BatchUpdateToOneWithWhereWithoutReportsInput, BatchUpdateWithoutReportsInput>, BatchUncheckedUpdateWithoutReportsInput>
  }

  export type UserCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type RoleCreateNestedOneWithoutUsersInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    connect?: RoleWhereUniqueInput
  }

  export type RoleUpdateOneRequiredWithoutUsersNestedInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    upsert?: RoleUpsertWithoutUsersInput
    connect?: RoleWhereUniqueInput
    update?: XOR<XOR<RoleUpdateToOneWithWhereWithoutUsersInput, RoleUpdateWithoutUsersInput>, RoleUncheckedUpdateWithoutUsersInput>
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

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type MaterialTypeCreateWithoutCategoryInput = {
    name: string
    samples?: SampleCreateNestedManyWithoutMaterialTypeInput
    testTypes?: TestTypeCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeUncheckedCreateWithoutCategoryInput = {
    id?: number
    name: string
    samples?: SampleUncheckedCreateNestedManyWithoutMaterialTypeInput
    testTypes?: TestTypeUncheckedCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeCreateOrConnectWithoutCategoryInput = {
    where: MaterialTypeWhereUniqueInput
    create: XOR<MaterialTypeCreateWithoutCategoryInput, MaterialTypeUncheckedCreateWithoutCategoryInput>
  }

  export type MaterialTypeCreateManyCategoryInputEnvelope = {
    data: MaterialTypeCreateManyCategoryInput | MaterialTypeCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type MaterialTypeUpsertWithWhereUniqueWithoutCategoryInput = {
    where: MaterialTypeWhereUniqueInput
    update: XOR<MaterialTypeUpdateWithoutCategoryInput, MaterialTypeUncheckedUpdateWithoutCategoryInput>
    create: XOR<MaterialTypeCreateWithoutCategoryInput, MaterialTypeUncheckedCreateWithoutCategoryInput>
  }

  export type MaterialTypeUpdateWithWhereUniqueWithoutCategoryInput = {
    where: MaterialTypeWhereUniqueInput
    data: XOR<MaterialTypeUpdateWithoutCategoryInput, MaterialTypeUncheckedUpdateWithoutCategoryInput>
  }

  export type MaterialTypeUpdateManyWithWhereWithoutCategoryInput = {
    where: MaterialTypeScalarWhereInput
    data: XOR<MaterialTypeUpdateManyMutationInput, MaterialTypeUncheckedUpdateManyWithoutCategoryInput>
  }

  export type MaterialTypeScalarWhereInput = {
    AND?: MaterialTypeScalarWhereInput | MaterialTypeScalarWhereInput[]
    OR?: MaterialTypeScalarWhereInput[]
    NOT?: MaterialTypeScalarWhereInput | MaterialTypeScalarWhereInput[]
    id?: IntFilter<"MaterialType"> | number
    categoryId?: IntFilter<"MaterialType"> | number
    name?: StringFilter<"MaterialType"> | string
  }

  export type MaterialCategoryCreateWithoutMaterialTypesInput = {
    name: string
  }

  export type MaterialCategoryUncheckedCreateWithoutMaterialTypesInput = {
    id?: number
    name: string
  }

  export type MaterialCategoryCreateOrConnectWithoutMaterialTypesInput = {
    where: MaterialCategoryWhereUniqueInput
    create: XOR<MaterialCategoryCreateWithoutMaterialTypesInput, MaterialCategoryUncheckedCreateWithoutMaterialTypesInput>
  }

  export type SampleCreateWithoutMaterialTypeInput = {
    name: string
    createdAt?: Date | string
    batch: BatchCreateNestedOneWithoutSamplesInput
    tests?: TestCreateNestedManyWithoutSampleInput
  }

  export type SampleUncheckedCreateWithoutMaterialTypeInput = {
    id?: number
    batchId: number
    name: string
    createdAt?: Date | string
    tests?: TestUncheckedCreateNestedManyWithoutSampleInput
  }

  export type SampleCreateOrConnectWithoutMaterialTypeInput = {
    where: SampleWhereUniqueInput
    create: XOR<SampleCreateWithoutMaterialTypeInput, SampleUncheckedCreateWithoutMaterialTypeInput>
  }

  export type SampleCreateManyMaterialTypeInputEnvelope = {
    data: SampleCreateManyMaterialTypeInput | SampleCreateManyMaterialTypeInput[]
    skipDuplicates?: boolean
  }

  export type TestTypeCreateWithoutMaterialTypeInput = {
    name: string
    tests?: TestCreateNestedManyWithoutTestTypeInput
    parameters?: TestParameterCreateNestedManyWithoutTestTypeInput
    gost: GostCreateNestedOneWithoutTestTypesInput
  }

  export type TestTypeUncheckedCreateWithoutMaterialTypeInput = {
    id?: number
    gostId: number
    name: string
    tests?: TestUncheckedCreateNestedManyWithoutTestTypeInput
    parameters?: TestParameterUncheckedCreateNestedManyWithoutTestTypeInput
  }

  export type TestTypeCreateOrConnectWithoutMaterialTypeInput = {
    where: TestTypeWhereUniqueInput
    create: XOR<TestTypeCreateWithoutMaterialTypeInput, TestTypeUncheckedCreateWithoutMaterialTypeInput>
  }

  export type TestTypeCreateManyMaterialTypeInputEnvelope = {
    data: TestTypeCreateManyMaterialTypeInput | TestTypeCreateManyMaterialTypeInput[]
    skipDuplicates?: boolean
  }

  export type MaterialCategoryUpsertWithoutMaterialTypesInput = {
    update: XOR<MaterialCategoryUpdateWithoutMaterialTypesInput, MaterialCategoryUncheckedUpdateWithoutMaterialTypesInput>
    create: XOR<MaterialCategoryCreateWithoutMaterialTypesInput, MaterialCategoryUncheckedCreateWithoutMaterialTypesInput>
    where?: MaterialCategoryWhereInput
  }

  export type MaterialCategoryUpdateToOneWithWhereWithoutMaterialTypesInput = {
    where?: MaterialCategoryWhereInput
    data: XOR<MaterialCategoryUpdateWithoutMaterialTypesInput, MaterialCategoryUncheckedUpdateWithoutMaterialTypesInput>
  }

  export type MaterialCategoryUpdateWithoutMaterialTypesInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type MaterialCategoryUncheckedUpdateWithoutMaterialTypesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type SampleUpsertWithWhereUniqueWithoutMaterialTypeInput = {
    where: SampleWhereUniqueInput
    update: XOR<SampleUpdateWithoutMaterialTypeInput, SampleUncheckedUpdateWithoutMaterialTypeInput>
    create: XOR<SampleCreateWithoutMaterialTypeInput, SampleUncheckedCreateWithoutMaterialTypeInput>
  }

  export type SampleUpdateWithWhereUniqueWithoutMaterialTypeInput = {
    where: SampleWhereUniqueInput
    data: XOR<SampleUpdateWithoutMaterialTypeInput, SampleUncheckedUpdateWithoutMaterialTypeInput>
  }

  export type SampleUpdateManyWithWhereWithoutMaterialTypeInput = {
    where: SampleScalarWhereInput
    data: XOR<SampleUpdateManyMutationInput, SampleUncheckedUpdateManyWithoutMaterialTypeInput>
  }

  export type SampleScalarWhereInput = {
    AND?: SampleScalarWhereInput | SampleScalarWhereInput[]
    OR?: SampleScalarWhereInput[]
    NOT?: SampleScalarWhereInput | SampleScalarWhereInput[]
    id?: IntFilter<"Sample"> | number
    batchId?: IntFilter<"Sample"> | number
    materialTypeId?: IntFilter<"Sample"> | number
    name?: StringFilter<"Sample"> | string
    createdAt?: DateTimeFilter<"Sample"> | Date | string
  }

  export type TestTypeUpsertWithWhereUniqueWithoutMaterialTypeInput = {
    where: TestTypeWhereUniqueInput
    update: XOR<TestTypeUpdateWithoutMaterialTypeInput, TestTypeUncheckedUpdateWithoutMaterialTypeInput>
    create: XOR<TestTypeCreateWithoutMaterialTypeInput, TestTypeUncheckedCreateWithoutMaterialTypeInput>
  }

  export type TestTypeUpdateWithWhereUniqueWithoutMaterialTypeInput = {
    where: TestTypeWhereUniqueInput
    data: XOR<TestTypeUpdateWithoutMaterialTypeInput, TestTypeUncheckedUpdateWithoutMaterialTypeInput>
  }

  export type TestTypeUpdateManyWithWhereWithoutMaterialTypeInput = {
    where: TestTypeScalarWhereInput
    data: XOR<TestTypeUpdateManyMutationInput, TestTypeUncheckedUpdateManyWithoutMaterialTypeInput>
  }

  export type TestTypeScalarWhereInput = {
    AND?: TestTypeScalarWhereInput | TestTypeScalarWhereInput[]
    OR?: TestTypeScalarWhereInput[]
    NOT?: TestTypeScalarWhereInput | TestTypeScalarWhereInput[]
    id?: IntFilter<"TestType"> | number
    materialTypeId?: IntFilter<"TestType"> | number
    gostId?: IntFilter<"TestType"> | number
    name?: StringFilter<"TestType"> | string
  }

  export type TestTypeCreateWithoutGostInput = {
    name: string
    tests?: TestCreateNestedManyWithoutTestTypeInput
    parameters?: TestParameterCreateNestedManyWithoutTestTypeInput
    materialType: MaterialTypeCreateNestedOneWithoutTestTypesInput
  }

  export type TestTypeUncheckedCreateWithoutGostInput = {
    id?: number
    materialTypeId: number
    name: string
    tests?: TestUncheckedCreateNestedManyWithoutTestTypeInput
    parameters?: TestParameterUncheckedCreateNestedManyWithoutTestTypeInput
  }

  export type TestTypeCreateOrConnectWithoutGostInput = {
    where: TestTypeWhereUniqueInput
    create: XOR<TestTypeCreateWithoutGostInput, TestTypeUncheckedCreateWithoutGostInput>
  }

  export type TestTypeCreateManyGostInputEnvelope = {
    data: TestTypeCreateManyGostInput | TestTypeCreateManyGostInput[]
    skipDuplicates?: boolean
  }

  export type TestTypeUpsertWithWhereUniqueWithoutGostInput = {
    where: TestTypeWhereUniqueInput
    update: XOR<TestTypeUpdateWithoutGostInput, TestTypeUncheckedUpdateWithoutGostInput>
    create: XOR<TestTypeCreateWithoutGostInput, TestTypeUncheckedCreateWithoutGostInput>
  }

  export type TestTypeUpdateWithWhereUniqueWithoutGostInput = {
    where: TestTypeWhereUniqueInput
    data: XOR<TestTypeUpdateWithoutGostInput, TestTypeUncheckedUpdateWithoutGostInput>
  }

  export type TestTypeUpdateManyWithWhereWithoutGostInput = {
    where: TestTypeScalarWhereInput
    data: XOR<TestTypeUpdateManyMutationInput, TestTypeUncheckedUpdateManyWithoutGostInput>
  }

  export type TestParameterCreateWithoutUnitInput = {
    name: string
    normative?: NormativeCreateNestedOneWithoutParameterInput
    testType: TestTypeCreateNestedOneWithoutParametersInput
    results?: TestResultCreateNestedManyWithoutParameterInput
  }

  export type TestParameterUncheckedCreateWithoutUnitInput = {
    id?: number
    testTypeId: number
    name: string
    normative?: NormativeUncheckedCreateNestedOneWithoutParameterInput
    results?: TestResultUncheckedCreateNestedManyWithoutParameterInput
  }

  export type TestParameterCreateOrConnectWithoutUnitInput = {
    where: TestParameterWhereUniqueInput
    create: XOR<TestParameterCreateWithoutUnitInput, TestParameterUncheckedCreateWithoutUnitInput>
  }

  export type TestParameterCreateManyUnitInputEnvelope = {
    data: TestParameterCreateManyUnitInput | TestParameterCreateManyUnitInput[]
    skipDuplicates?: boolean
  }

  export type TestParameterUpsertWithWhereUniqueWithoutUnitInput = {
    where: TestParameterWhereUniqueInput
    update: XOR<TestParameterUpdateWithoutUnitInput, TestParameterUncheckedUpdateWithoutUnitInput>
    create: XOR<TestParameterCreateWithoutUnitInput, TestParameterUncheckedCreateWithoutUnitInput>
  }

  export type TestParameterUpdateWithWhereUniqueWithoutUnitInput = {
    where: TestParameterWhereUniqueInput
    data: XOR<TestParameterUpdateWithoutUnitInput, TestParameterUncheckedUpdateWithoutUnitInput>
  }

  export type TestParameterUpdateManyWithWhereWithoutUnitInput = {
    where: TestParameterScalarWhereInput
    data: XOR<TestParameterUpdateManyMutationInput, TestParameterUncheckedUpdateManyWithoutUnitInput>
  }

  export type TestParameterScalarWhereInput = {
    AND?: TestParameterScalarWhereInput | TestParameterScalarWhereInput[]
    OR?: TestParameterScalarWhereInput[]
    NOT?: TestParameterScalarWhereInput | TestParameterScalarWhereInput[]
    id?: IntFilter<"TestParameter"> | number
    testTypeId?: IntFilter<"TestParameter"> | number
    unitId?: IntFilter<"TestParameter"> | number
    name?: StringFilter<"TestParameter"> | string
  }

  export type TestCreateWithoutTestTypeInput = {
    createdAt?: Date | string
    alerts?: AlertCreateNestedManyWithoutTestInput
    sample: SampleCreateNestedOneWithoutTestsInput
    results?: TestResultCreateNestedManyWithoutTestInput
  }

  export type TestUncheckedCreateWithoutTestTypeInput = {
    id?: number
    createdAt?: Date | string
    sampleId: number
    alerts?: AlertUncheckedCreateNestedManyWithoutTestInput
    results?: TestResultUncheckedCreateNestedManyWithoutTestInput
  }

  export type TestCreateOrConnectWithoutTestTypeInput = {
    where: TestWhereUniqueInput
    create: XOR<TestCreateWithoutTestTypeInput, TestUncheckedCreateWithoutTestTypeInput>
  }

  export type TestCreateManyTestTypeInputEnvelope = {
    data: TestCreateManyTestTypeInput | TestCreateManyTestTypeInput[]
    skipDuplicates?: boolean
  }

  export type TestParameterCreateWithoutTestTypeInput = {
    name: string
    normative?: NormativeCreateNestedOneWithoutParameterInput
    unit: MeasurementUnitCreateNestedOneWithoutParametersInput
    results?: TestResultCreateNestedManyWithoutParameterInput
  }

  export type TestParameterUncheckedCreateWithoutTestTypeInput = {
    id?: number
    unitId: number
    name: string
    normative?: NormativeUncheckedCreateNestedOneWithoutParameterInput
    results?: TestResultUncheckedCreateNestedManyWithoutParameterInput
  }

  export type TestParameterCreateOrConnectWithoutTestTypeInput = {
    where: TestParameterWhereUniqueInput
    create: XOR<TestParameterCreateWithoutTestTypeInput, TestParameterUncheckedCreateWithoutTestTypeInput>
  }

  export type TestParameterCreateManyTestTypeInputEnvelope = {
    data: TestParameterCreateManyTestTypeInput | TestParameterCreateManyTestTypeInput[]
    skipDuplicates?: boolean
  }

  export type GostCreateWithoutTestTypesInput = {
    code: string
    title: string
  }

  export type GostUncheckedCreateWithoutTestTypesInput = {
    id?: number
    code: string
    title: string
  }

  export type GostCreateOrConnectWithoutTestTypesInput = {
    where: GostWhereUniqueInput
    create: XOR<GostCreateWithoutTestTypesInput, GostUncheckedCreateWithoutTestTypesInput>
  }

  export type MaterialTypeCreateWithoutTestTypesInput = {
    name: string
    category: MaterialCategoryCreateNestedOneWithoutMaterialTypesInput
    samples?: SampleCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeUncheckedCreateWithoutTestTypesInput = {
    id?: number
    categoryId: number
    name: string
    samples?: SampleUncheckedCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeCreateOrConnectWithoutTestTypesInput = {
    where: MaterialTypeWhereUniqueInput
    create: XOR<MaterialTypeCreateWithoutTestTypesInput, MaterialTypeUncheckedCreateWithoutTestTypesInput>
  }

  export type TestUpsertWithWhereUniqueWithoutTestTypeInput = {
    where: TestWhereUniqueInput
    update: XOR<TestUpdateWithoutTestTypeInput, TestUncheckedUpdateWithoutTestTypeInput>
    create: XOR<TestCreateWithoutTestTypeInput, TestUncheckedCreateWithoutTestTypeInput>
  }

  export type TestUpdateWithWhereUniqueWithoutTestTypeInput = {
    where: TestWhereUniqueInput
    data: XOR<TestUpdateWithoutTestTypeInput, TestUncheckedUpdateWithoutTestTypeInput>
  }

  export type TestUpdateManyWithWhereWithoutTestTypeInput = {
    where: TestScalarWhereInput
    data: XOR<TestUpdateManyMutationInput, TestUncheckedUpdateManyWithoutTestTypeInput>
  }

  export type TestScalarWhereInput = {
    AND?: TestScalarWhereInput | TestScalarWhereInput[]
    OR?: TestScalarWhereInput[]
    NOT?: TestScalarWhereInput | TestScalarWhereInput[]
    id?: IntFilter<"Test"> | number
    createdAt?: DateTimeFilter<"Test"> | Date | string
    sampleId?: IntFilter<"Test"> | number
    testTypeId?: IntFilter<"Test"> | number
  }

  export type TestParameterUpsertWithWhereUniqueWithoutTestTypeInput = {
    where: TestParameterWhereUniqueInput
    update: XOR<TestParameterUpdateWithoutTestTypeInput, TestParameterUncheckedUpdateWithoutTestTypeInput>
    create: XOR<TestParameterCreateWithoutTestTypeInput, TestParameterUncheckedCreateWithoutTestTypeInput>
  }

  export type TestParameterUpdateWithWhereUniqueWithoutTestTypeInput = {
    where: TestParameterWhereUniqueInput
    data: XOR<TestParameterUpdateWithoutTestTypeInput, TestParameterUncheckedUpdateWithoutTestTypeInput>
  }

  export type TestParameterUpdateManyWithWhereWithoutTestTypeInput = {
    where: TestParameterScalarWhereInput
    data: XOR<TestParameterUpdateManyMutationInput, TestParameterUncheckedUpdateManyWithoutTestTypeInput>
  }

  export type GostUpsertWithoutTestTypesInput = {
    update: XOR<GostUpdateWithoutTestTypesInput, GostUncheckedUpdateWithoutTestTypesInput>
    create: XOR<GostCreateWithoutTestTypesInput, GostUncheckedCreateWithoutTestTypesInput>
    where?: GostWhereInput
  }

  export type GostUpdateToOneWithWhereWithoutTestTypesInput = {
    where?: GostWhereInput
    data: XOR<GostUpdateWithoutTestTypesInput, GostUncheckedUpdateWithoutTestTypesInput>
  }

  export type GostUpdateWithoutTestTypesInput = {
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
  }

  export type GostUncheckedUpdateWithoutTestTypesInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
  }

  export type MaterialTypeUpsertWithoutTestTypesInput = {
    update: XOR<MaterialTypeUpdateWithoutTestTypesInput, MaterialTypeUncheckedUpdateWithoutTestTypesInput>
    create: XOR<MaterialTypeCreateWithoutTestTypesInput, MaterialTypeUncheckedCreateWithoutTestTypesInput>
    where?: MaterialTypeWhereInput
  }

  export type MaterialTypeUpdateToOneWithWhereWithoutTestTypesInput = {
    where?: MaterialTypeWhereInput
    data: XOR<MaterialTypeUpdateWithoutTestTypesInput, MaterialTypeUncheckedUpdateWithoutTestTypesInput>
  }

  export type MaterialTypeUpdateWithoutTestTypesInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: MaterialCategoryUpdateOneRequiredWithoutMaterialTypesNestedInput
    samples?: SampleUpdateManyWithoutMaterialTypeNestedInput
  }

  export type MaterialTypeUncheckedUpdateWithoutTestTypesInput = {
    id?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    samples?: SampleUncheckedUpdateManyWithoutMaterialTypeNestedInput
  }

  export type NormativeCreateWithoutParameterInput = {
    minValue?: number | null
    maxValue?: number | null
  }

  export type NormativeUncheckedCreateWithoutParameterInput = {
    id?: number
    minValue?: number | null
    maxValue?: number | null
  }

  export type NormativeCreateOrConnectWithoutParameterInput = {
    where: NormativeWhereUniqueInput
    create: XOR<NormativeCreateWithoutParameterInput, NormativeUncheckedCreateWithoutParameterInput>
  }

  export type TestTypeCreateWithoutParametersInput = {
    name: string
    tests?: TestCreateNestedManyWithoutTestTypeInput
    gost: GostCreateNestedOneWithoutTestTypesInput
    materialType: MaterialTypeCreateNestedOneWithoutTestTypesInput
  }

  export type TestTypeUncheckedCreateWithoutParametersInput = {
    id?: number
    materialTypeId: number
    gostId: number
    name: string
    tests?: TestUncheckedCreateNestedManyWithoutTestTypeInput
  }

  export type TestTypeCreateOrConnectWithoutParametersInput = {
    where: TestTypeWhereUniqueInput
    create: XOR<TestTypeCreateWithoutParametersInput, TestTypeUncheckedCreateWithoutParametersInput>
  }

  export type MeasurementUnitCreateWithoutParametersInput = {
    name: string
    symbol: string
  }

  export type MeasurementUnitUncheckedCreateWithoutParametersInput = {
    id?: number
    name: string
    symbol: string
  }

  export type MeasurementUnitCreateOrConnectWithoutParametersInput = {
    where: MeasurementUnitWhereUniqueInput
    create: XOR<MeasurementUnitCreateWithoutParametersInput, MeasurementUnitUncheckedCreateWithoutParametersInput>
  }

  export type TestResultCreateWithoutParameterInput = {
    value: number
    isPassed: boolean
    createdAt?: Date | string
    test: TestCreateNestedOneWithoutResultsInput
  }

  export type TestResultUncheckedCreateWithoutParameterInput = {
    id?: number
    testId: number
    value: number
    isPassed: boolean
    createdAt?: Date | string
  }

  export type TestResultCreateOrConnectWithoutParameterInput = {
    where: TestResultWhereUniqueInput
    create: XOR<TestResultCreateWithoutParameterInput, TestResultUncheckedCreateWithoutParameterInput>
  }

  export type TestResultCreateManyParameterInputEnvelope = {
    data: TestResultCreateManyParameterInput | TestResultCreateManyParameterInput[]
    skipDuplicates?: boolean
  }

  export type NormativeUpsertWithoutParameterInput = {
    update: XOR<NormativeUpdateWithoutParameterInput, NormativeUncheckedUpdateWithoutParameterInput>
    create: XOR<NormativeCreateWithoutParameterInput, NormativeUncheckedCreateWithoutParameterInput>
    where?: NormativeWhereInput
  }

  export type NormativeUpdateToOneWithWhereWithoutParameterInput = {
    where?: NormativeWhereInput
    data: XOR<NormativeUpdateWithoutParameterInput, NormativeUncheckedUpdateWithoutParameterInput>
  }

  export type NormativeUpdateWithoutParameterInput = {
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type NormativeUncheckedUpdateWithoutParameterInput = {
    id?: IntFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type TestTypeUpsertWithoutParametersInput = {
    update: XOR<TestTypeUpdateWithoutParametersInput, TestTypeUncheckedUpdateWithoutParametersInput>
    create: XOR<TestTypeCreateWithoutParametersInput, TestTypeUncheckedCreateWithoutParametersInput>
    where?: TestTypeWhereInput
  }

  export type TestTypeUpdateToOneWithWhereWithoutParametersInput = {
    where?: TestTypeWhereInput
    data: XOR<TestTypeUpdateWithoutParametersInput, TestTypeUncheckedUpdateWithoutParametersInput>
  }

  export type TestTypeUpdateWithoutParametersInput = {
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUpdateManyWithoutTestTypeNestedInput
    gost?: GostUpdateOneRequiredWithoutTestTypesNestedInput
    materialType?: MaterialTypeUpdateOneRequiredWithoutTestTypesNestedInput
  }

  export type TestTypeUncheckedUpdateWithoutParametersInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    gostId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUncheckedUpdateManyWithoutTestTypeNestedInput
  }

  export type MeasurementUnitUpsertWithoutParametersInput = {
    update: XOR<MeasurementUnitUpdateWithoutParametersInput, MeasurementUnitUncheckedUpdateWithoutParametersInput>
    create: XOR<MeasurementUnitCreateWithoutParametersInput, MeasurementUnitUncheckedCreateWithoutParametersInput>
    where?: MeasurementUnitWhereInput
  }

  export type MeasurementUnitUpdateToOneWithWhereWithoutParametersInput = {
    where?: MeasurementUnitWhereInput
    data: XOR<MeasurementUnitUpdateWithoutParametersInput, MeasurementUnitUncheckedUpdateWithoutParametersInput>
  }

  export type MeasurementUnitUpdateWithoutParametersInput = {
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
  }

  export type MeasurementUnitUncheckedUpdateWithoutParametersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    symbol?: StringFieldUpdateOperationsInput | string
  }

  export type TestResultUpsertWithWhereUniqueWithoutParameterInput = {
    where: TestResultWhereUniqueInput
    update: XOR<TestResultUpdateWithoutParameterInput, TestResultUncheckedUpdateWithoutParameterInput>
    create: XOR<TestResultCreateWithoutParameterInput, TestResultUncheckedCreateWithoutParameterInput>
  }

  export type TestResultUpdateWithWhereUniqueWithoutParameterInput = {
    where: TestResultWhereUniqueInput
    data: XOR<TestResultUpdateWithoutParameterInput, TestResultUncheckedUpdateWithoutParameterInput>
  }

  export type TestResultUpdateManyWithWhereWithoutParameterInput = {
    where: TestResultScalarWhereInput
    data: XOR<TestResultUpdateManyMutationInput, TestResultUncheckedUpdateManyWithoutParameterInput>
  }

  export type TestResultScalarWhereInput = {
    AND?: TestResultScalarWhereInput | TestResultScalarWhereInput[]
    OR?: TestResultScalarWhereInput[]
    NOT?: TestResultScalarWhereInput | TestResultScalarWhereInput[]
    id?: IntFilter<"TestResult"> | number
    testId?: IntFilter<"TestResult"> | number
    parameterId?: IntFilter<"TestResult"> | number
    value?: FloatFilter<"TestResult"> | number
    isPassed?: BoolFilter<"TestResult"> | boolean
    createdAt?: DateTimeFilter<"TestResult"> | Date | string
  }

  export type TestParameterCreateWithoutNormativeInput = {
    name: string
    testType: TestTypeCreateNestedOneWithoutParametersInput
    unit: MeasurementUnitCreateNestedOneWithoutParametersInput
    results?: TestResultCreateNestedManyWithoutParameterInput
  }

  export type TestParameterUncheckedCreateWithoutNormativeInput = {
    id?: number
    testTypeId: number
    unitId: number
    name: string
    results?: TestResultUncheckedCreateNestedManyWithoutParameterInput
  }

  export type TestParameterCreateOrConnectWithoutNormativeInput = {
    where: TestParameterWhereUniqueInput
    create: XOR<TestParameterCreateWithoutNormativeInput, TestParameterUncheckedCreateWithoutNormativeInput>
  }

  export type TestParameterUpsertWithoutNormativeInput = {
    update: XOR<TestParameterUpdateWithoutNormativeInput, TestParameterUncheckedUpdateWithoutNormativeInput>
    create: XOR<TestParameterCreateWithoutNormativeInput, TestParameterUncheckedCreateWithoutNormativeInput>
    where?: TestParameterWhereInput
  }

  export type TestParameterUpdateToOneWithWhereWithoutNormativeInput = {
    where?: TestParameterWhereInput
    data: XOR<TestParameterUpdateWithoutNormativeInput, TestParameterUncheckedUpdateWithoutNormativeInput>
  }

  export type TestParameterUpdateWithoutNormativeInput = {
    name?: StringFieldUpdateOperationsInput | string
    testType?: TestTypeUpdateOneRequiredWithoutParametersNestedInput
    unit?: MeasurementUnitUpdateOneRequiredWithoutParametersNestedInput
    results?: TestResultUpdateManyWithoutParameterNestedInput
  }

  export type TestParameterUncheckedUpdateWithoutNormativeInput = {
    id?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    unitId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    results?: TestResultUncheckedUpdateManyWithoutParameterNestedInput
  }

  export type BatchCreateWithoutRawMaterialInput = {
    productionDate: Date | string
    createdAt?: Date | string
    reports?: ReportCreateNestedManyWithoutBatchInput
    samples?: SampleCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutRawMaterialInput = {
    id?: number
    productionDate: Date | string
    createdAt?: Date | string
    reports?: ReportUncheckedCreateNestedManyWithoutBatchInput
    samples?: SampleUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutRawMaterialInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutRawMaterialInput, BatchUncheckedCreateWithoutRawMaterialInput>
  }

  export type BatchCreateManyRawMaterialInputEnvelope = {
    data: BatchCreateManyRawMaterialInput | BatchCreateManyRawMaterialInput[]
    skipDuplicates?: boolean
  }

  export type BatchUpsertWithWhereUniqueWithoutRawMaterialInput = {
    where: BatchWhereUniqueInput
    update: XOR<BatchUpdateWithoutRawMaterialInput, BatchUncheckedUpdateWithoutRawMaterialInput>
    create: XOR<BatchCreateWithoutRawMaterialInput, BatchUncheckedCreateWithoutRawMaterialInput>
  }

  export type BatchUpdateWithWhereUniqueWithoutRawMaterialInput = {
    where: BatchWhereUniqueInput
    data: XOR<BatchUpdateWithoutRawMaterialInput, BatchUncheckedUpdateWithoutRawMaterialInput>
  }

  export type BatchUpdateManyWithWhereWithoutRawMaterialInput = {
    where: BatchScalarWhereInput
    data: XOR<BatchUpdateManyMutationInput, BatchUncheckedUpdateManyWithoutRawMaterialInput>
  }

  export type BatchScalarWhereInput = {
    AND?: BatchScalarWhereInput | BatchScalarWhereInput[]
    OR?: BatchScalarWhereInput[]
    NOT?: BatchScalarWhereInput | BatchScalarWhereInput[]
    id?: IntFilter<"Batch"> | number
    productionDate?: DateTimeFilter<"Batch"> | Date | string
    createdAt?: DateTimeFilter<"Batch"> | Date | string
    rawMaterialId?: IntFilter<"Batch"> | number
  }

  export type RawMaterialCreateWithoutBatchesInput = {
    name: string
  }

  export type RawMaterialUncheckedCreateWithoutBatchesInput = {
    id?: number
    name: string
  }

  export type RawMaterialCreateOrConnectWithoutBatchesInput = {
    where: RawMaterialWhereUniqueInput
    create: XOR<RawMaterialCreateWithoutBatchesInput, RawMaterialUncheckedCreateWithoutBatchesInput>
  }

  export type ReportCreateWithoutBatchInput = {
    summary: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportUncheckedCreateWithoutBatchInput = {
    id?: number
    summary: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type ReportCreateOrConnectWithoutBatchInput = {
    where: ReportWhereUniqueInput
    create: XOR<ReportCreateWithoutBatchInput, ReportUncheckedCreateWithoutBatchInput>
  }

  export type ReportCreateManyBatchInputEnvelope = {
    data: ReportCreateManyBatchInput | ReportCreateManyBatchInput[]
    skipDuplicates?: boolean
  }

  export type SampleCreateWithoutBatchInput = {
    name: string
    createdAt?: Date | string
    materialType: MaterialTypeCreateNestedOneWithoutSamplesInput
    tests?: TestCreateNestedManyWithoutSampleInput
  }

  export type SampleUncheckedCreateWithoutBatchInput = {
    id?: number
    materialTypeId: number
    name: string
    createdAt?: Date | string
    tests?: TestUncheckedCreateNestedManyWithoutSampleInput
  }

  export type SampleCreateOrConnectWithoutBatchInput = {
    where: SampleWhereUniqueInput
    create: XOR<SampleCreateWithoutBatchInput, SampleUncheckedCreateWithoutBatchInput>
  }

  export type SampleCreateManyBatchInputEnvelope = {
    data: SampleCreateManyBatchInput | SampleCreateManyBatchInput[]
    skipDuplicates?: boolean
  }

  export type RawMaterialUpsertWithoutBatchesInput = {
    update: XOR<RawMaterialUpdateWithoutBatchesInput, RawMaterialUncheckedUpdateWithoutBatchesInput>
    create: XOR<RawMaterialCreateWithoutBatchesInput, RawMaterialUncheckedCreateWithoutBatchesInput>
    where?: RawMaterialWhereInput
  }

  export type RawMaterialUpdateToOneWithWhereWithoutBatchesInput = {
    where?: RawMaterialWhereInput
    data: XOR<RawMaterialUpdateWithoutBatchesInput, RawMaterialUncheckedUpdateWithoutBatchesInput>
  }

  export type RawMaterialUpdateWithoutBatchesInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type RawMaterialUncheckedUpdateWithoutBatchesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type ReportUpsertWithWhereUniqueWithoutBatchInput = {
    where: ReportWhereUniqueInput
    update: XOR<ReportUpdateWithoutBatchInput, ReportUncheckedUpdateWithoutBatchInput>
    create: XOR<ReportCreateWithoutBatchInput, ReportUncheckedCreateWithoutBatchInput>
  }

  export type ReportUpdateWithWhereUniqueWithoutBatchInput = {
    where: ReportWhereUniqueInput
    data: XOR<ReportUpdateWithoutBatchInput, ReportUncheckedUpdateWithoutBatchInput>
  }

  export type ReportUpdateManyWithWhereWithoutBatchInput = {
    where: ReportScalarWhereInput
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyWithoutBatchInput>
  }

  export type ReportScalarWhereInput = {
    AND?: ReportScalarWhereInput | ReportScalarWhereInput[]
    OR?: ReportScalarWhereInput[]
    NOT?: ReportScalarWhereInput | ReportScalarWhereInput[]
    id?: IntFilter<"Report"> | number
    batchId?: IntFilter<"Report"> | number
    summary?: JsonFilter<"Report">
    createdAt?: DateTimeFilter<"Report"> | Date | string
  }

  export type SampleUpsertWithWhereUniqueWithoutBatchInput = {
    where: SampleWhereUniqueInput
    update: XOR<SampleUpdateWithoutBatchInput, SampleUncheckedUpdateWithoutBatchInput>
    create: XOR<SampleCreateWithoutBatchInput, SampleUncheckedCreateWithoutBatchInput>
  }

  export type SampleUpdateWithWhereUniqueWithoutBatchInput = {
    where: SampleWhereUniqueInput
    data: XOR<SampleUpdateWithoutBatchInput, SampleUncheckedUpdateWithoutBatchInput>
  }

  export type SampleUpdateManyWithWhereWithoutBatchInput = {
    where: SampleScalarWhereInput
    data: XOR<SampleUpdateManyMutationInput, SampleUncheckedUpdateManyWithoutBatchInput>
  }

  export type BatchCreateWithoutSamplesInput = {
    productionDate: Date | string
    createdAt?: Date | string
    rawMaterial: RawMaterialCreateNestedOneWithoutBatchesInput
    reports?: ReportCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutSamplesInput = {
    id?: number
    productionDate: Date | string
    createdAt?: Date | string
    rawMaterialId: number
    reports?: ReportUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutSamplesInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutSamplesInput, BatchUncheckedCreateWithoutSamplesInput>
  }

  export type MaterialTypeCreateWithoutSamplesInput = {
    name: string
    category: MaterialCategoryCreateNestedOneWithoutMaterialTypesInput
    testTypes?: TestTypeCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeUncheckedCreateWithoutSamplesInput = {
    id?: number
    categoryId: number
    name: string
    testTypes?: TestTypeUncheckedCreateNestedManyWithoutMaterialTypeInput
  }

  export type MaterialTypeCreateOrConnectWithoutSamplesInput = {
    where: MaterialTypeWhereUniqueInput
    create: XOR<MaterialTypeCreateWithoutSamplesInput, MaterialTypeUncheckedCreateWithoutSamplesInput>
  }

  export type TestCreateWithoutSampleInput = {
    createdAt?: Date | string
    alerts?: AlertCreateNestedManyWithoutTestInput
    testType: TestTypeCreateNestedOneWithoutTestsInput
    results?: TestResultCreateNestedManyWithoutTestInput
  }

  export type TestUncheckedCreateWithoutSampleInput = {
    id?: number
    createdAt?: Date | string
    testTypeId: number
    alerts?: AlertUncheckedCreateNestedManyWithoutTestInput
    results?: TestResultUncheckedCreateNestedManyWithoutTestInput
  }

  export type TestCreateOrConnectWithoutSampleInput = {
    where: TestWhereUniqueInput
    create: XOR<TestCreateWithoutSampleInput, TestUncheckedCreateWithoutSampleInput>
  }

  export type TestCreateManySampleInputEnvelope = {
    data: TestCreateManySampleInput | TestCreateManySampleInput[]
    skipDuplicates?: boolean
  }

  export type BatchUpsertWithoutSamplesInput = {
    update: XOR<BatchUpdateWithoutSamplesInput, BatchUncheckedUpdateWithoutSamplesInput>
    create: XOR<BatchCreateWithoutSamplesInput, BatchUncheckedCreateWithoutSamplesInput>
    where?: BatchWhereInput
  }

  export type BatchUpdateToOneWithWhereWithoutSamplesInput = {
    where?: BatchWhereInput
    data: XOR<BatchUpdateWithoutSamplesInput, BatchUncheckedUpdateWithoutSamplesInput>
  }

  export type BatchUpdateWithoutSamplesInput = {
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rawMaterial?: RawMaterialUpdateOneRequiredWithoutBatchesNestedInput
    reports?: ReportUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutSamplesInput = {
    id?: IntFieldUpdateOperationsInput | number
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rawMaterialId?: IntFieldUpdateOperationsInput | number
    reports?: ReportUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type MaterialTypeUpsertWithoutSamplesInput = {
    update: XOR<MaterialTypeUpdateWithoutSamplesInput, MaterialTypeUncheckedUpdateWithoutSamplesInput>
    create: XOR<MaterialTypeCreateWithoutSamplesInput, MaterialTypeUncheckedCreateWithoutSamplesInput>
    where?: MaterialTypeWhereInput
  }

  export type MaterialTypeUpdateToOneWithWhereWithoutSamplesInput = {
    where?: MaterialTypeWhereInput
    data: XOR<MaterialTypeUpdateWithoutSamplesInput, MaterialTypeUncheckedUpdateWithoutSamplesInput>
  }

  export type MaterialTypeUpdateWithoutSamplesInput = {
    name?: StringFieldUpdateOperationsInput | string
    category?: MaterialCategoryUpdateOneRequiredWithoutMaterialTypesNestedInput
    testTypes?: TestTypeUpdateManyWithoutMaterialTypeNestedInput
  }

  export type MaterialTypeUncheckedUpdateWithoutSamplesInput = {
    id?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    testTypes?: TestTypeUncheckedUpdateManyWithoutMaterialTypeNestedInput
  }

  export type TestUpsertWithWhereUniqueWithoutSampleInput = {
    where: TestWhereUniqueInput
    update: XOR<TestUpdateWithoutSampleInput, TestUncheckedUpdateWithoutSampleInput>
    create: XOR<TestCreateWithoutSampleInput, TestUncheckedCreateWithoutSampleInput>
  }

  export type TestUpdateWithWhereUniqueWithoutSampleInput = {
    where: TestWhereUniqueInput
    data: XOR<TestUpdateWithoutSampleInput, TestUncheckedUpdateWithoutSampleInput>
  }

  export type TestUpdateManyWithWhereWithoutSampleInput = {
    where: TestScalarWhereInput
    data: XOR<TestUpdateManyMutationInput, TestUncheckedUpdateManyWithoutSampleInput>
  }

  export type AlertCreateWithoutTestInput = {
    message: string
    createdAt?: Date | string
    severity: AlertSeverityCreateNestedOneWithoutAlertsInput
  }

  export type AlertUncheckedCreateWithoutTestInput = {
    id?: number
    message: string
    createdAt?: Date | string
    severityId: number
  }

  export type AlertCreateOrConnectWithoutTestInput = {
    where: AlertWhereUniqueInput
    create: XOR<AlertCreateWithoutTestInput, AlertUncheckedCreateWithoutTestInput>
  }

  export type AlertCreateManyTestInputEnvelope = {
    data: AlertCreateManyTestInput | AlertCreateManyTestInput[]
    skipDuplicates?: boolean
  }

  export type SampleCreateWithoutTestsInput = {
    name: string
    createdAt?: Date | string
    batch: BatchCreateNestedOneWithoutSamplesInput
    materialType: MaterialTypeCreateNestedOneWithoutSamplesInput
  }

  export type SampleUncheckedCreateWithoutTestsInput = {
    id?: number
    batchId: number
    materialTypeId: number
    name: string
    createdAt?: Date | string
  }

  export type SampleCreateOrConnectWithoutTestsInput = {
    where: SampleWhereUniqueInput
    create: XOR<SampleCreateWithoutTestsInput, SampleUncheckedCreateWithoutTestsInput>
  }

  export type TestTypeCreateWithoutTestsInput = {
    name: string
    parameters?: TestParameterCreateNestedManyWithoutTestTypeInput
    gost: GostCreateNestedOneWithoutTestTypesInput
    materialType: MaterialTypeCreateNestedOneWithoutTestTypesInput
  }

  export type TestTypeUncheckedCreateWithoutTestsInput = {
    id?: number
    materialTypeId: number
    gostId: number
    name: string
    parameters?: TestParameterUncheckedCreateNestedManyWithoutTestTypeInput
  }

  export type TestTypeCreateOrConnectWithoutTestsInput = {
    where: TestTypeWhereUniqueInput
    create: XOR<TestTypeCreateWithoutTestsInput, TestTypeUncheckedCreateWithoutTestsInput>
  }

  export type TestResultCreateWithoutTestInput = {
    value: number
    isPassed: boolean
    createdAt?: Date | string
    parameter: TestParameterCreateNestedOneWithoutResultsInput
  }

  export type TestResultUncheckedCreateWithoutTestInput = {
    id?: number
    parameterId: number
    value: number
    isPassed: boolean
    createdAt?: Date | string
  }

  export type TestResultCreateOrConnectWithoutTestInput = {
    where: TestResultWhereUniqueInput
    create: XOR<TestResultCreateWithoutTestInput, TestResultUncheckedCreateWithoutTestInput>
  }

  export type TestResultCreateManyTestInputEnvelope = {
    data: TestResultCreateManyTestInput | TestResultCreateManyTestInput[]
    skipDuplicates?: boolean
  }

  export type AlertUpsertWithWhereUniqueWithoutTestInput = {
    where: AlertWhereUniqueInput
    update: XOR<AlertUpdateWithoutTestInput, AlertUncheckedUpdateWithoutTestInput>
    create: XOR<AlertCreateWithoutTestInput, AlertUncheckedCreateWithoutTestInput>
  }

  export type AlertUpdateWithWhereUniqueWithoutTestInput = {
    where: AlertWhereUniqueInput
    data: XOR<AlertUpdateWithoutTestInput, AlertUncheckedUpdateWithoutTestInput>
  }

  export type AlertUpdateManyWithWhereWithoutTestInput = {
    where: AlertScalarWhereInput
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyWithoutTestInput>
  }

  export type AlertScalarWhereInput = {
    AND?: AlertScalarWhereInput | AlertScalarWhereInput[]
    OR?: AlertScalarWhereInput[]
    NOT?: AlertScalarWhereInput | AlertScalarWhereInput[]
    id?: IntFilter<"Alert"> | number
    testId?: IntFilter<"Alert"> | number
    message?: StringFilter<"Alert"> | string
    createdAt?: DateTimeFilter<"Alert"> | Date | string
    severityId?: IntFilter<"Alert"> | number
  }

  export type SampleUpsertWithoutTestsInput = {
    update: XOR<SampleUpdateWithoutTestsInput, SampleUncheckedUpdateWithoutTestsInput>
    create: XOR<SampleCreateWithoutTestsInput, SampleUncheckedCreateWithoutTestsInput>
    where?: SampleWhereInput
  }

  export type SampleUpdateToOneWithWhereWithoutTestsInput = {
    where?: SampleWhereInput
    data: XOR<SampleUpdateWithoutTestsInput, SampleUncheckedUpdateWithoutTestsInput>
  }

  export type SampleUpdateWithoutTestsInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutSamplesNestedInput
    materialType?: MaterialTypeUpdateOneRequiredWithoutSamplesNestedInput
  }

  export type SampleUncheckedUpdateWithoutTestsInput = {
    id?: IntFieldUpdateOperationsInput | number
    batchId?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestTypeUpsertWithoutTestsInput = {
    update: XOR<TestTypeUpdateWithoutTestsInput, TestTypeUncheckedUpdateWithoutTestsInput>
    create: XOR<TestTypeCreateWithoutTestsInput, TestTypeUncheckedCreateWithoutTestsInput>
    where?: TestTypeWhereInput
  }

  export type TestTypeUpdateToOneWithWhereWithoutTestsInput = {
    where?: TestTypeWhereInput
    data: XOR<TestTypeUpdateWithoutTestsInput, TestTypeUncheckedUpdateWithoutTestsInput>
  }

  export type TestTypeUpdateWithoutTestsInput = {
    name?: StringFieldUpdateOperationsInput | string
    parameters?: TestParameterUpdateManyWithoutTestTypeNestedInput
    gost?: GostUpdateOneRequiredWithoutTestTypesNestedInput
    materialType?: MaterialTypeUpdateOneRequiredWithoutTestTypesNestedInput
  }

  export type TestTypeUncheckedUpdateWithoutTestsInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    gostId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    parameters?: TestParameterUncheckedUpdateManyWithoutTestTypeNestedInput
  }

  export type TestResultUpsertWithWhereUniqueWithoutTestInput = {
    where: TestResultWhereUniqueInput
    update: XOR<TestResultUpdateWithoutTestInput, TestResultUncheckedUpdateWithoutTestInput>
    create: XOR<TestResultCreateWithoutTestInput, TestResultUncheckedCreateWithoutTestInput>
  }

  export type TestResultUpdateWithWhereUniqueWithoutTestInput = {
    where: TestResultWhereUniqueInput
    data: XOR<TestResultUpdateWithoutTestInput, TestResultUncheckedUpdateWithoutTestInput>
  }

  export type TestResultUpdateManyWithWhereWithoutTestInput = {
    where: TestResultScalarWhereInput
    data: XOR<TestResultUpdateManyMutationInput, TestResultUncheckedUpdateManyWithoutTestInput>
  }

  export type TestParameterCreateWithoutResultsInput = {
    name: string
    normative?: NormativeCreateNestedOneWithoutParameterInput
    testType: TestTypeCreateNestedOneWithoutParametersInput
    unit: MeasurementUnitCreateNestedOneWithoutParametersInput
  }

  export type TestParameterUncheckedCreateWithoutResultsInput = {
    id?: number
    testTypeId: number
    unitId: number
    name: string
    normative?: NormativeUncheckedCreateNestedOneWithoutParameterInput
  }

  export type TestParameterCreateOrConnectWithoutResultsInput = {
    where: TestParameterWhereUniqueInput
    create: XOR<TestParameterCreateWithoutResultsInput, TestParameterUncheckedCreateWithoutResultsInput>
  }

  export type TestCreateWithoutResultsInput = {
    createdAt?: Date | string
    alerts?: AlertCreateNestedManyWithoutTestInput
    sample: SampleCreateNestedOneWithoutTestsInput
    testType: TestTypeCreateNestedOneWithoutTestsInput
  }

  export type TestUncheckedCreateWithoutResultsInput = {
    id?: number
    createdAt?: Date | string
    sampleId: number
    testTypeId: number
    alerts?: AlertUncheckedCreateNestedManyWithoutTestInput
  }

  export type TestCreateOrConnectWithoutResultsInput = {
    where: TestWhereUniqueInput
    create: XOR<TestCreateWithoutResultsInput, TestUncheckedCreateWithoutResultsInput>
  }

  export type TestParameterUpsertWithoutResultsInput = {
    update: XOR<TestParameterUpdateWithoutResultsInput, TestParameterUncheckedUpdateWithoutResultsInput>
    create: XOR<TestParameterCreateWithoutResultsInput, TestParameterUncheckedCreateWithoutResultsInput>
    where?: TestParameterWhereInput
  }

  export type TestParameterUpdateToOneWithWhereWithoutResultsInput = {
    where?: TestParameterWhereInput
    data: XOR<TestParameterUpdateWithoutResultsInput, TestParameterUncheckedUpdateWithoutResultsInput>
  }

  export type TestParameterUpdateWithoutResultsInput = {
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUpdateOneWithoutParameterNestedInput
    testType?: TestTypeUpdateOneRequiredWithoutParametersNestedInput
    unit?: MeasurementUnitUpdateOneRequiredWithoutParametersNestedInput
  }

  export type TestParameterUncheckedUpdateWithoutResultsInput = {
    id?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    unitId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUncheckedUpdateOneWithoutParameterNestedInput
  }

  export type TestUpsertWithoutResultsInput = {
    update: XOR<TestUpdateWithoutResultsInput, TestUncheckedUpdateWithoutResultsInput>
    create: XOR<TestCreateWithoutResultsInput, TestUncheckedCreateWithoutResultsInput>
    where?: TestWhereInput
  }

  export type TestUpdateToOneWithWhereWithoutResultsInput = {
    where?: TestWhereInput
    data: XOR<TestUpdateWithoutResultsInput, TestUncheckedUpdateWithoutResultsInput>
  }

  export type TestUpdateWithoutResultsInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUpdateManyWithoutTestNestedInput
    sample?: SampleUpdateOneRequiredWithoutTestsNestedInput
    testType?: TestTypeUpdateOneRequiredWithoutTestsNestedInput
  }

  export type TestUncheckedUpdateWithoutResultsInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sampleId?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    alerts?: AlertUncheckedUpdateManyWithoutTestNestedInput
  }

  export type AlertSeverityCreateWithoutAlertsInput = {
    name: string
  }

  export type AlertSeverityUncheckedCreateWithoutAlertsInput = {
    id?: number
    name: string
  }

  export type AlertSeverityCreateOrConnectWithoutAlertsInput = {
    where: AlertSeverityWhereUniqueInput
    create: XOR<AlertSeverityCreateWithoutAlertsInput, AlertSeverityUncheckedCreateWithoutAlertsInput>
  }

  export type TestCreateWithoutAlertsInput = {
    createdAt?: Date | string
    sample: SampleCreateNestedOneWithoutTestsInput
    testType: TestTypeCreateNestedOneWithoutTestsInput
    results?: TestResultCreateNestedManyWithoutTestInput
  }

  export type TestUncheckedCreateWithoutAlertsInput = {
    id?: number
    createdAt?: Date | string
    sampleId: number
    testTypeId: number
    results?: TestResultUncheckedCreateNestedManyWithoutTestInput
  }

  export type TestCreateOrConnectWithoutAlertsInput = {
    where: TestWhereUniqueInput
    create: XOR<TestCreateWithoutAlertsInput, TestUncheckedCreateWithoutAlertsInput>
  }

  export type AlertSeverityUpsertWithoutAlertsInput = {
    update: XOR<AlertSeverityUpdateWithoutAlertsInput, AlertSeverityUncheckedUpdateWithoutAlertsInput>
    create: XOR<AlertSeverityCreateWithoutAlertsInput, AlertSeverityUncheckedCreateWithoutAlertsInput>
    where?: AlertSeverityWhereInput
  }

  export type AlertSeverityUpdateToOneWithWhereWithoutAlertsInput = {
    where?: AlertSeverityWhereInput
    data: XOR<AlertSeverityUpdateWithoutAlertsInput, AlertSeverityUncheckedUpdateWithoutAlertsInput>
  }

  export type AlertSeverityUpdateWithoutAlertsInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type AlertSeverityUncheckedUpdateWithoutAlertsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestUpsertWithoutAlertsInput = {
    update: XOR<TestUpdateWithoutAlertsInput, TestUncheckedUpdateWithoutAlertsInput>
    create: XOR<TestCreateWithoutAlertsInput, TestUncheckedCreateWithoutAlertsInput>
    where?: TestWhereInput
  }

  export type TestUpdateToOneWithWhereWithoutAlertsInput = {
    where?: TestWhereInput
    data: XOR<TestUpdateWithoutAlertsInput, TestUncheckedUpdateWithoutAlertsInput>
  }

  export type TestUpdateWithoutAlertsInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sample?: SampleUpdateOneRequiredWithoutTestsNestedInput
    testType?: TestTypeUpdateOneRequiredWithoutTestsNestedInput
    results?: TestResultUpdateManyWithoutTestNestedInput
  }

  export type TestUncheckedUpdateWithoutAlertsInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sampleId?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    results?: TestResultUncheckedUpdateManyWithoutTestNestedInput
  }

  export type AlertCreateWithoutSeverityInput = {
    message: string
    createdAt?: Date | string
    test: TestCreateNestedOneWithoutAlertsInput
  }

  export type AlertUncheckedCreateWithoutSeverityInput = {
    id?: number
    testId: number
    message: string
    createdAt?: Date | string
  }

  export type AlertCreateOrConnectWithoutSeverityInput = {
    where: AlertWhereUniqueInput
    create: XOR<AlertCreateWithoutSeverityInput, AlertUncheckedCreateWithoutSeverityInput>
  }

  export type AlertCreateManySeverityInputEnvelope = {
    data: AlertCreateManySeverityInput | AlertCreateManySeverityInput[]
    skipDuplicates?: boolean
  }

  export type AlertUpsertWithWhereUniqueWithoutSeverityInput = {
    where: AlertWhereUniqueInput
    update: XOR<AlertUpdateWithoutSeverityInput, AlertUncheckedUpdateWithoutSeverityInput>
    create: XOR<AlertCreateWithoutSeverityInput, AlertUncheckedCreateWithoutSeverityInput>
  }

  export type AlertUpdateWithWhereUniqueWithoutSeverityInput = {
    where: AlertWhereUniqueInput
    data: XOR<AlertUpdateWithoutSeverityInput, AlertUncheckedUpdateWithoutSeverityInput>
  }

  export type AlertUpdateManyWithWhereWithoutSeverityInput = {
    where: AlertScalarWhereInput
    data: XOR<AlertUpdateManyMutationInput, AlertUncheckedUpdateManyWithoutSeverityInput>
  }

  export type BatchCreateWithoutReportsInput = {
    productionDate: Date | string
    createdAt?: Date | string
    rawMaterial: RawMaterialCreateNestedOneWithoutBatchesInput
    samples?: SampleCreateNestedManyWithoutBatchInput
  }

  export type BatchUncheckedCreateWithoutReportsInput = {
    id?: number
    productionDate: Date | string
    createdAt?: Date | string
    rawMaterialId: number
    samples?: SampleUncheckedCreateNestedManyWithoutBatchInput
  }

  export type BatchCreateOrConnectWithoutReportsInput = {
    where: BatchWhereUniqueInput
    create: XOR<BatchCreateWithoutReportsInput, BatchUncheckedCreateWithoutReportsInput>
  }

  export type BatchUpsertWithoutReportsInput = {
    update: XOR<BatchUpdateWithoutReportsInput, BatchUncheckedUpdateWithoutReportsInput>
    create: XOR<BatchCreateWithoutReportsInput, BatchUncheckedCreateWithoutReportsInput>
    where?: BatchWhereInput
  }

  export type BatchUpdateToOneWithWhereWithoutReportsInput = {
    where?: BatchWhereInput
    data: XOR<BatchUpdateWithoutReportsInput, BatchUncheckedUpdateWithoutReportsInput>
  }

  export type BatchUpdateWithoutReportsInput = {
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rawMaterial?: RawMaterialUpdateOneRequiredWithoutBatchesNestedInput
    samples?: SampleUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutReportsInput = {
    id?: IntFieldUpdateOperationsInput | number
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rawMaterialId?: IntFieldUpdateOperationsInput | number
    samples?: SampleUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type UserCreateWithoutRoleInput = {
    email: string
    name: string
    createdAt?: Date | string
    password: string
  }

  export type UserUncheckedCreateWithoutRoleInput = {
    id?: number
    email: string
    name: string
    createdAt?: Date | string
    password: string
  }

  export type UserCreateOrConnectWithoutRoleInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserCreateManyRoleInputEnvelope = {
    data: UserCreateManyRoleInput | UserCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserUpdateWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
  }

  export type UserUpdateManyWithWhereWithoutRoleInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutRoleInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: IntFilter<"User"> | number
    email?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    createdAt?: DateTimeFilter<"User"> | Date | string
    password?: StringFilter<"User"> | string
    roleId?: IntFilter<"User"> | number
  }

  export type RoleCreateWithoutUsersInput = {
    name: string
  }

  export type RoleUncheckedCreateWithoutUsersInput = {
    id?: number
    name: string
  }

  export type RoleCreateOrConnectWithoutUsersInput = {
    where: RoleWhereUniqueInput
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
  }

  export type RoleUpsertWithoutUsersInput = {
    update: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    where?: RoleWhereInput
  }

  export type RoleUpdateToOneWithWhereWithoutUsersInput = {
    where?: RoleWhereInput
    data: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type RoleUpdateWithoutUsersInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type RoleUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type MaterialTypeCreateManyCategoryInput = {
    id?: number
    name: string
  }

  export type MaterialTypeUpdateWithoutCategoryInput = {
    name?: StringFieldUpdateOperationsInput | string
    samples?: SampleUpdateManyWithoutMaterialTypeNestedInput
    testTypes?: TestTypeUpdateManyWithoutMaterialTypeNestedInput
  }

  export type MaterialTypeUncheckedUpdateWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    samples?: SampleUncheckedUpdateManyWithoutMaterialTypeNestedInput
    testTypes?: TestTypeUncheckedUpdateManyWithoutMaterialTypeNestedInput
  }

  export type MaterialTypeUncheckedUpdateManyWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type SampleCreateManyMaterialTypeInput = {
    id?: number
    batchId: number
    name: string
    createdAt?: Date | string
  }

  export type TestTypeCreateManyMaterialTypeInput = {
    id?: number
    gostId: number
    name: string
  }

  export type SampleUpdateWithoutMaterialTypeInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    batch?: BatchUpdateOneRequiredWithoutSamplesNestedInput
    tests?: TestUpdateManyWithoutSampleNestedInput
  }

  export type SampleUncheckedUpdateWithoutMaterialTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    batchId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tests?: TestUncheckedUpdateManyWithoutSampleNestedInput
  }

  export type SampleUncheckedUpdateManyWithoutMaterialTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    batchId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestTypeUpdateWithoutMaterialTypeInput = {
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUpdateManyWithoutTestTypeNestedInput
    parameters?: TestParameterUpdateManyWithoutTestTypeNestedInput
    gost?: GostUpdateOneRequiredWithoutTestTypesNestedInput
  }

  export type TestTypeUncheckedUpdateWithoutMaterialTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    gostId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUncheckedUpdateManyWithoutTestTypeNestedInput
    parameters?: TestParameterUncheckedUpdateManyWithoutTestTypeNestedInput
  }

  export type TestTypeUncheckedUpdateManyWithoutMaterialTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    gostId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestTypeCreateManyGostInput = {
    id?: number
    materialTypeId: number
    name: string
  }

  export type TestTypeUpdateWithoutGostInput = {
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUpdateManyWithoutTestTypeNestedInput
    parameters?: TestParameterUpdateManyWithoutTestTypeNestedInput
    materialType?: MaterialTypeUpdateOneRequiredWithoutTestTypesNestedInput
  }

  export type TestTypeUncheckedUpdateWithoutGostInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    tests?: TestUncheckedUpdateManyWithoutTestTypeNestedInput
    parameters?: TestParameterUncheckedUpdateManyWithoutTestTypeNestedInput
  }

  export type TestTypeUncheckedUpdateManyWithoutGostInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestParameterCreateManyUnitInput = {
    id?: number
    testTypeId: number
    name: string
  }

  export type TestParameterUpdateWithoutUnitInput = {
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUpdateOneWithoutParameterNestedInput
    testType?: TestTypeUpdateOneRequiredWithoutParametersNestedInput
    results?: TestResultUpdateManyWithoutParameterNestedInput
  }

  export type TestParameterUncheckedUpdateWithoutUnitInput = {
    id?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUncheckedUpdateOneWithoutParameterNestedInput
    results?: TestResultUncheckedUpdateManyWithoutParameterNestedInput
  }

  export type TestParameterUncheckedUpdateManyWithoutUnitInput = {
    id?: IntFieldUpdateOperationsInput | number
    testTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestCreateManyTestTypeInput = {
    id?: number
    createdAt?: Date | string
    sampleId: number
  }

  export type TestParameterCreateManyTestTypeInput = {
    id?: number
    unitId: number
    name: string
  }

  export type TestUpdateWithoutTestTypeInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUpdateManyWithoutTestNestedInput
    sample?: SampleUpdateOneRequiredWithoutTestsNestedInput
    results?: TestResultUpdateManyWithoutTestNestedInput
  }

  export type TestUncheckedUpdateWithoutTestTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sampleId?: IntFieldUpdateOperationsInput | number
    alerts?: AlertUncheckedUpdateManyWithoutTestNestedInput
    results?: TestResultUncheckedUpdateManyWithoutTestNestedInput
  }

  export type TestUncheckedUpdateManyWithoutTestTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sampleId?: IntFieldUpdateOperationsInput | number
  }

  export type TestParameterUpdateWithoutTestTypeInput = {
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUpdateOneWithoutParameterNestedInput
    unit?: MeasurementUnitUpdateOneRequiredWithoutParametersNestedInput
    results?: TestResultUpdateManyWithoutParameterNestedInput
  }

  export type TestParameterUncheckedUpdateWithoutTestTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    unitId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    normative?: NormativeUncheckedUpdateOneWithoutParameterNestedInput
    results?: TestResultUncheckedUpdateManyWithoutParameterNestedInput
  }

  export type TestParameterUncheckedUpdateManyWithoutTestTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    unitId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type TestResultCreateManyParameterInput = {
    id?: number
    testId: number
    value: number
    isPassed: boolean
    createdAt?: Date | string
  }

  export type TestResultUpdateWithoutParameterInput = {
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    test?: TestUpdateOneRequiredWithoutResultsNestedInput
  }

  export type TestResultUncheckedUpdateWithoutParameterInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestResultUncheckedUpdateManyWithoutParameterInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BatchCreateManyRawMaterialInput = {
    id?: number
    productionDate: Date | string
    createdAt?: Date | string
  }

  export type BatchUpdateWithoutRawMaterialInput = {
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: ReportUpdateManyWithoutBatchNestedInput
    samples?: SampleUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateWithoutRawMaterialInput = {
    id?: IntFieldUpdateOperationsInput | number
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reports?: ReportUncheckedUpdateManyWithoutBatchNestedInput
    samples?: SampleUncheckedUpdateManyWithoutBatchNestedInput
  }

  export type BatchUncheckedUpdateManyWithoutRawMaterialInput = {
    id?: IntFieldUpdateOperationsInput | number
    productionDate?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportCreateManyBatchInput = {
    id?: number
    summary: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type SampleCreateManyBatchInput = {
    id?: number
    materialTypeId: number
    name: string
    createdAt?: Date | string
  }

  export type ReportUpdateWithoutBatchInput = {
    summary?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUncheckedUpdateWithoutBatchInput = {
    id?: IntFieldUpdateOperationsInput | number
    summary?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUncheckedUpdateManyWithoutBatchInput = {
    id?: IntFieldUpdateOperationsInput | number
    summary?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SampleUpdateWithoutBatchInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    materialType?: MaterialTypeUpdateOneRequiredWithoutSamplesNestedInput
    tests?: TestUpdateManyWithoutSampleNestedInput
  }

  export type SampleUncheckedUpdateWithoutBatchInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tests?: TestUncheckedUpdateManyWithoutSampleNestedInput
  }

  export type SampleUncheckedUpdateManyWithoutBatchInput = {
    id?: IntFieldUpdateOperationsInput | number
    materialTypeId?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestCreateManySampleInput = {
    id?: number
    createdAt?: Date | string
    testTypeId: number
  }

  export type TestUpdateWithoutSampleInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    alerts?: AlertUpdateManyWithoutTestNestedInput
    testType?: TestTypeUpdateOneRequiredWithoutTestsNestedInput
    results?: TestResultUpdateManyWithoutTestNestedInput
  }

  export type TestUncheckedUpdateWithoutSampleInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    testTypeId?: IntFieldUpdateOperationsInput | number
    alerts?: AlertUncheckedUpdateManyWithoutTestNestedInput
    results?: TestResultUncheckedUpdateManyWithoutTestNestedInput
  }

  export type TestUncheckedUpdateManyWithoutSampleInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    testTypeId?: IntFieldUpdateOperationsInput | number
  }

  export type AlertCreateManyTestInput = {
    id?: number
    message: string
    createdAt?: Date | string
    severityId: number
  }

  export type TestResultCreateManyTestInput = {
    id?: number
    parameterId: number
    value: number
    isPassed: boolean
    createdAt?: Date | string
  }

  export type AlertUpdateWithoutTestInput = {
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    severity?: AlertSeverityUpdateOneRequiredWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateWithoutTestInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    severityId?: IntFieldUpdateOperationsInput | number
  }

  export type AlertUncheckedUpdateManyWithoutTestInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    severityId?: IntFieldUpdateOperationsInput | number
  }

  export type TestResultUpdateWithoutTestInput = {
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parameter?: TestParameterUpdateOneRequiredWithoutResultsNestedInput
  }

  export type TestResultUncheckedUpdateWithoutTestInput = {
    id?: IntFieldUpdateOperationsInput | number
    parameterId?: IntFieldUpdateOperationsInput | number
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TestResultUncheckedUpdateManyWithoutTestInput = {
    id?: IntFieldUpdateOperationsInput | number
    parameterId?: IntFieldUpdateOperationsInput | number
    value?: FloatFieldUpdateOperationsInput | number
    isPassed?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertCreateManySeverityInput = {
    id?: number
    testId: number
    message: string
    createdAt?: Date | string
  }

  export type AlertUpdateWithoutSeverityInput = {
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    test?: TestUpdateOneRequiredWithoutAlertsNestedInput
  }

  export type AlertUncheckedUpdateWithoutSeverityInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AlertUncheckedUpdateManyWithoutSeverityInput = {
    id?: IntFieldUpdateOperationsInput | number
    testId?: IntFieldUpdateOperationsInput | number
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyRoleInput = {
    id?: number
    email: string
    name: string
    createdAt?: Date | string
    password: string
  }

  export type UserUpdateWithoutRoleInput = {
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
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