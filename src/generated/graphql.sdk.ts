// @ts-nocheck
import { GraphQLClient, RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /**
   * A signed eight-byte integer. The upper big integer values are greater than the
   * max value for a JavaScript number. Therefore all big integers will be output as
   * strings and not numbers.
   */
  BigInt: { input: string; output: string; }
  /** A location in a connection that can be used for resuming pagination. */
  Cursor: { input: string; output: string; }
  /**
   * A point in time as described by the [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) and, if it has a timezone, [RFC
   * 3339](https://datatracker.ietf.org/doc/html/rfc3339) standards. Input values
   * that do not conform to both ISO 8601 and RFC 3339 may be coerced, which may lead
   * to unexpected results.
   */
  Datetime: { input: Date; output: string; }
  /** Represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: unknown; output: unknown; }
  /** A universally unique identifier as defined by [RFC 4122](https://tools.ietf.org/html/rfc4122). */
  UUID: { input: string; output: string; }
};

export type ApiToken = Node & {
  __typename?: 'ApiToken';
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  createdBy: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  expiresAt?: Maybe<Scalars['Datetime']['output']>;
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  lastUsedAt?: Maybe<Scalars['Datetime']['output']>;
  name: Scalars['String']['output'];
  /** Reads a single `Namespace` that is related to this `ApiToken`. */
  namespace?: Maybe<Namespace>;
  namespaceId: Scalars['UUID']['output'];
  /** Reads a single `Repository` that is related to this `ApiToken`. */
  repository?: Maybe<Repository>;
  repositoryId?: Maybe<Scalars['UUID']['output']>;
  rowId: Scalars['UUID']['output'];
  scope: Scalars['String']['output'];
  tokenHash: Scalars['String']['output'];
  tokenPrefix: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
};

/**
 * A condition to be used against `ApiToken` object types. All fields are tested
 * for equality and combined with a logical ‘and.’
 */
export type ApiTokenCondition = {
  /** Checks for equality with the object’s `createdBy` field. */
  createdBy?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `isActive` field. */
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks for equality with the object’s `namespaceId` field. */
  namespaceId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `tokenHash` field. */
  tokenHash?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `tokenPrefix` field. */
  tokenPrefix?: InputMaybe<Scalars['String']['input']>;
};

/** A connection to a list of `ApiToken` values. */
export type ApiTokenConnection = {
  __typename?: 'ApiTokenConnection';
  /** A list of edges which contains the `ApiToken` and cursor to aid in pagination. */
  edges: Array<Maybe<ApiTokenEdge>>;
  /** A list of `ApiToken` objects. */
  nodes: Array<Maybe<ApiToken>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `ApiToken` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `ApiToken` edge in the connection. */
export type ApiTokenEdge = {
  __typename?: 'ApiTokenEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `ApiToken` at the end of the edge. */
  node?: Maybe<ApiToken>;
};

/** A filter to be used against `ApiToken` object types. All fields are combined with a logical ‘and.’ */
export type ApiTokenFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<ApiTokenFilter>>;
  /** Filter by the object’s `createdBy` field. */
  createdBy?: InputMaybe<StringFilter>;
  /** Filter by the object’s `isActive` field. */
  isActive?: InputMaybe<BooleanFilter>;
  /** Filter by the object’s `namespace` relation. */
  namespace?: InputMaybe<NamespaceFilter>;
  /** Filter by the object’s `namespaceId` field. */
  namespaceId?: InputMaybe<UuidFilter>;
  /** Negates the expression. */
  not?: InputMaybe<ApiTokenFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<ApiTokenFilter>>;
  /** Filter by the object’s `repository` relation. */
  repository?: InputMaybe<RepositoryFilter>;
  /** A related `repository` exists. */
  repositoryExists?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `tokenHash` field. */
  tokenHash?: InputMaybe<StringFilter>;
  /** Filter by the object’s `tokenPrefix` field. */
  tokenPrefix?: InputMaybe<StringFilter>;
};

/** Methods to use when ordering `ApiToken`. */
export enum ApiTokenOrderBy {
  CreatedByAsc = 'CREATED_BY_ASC',
  CreatedByDesc = 'CREATED_BY_DESC',
  IsActiveAsc = 'IS_ACTIVE_ASC',
  IsActiveDesc = 'IS_ACTIVE_DESC',
  NamespaceIdAsc = 'NAMESPACE_ID_ASC',
  NamespaceIdDesc = 'NAMESPACE_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RepositoryIdAsc = 'REPOSITORY_ID_ASC',
  RepositoryIdDesc = 'REPOSITORY_ID_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  TokenHashAsc = 'TOKEN_HASH_ASC',
  TokenHashDesc = 'TOKEN_HASH_DESC',
  TokenPrefixAsc = 'TOKEN_PREFIX_ASC',
  TokenPrefixDesc = 'TOKEN_PREFIX_DESC'
}

export type Artifact = Node & {
  __typename?: 'Artifact';
  /** Reads and enables pagination through a set of `CargoMetadatum`. */
  cargoMetadata: CargoMetadatumConnection;
  /** Reads a single `ContainerMetadatum` that is related to this `Artifact`. */
  containerMetadatum?: Maybe<ContainerMetadatum>;
  content?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  digest: Scalars['String']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  mediaType: Scalars['String']['output'];
  /** Reads and enables pagination through a set of `NpmMetadatum`. */
  npmMetadata: NpmMetadatumConnection;
  /** Reads and enables pagination through a set of `PypiMetadatum`. */
  pypiMetadata: PypiMetadatumConnection;
  /** Reads a single `Repository` that is related to this `Artifact`. */
  repository?: Maybe<Repository>;
  repositoryId: Scalars['UUID']['output'];
  rowId: Scalars['UUID']['output'];
  /** Reads and enables pagination through a set of `ScanResult`. */
  scanResults: ScanResultConnection;
  /** Reads a single `SchemaMetadatum` that is related to this `Artifact`. */
  schemaMetadatum?: Maybe<SchemaMetadatum>;
  size: Scalars['BigInt']['output'];
  storagePath?: Maybe<Scalars['String']['output']>;
  subject?: Maybe<Scalars['String']['output']>;
  /** Reads and enables pagination through a set of `Tag`. */
  tags: TagConnection;
  /** Reads a single `WasmMetadatum` that is related to this `Artifact`. */
  wasmMetadatum?: Maybe<WasmMetadatum>;
};


export type ArtifactCargoMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<CargoMetadatumCondition>;
  filter?: InputMaybe<CargoMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<CargoMetadatumOrderBy>>;
};


export type ArtifactNpmMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<NpmMetadatumCondition>;
  filter?: InputMaybe<NpmMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<NpmMetadatumOrderBy>>;
};


export type ArtifactPypiMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<PypiMetadatumCondition>;
  filter?: InputMaybe<PypiMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<PypiMetadatumOrderBy>>;
};


export type ArtifactScanResultsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ScanResultCondition>;
  filter?: InputMaybe<ScanResultFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ScanResultOrderBy>>;
};


export type ArtifactTagsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<TagCondition>;
  filter?: InputMaybe<TagFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<TagOrderBy>>;
};

/**
 * A condition to be used against `Artifact` object types. All fields are tested
 * for equality and combined with a logical ‘and.’
 */
export type ArtifactCondition = {
  /** Checks for equality with the object’s `digest` field. */
  digest?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `subject` field. */
  subject?: InputMaybe<Scalars['String']['input']>;
};

/** A connection to a list of `Artifact` values. */
export type ArtifactConnection = {
  __typename?: 'ArtifactConnection';
  /** A list of edges which contains the `Artifact` and cursor to aid in pagination. */
  edges: Array<Maybe<ArtifactEdge>>;
  /** A list of `Artifact` objects. */
  nodes: Array<Maybe<Artifact>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `Artifact` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `Artifact` edge in the connection. */
export type ArtifactEdge = {
  __typename?: 'ArtifactEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `Artifact` at the end of the edge. */
  node?: Maybe<Artifact>;
};

/** A filter to be used against `Artifact` object types. All fields are combined with a logical ‘and.’ */
export type ArtifactFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<ArtifactFilter>>;
  /** Filter by the object’s `cargoMetadata` relation. */
  cargoMetadata?: InputMaybe<ArtifactToManyCargoMetadatumFilter>;
  /** Some related `cargoMetadata` exist. */
  cargoMetadataExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `containerMetadatum` relation. */
  containerMetadatum?: InputMaybe<ContainerMetadatumFilter>;
  /** A related `containerMetadatum` exists. */
  containerMetadatumExists?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `digest` field. */
  digest?: InputMaybe<StringFilter>;
  /** Negates the expression. */
  not?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `npmMetadata` relation. */
  npmMetadata?: InputMaybe<ArtifactToManyNpmMetadatumFilter>;
  /** Some related `npmMetadata` exist. */
  npmMetadataExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<ArtifactFilter>>;
  /** Filter by the object’s `pypiMetadata` relation. */
  pypiMetadata?: InputMaybe<ArtifactToManyPypiMetadatumFilter>;
  /** Some related `pypiMetadata` exist. */
  pypiMetadataExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `repository` relation. */
  repository?: InputMaybe<RepositoryFilter>;
  /** Filter by the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `scanResults` relation. */
  scanResults?: InputMaybe<ArtifactToManyScanResultFilter>;
  /** Some related `scanResults` exist. */
  scanResultsExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `schemaMetadatum` relation. */
  schemaMetadatum?: InputMaybe<SchemaMetadatumFilter>;
  /** A related `schemaMetadatum` exists. */
  schemaMetadatumExists?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `subject` field. */
  subject?: InputMaybe<StringFilter>;
  /** Filter by the object’s `tags` relation. */
  tags?: InputMaybe<ArtifactToManyTagFilter>;
  /** Some related `tags` exist. */
  tagsExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `wasmMetadatum` relation. */
  wasmMetadatum?: InputMaybe<WasmMetadatumFilter>;
  /** A related `wasmMetadatum` exists. */
  wasmMetadatumExists?: InputMaybe<Scalars['Boolean']['input']>;
};

/** An input for mutations affecting `Artifact` */
export type ArtifactInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  digest: Scalars['String']['input'];
  mediaType: Scalars['String']['input'];
  repositoryId: Scalars['UUID']['input'];
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  size: Scalars['BigInt']['input'];
  storagePath?: InputMaybe<Scalars['String']['input']>;
  subject?: InputMaybe<Scalars['String']['input']>;
};

/** Methods to use when ordering `Artifact`. */
export enum ArtifactOrderBy {
  DigestAsc = 'DIGEST_ASC',
  DigestDesc = 'DIGEST_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RepositoryIdAsc = 'REPOSITORY_ID_ASC',
  RepositoryIdDesc = 'REPOSITORY_ID_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  SubjectAsc = 'SUBJECT_ASC',
  SubjectDesc = 'SUBJECT_DESC'
}

/** Represents an update to a `Artifact`. Fields that are set will be updated. */
export type ArtifactPatch = {
  content?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  digest?: InputMaybe<Scalars['String']['input']>;
  mediaType?: InputMaybe<Scalars['String']['input']>;
  repositoryId?: InputMaybe<Scalars['UUID']['input']>;
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  size?: InputMaybe<Scalars['BigInt']['input']>;
  storagePath?: InputMaybe<Scalars['String']['input']>;
  subject?: InputMaybe<Scalars['String']['input']>;
};

/** A filter to be used against many `CargoMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type ArtifactToManyCargoMetadatumFilter = {
  /** Every related `CargoMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<CargoMetadatumFilter>;
  /** No related `CargoMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<CargoMetadatumFilter>;
  /** Some related `CargoMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<CargoMetadatumFilter>;
};

/** A filter to be used against many `NpmMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type ArtifactToManyNpmMetadatumFilter = {
  /** Every related `NpmMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<NpmMetadatumFilter>;
  /** No related `NpmMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<NpmMetadatumFilter>;
  /** Some related `NpmMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<NpmMetadatumFilter>;
};

/** A filter to be used against many `PypiMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type ArtifactToManyPypiMetadatumFilter = {
  /** Every related `PypiMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<PypiMetadatumFilter>;
  /** No related `PypiMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<PypiMetadatumFilter>;
  /** Some related `PypiMetadatum` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<PypiMetadatumFilter>;
};

/** A filter to be used against many `ScanResult` object types. All fields are combined with a logical ‘and.’ */
export type ArtifactToManyScanResultFilter = {
  /** Every related `ScanResult` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<ScanResultFilter>;
  /** No related `ScanResult` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<ScanResultFilter>;
  /** Some related `ScanResult` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<ScanResultFilter>;
};

/** A filter to be used against many `Tag` object types. All fields are combined with a logical ‘and.’ */
export type ArtifactToManyTagFilter = {
  /** Every related `Tag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<TagFilter>;
  /** No related `Tag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<TagFilter>;
  /** Some related `Tag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<TagFilter>;
};

export type AuditLog = Node & {
  __typename?: 'AuditLog';
  action: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  details?: Maybe<Scalars['JSON']['output']>;
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  organizationId?: Maybe<Scalars['String']['output']>;
  requestId?: Maybe<Scalars['String']['output']>;
  resource: Scalars['String']['output'];
  resourceId?: Maybe<Scalars['String']['output']>;
  rowId: Scalars['UUID']['output'];
  userId?: Maybe<Scalars['String']['output']>;
};

/** A filter to be used against Boolean fields. All fields are combined with a logical ‘and.’ */
export type BooleanFilter = {
  /** Not equal to the specified value, treating null like an ordinary value. */
  distinctFrom?: InputMaybe<Scalars['Boolean']['input']>;
  /** Equal to the specified value. */
  equalTo?: InputMaybe<Scalars['Boolean']['input']>;
  /** Greater than the specified value. */
  greaterThan?: InputMaybe<Scalars['Boolean']['input']>;
  /** Greater than or equal to the specified value. */
  greaterThanOrEqualTo?: InputMaybe<Scalars['Boolean']['input']>;
  /** Included in the specified list. */
  in?: InputMaybe<Array<Scalars['Boolean']['input']>>;
  /** Is null (if `true` is specified) or is not null (if `false` is specified). */
  isNull?: InputMaybe<Scalars['Boolean']['input']>;
  /** Less than the specified value. */
  lessThan?: InputMaybe<Scalars['Boolean']['input']>;
  /** Less than or equal to the specified value. */
  lessThanOrEqualTo?: InputMaybe<Scalars['Boolean']['input']>;
  /** Equal to the specified value, treating null like an ordinary value. */
  notDistinctFrom?: InputMaybe<Scalars['Boolean']['input']>;
  /** Not equal to the specified value. */
  notEqualTo?: InputMaybe<Scalars['Boolean']['input']>;
  /** Not included in the specified list. */
  notIn?: InputMaybe<Array<Scalars['Boolean']['input']>>;
};

export type CargoMetadatum = Node & {
  __typename?: 'CargoMetadatum';
  /** Reads a single `Artifact` that is related to this `CargoMetadatum`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  cksum: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  deps: Scalars['JSON']['output'];
  features: Scalars['JSON']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  links?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  rowId: Scalars['UUID']['output'];
  rustVersion?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
  v: Scalars['Int']['output'];
  vers: Scalars['String']['output'];
  yanked: Scalars['Boolean']['output'];
};

/**
 * A condition to be used against `CargoMetadatum` object types. All fields are
 * tested for equality and combined with a logical ‘and.’
 */
export type CargoMetadatumCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `vers` field. */
  vers?: InputMaybe<Scalars['String']['input']>;
};

/** A connection to a list of `CargoMetadatum` values. */
export type CargoMetadatumConnection = {
  __typename?: 'CargoMetadatumConnection';
  /** A list of edges which contains the `CargoMetadatum` and cursor to aid in pagination. */
  edges: Array<Maybe<CargoMetadatumEdge>>;
  /** A list of `CargoMetadatum` objects. */
  nodes: Array<Maybe<CargoMetadatum>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `CargoMetadatum` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `CargoMetadatum` edge in the connection. */
export type CargoMetadatumEdge = {
  __typename?: 'CargoMetadatumEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `CargoMetadatum` at the end of the edge. */
  node?: Maybe<CargoMetadatum>;
};

/** A filter to be used against `CargoMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type CargoMetadatumFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<CargoMetadatumFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `name` field. */
  name?: InputMaybe<StringFilter>;
  /** Negates the expression. */
  not?: InputMaybe<CargoMetadatumFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<CargoMetadatumFilter>>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `vers` field. */
  vers?: InputMaybe<StringFilter>;
};

/** Methods to use when ordering `CargoMetadatum`. */
export enum CargoMetadatumOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  VersAsc = 'VERS_ASC',
  VersDesc = 'VERS_DESC'
}

export type ContainerMetadatum = Node & {
  __typename?: 'ContainerMetadatum';
  architecture?: Maybe<Scalars['String']['output']>;
  /** Reads a single `Artifact` that is related to this `ContainerMetadatum`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  configDigest?: Maybe<Scalars['String']['output']>;
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  layerDigests: Scalars['JSON']['output'];
  os?: Maybe<Scalars['String']['output']>;
  schemaVersion: Scalars['Int']['output'];
};

/**
 * A condition to be used against `ContainerMetadatum` object types. All fields are
 * tested for equality and combined with a logical ‘and.’
 */
export type ContainerMetadatumCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A connection to a list of `ContainerMetadatum` values. */
export type ContainerMetadatumConnection = {
  __typename?: 'ContainerMetadatumConnection';
  /** A list of edges which contains the `ContainerMetadatum` and cursor to aid in pagination. */
  edges: Array<Maybe<ContainerMetadatumEdge>>;
  /** A list of `ContainerMetadatum` objects. */
  nodes: Array<Maybe<ContainerMetadatum>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `ContainerMetadatum` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `ContainerMetadatum` edge in the connection. */
export type ContainerMetadatumEdge = {
  __typename?: 'ContainerMetadatumEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `ContainerMetadatum` at the end of the edge. */
  node?: Maybe<ContainerMetadatum>;
};

/** A filter to be used against `ContainerMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type ContainerMetadatumFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<ContainerMetadatumFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Negates the expression. */
  not?: InputMaybe<ContainerMetadatumFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<ContainerMetadatumFilter>>;
};

/** Methods to use when ordering `ContainerMetadatum`. */
export enum ContainerMetadatumOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC'
}

/** All input for the create `Artifact` mutation. */
export type CreateArtifactInput = {
  /** The `Artifact` to be created by this mutation. */
  artifact: ArtifactInput;
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
};

/** The output of our create `Artifact` mutation. */
export type CreateArtifactPayload = {
  __typename?: 'CreateArtifactPayload';
  /** The `Artifact` that was created by this mutation. */
  artifact?: Maybe<Artifact>;
  /** An edge for our `Artifact`. May be used by Relay 1. */
  artifactEdge?: Maybe<ArtifactEdge>;
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
};


/** The output of our create `Artifact` mutation. */
export type CreateArtifactPayloadArtifactEdgeArgs = {
  orderBy?: Array<ArtifactOrderBy>;
};

/** All input for the create `Namespace` mutation. */
export type CreateNamespaceInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The `Namespace` to be created by this mutation. */
  namespace: NamespaceInput;
};

/** The output of our create `Namespace` mutation. */
export type CreateNamespacePayload = {
  __typename?: 'CreateNamespacePayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** The `Namespace` that was created by this mutation. */
  namespace?: Maybe<Namespace>;
  /** An edge for our `Namespace`. May be used by Relay 1. */
  namespaceEdge?: Maybe<NamespaceEdge>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
};


/** The output of our create `Namespace` mutation. */
export type CreateNamespacePayloadNamespaceEdgeArgs = {
  orderBy?: Array<NamespaceOrderBy>;
};

/** All input for the create `Repository` mutation. */
export type CreateRepositoryInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The `Repository` to be created by this mutation. */
  repository: RepositoryInput;
};

/** The output of our create `Repository` mutation. */
export type CreateRepositoryPayload = {
  __typename?: 'CreateRepositoryPayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
  /** The `Repository` that was created by this mutation. */
  repository?: Maybe<Repository>;
  /** An edge for our `Repository`. May be used by Relay 1. */
  repositoryEdge?: Maybe<RepositoryEdge>;
};


/** The output of our create `Repository` mutation. */
export type CreateRepositoryPayloadRepositoryEdgeArgs = {
  orderBy?: Array<RepositoryOrderBy>;
};

/** All input for the create `Tag` mutation. */
export type CreateTagInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The `Tag` to be created by this mutation. */
  tag: TagInput;
};

/** The output of our create `Tag` mutation. */
export type CreateTagPayload = {
  __typename?: 'CreateTagPayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
  /** The `Tag` that was created by this mutation. */
  tag?: Maybe<Tag>;
  /** An edge for our `Tag`. May be used by Relay 1. */
  tagEdge?: Maybe<TagEdge>;
};


/** The output of our create `Tag` mutation. */
export type CreateTagPayloadTagEdgeArgs = {
  orderBy?: Array<TagOrderBy>;
};

/** All input for the `deleteArtifactById` mutation. */
export type DeleteArtifactByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Artifact` to be deleted. */
  id: Scalars['ID']['input'];
};

/** All input for the `deleteArtifact` mutation. */
export type DeleteArtifactInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  rowId: Scalars['UUID']['input'];
};

/** The output of our delete `Artifact` mutation. */
export type DeleteArtifactPayload = {
  __typename?: 'DeleteArtifactPayload';
  /** The `Artifact` that was deleted by this mutation. */
  artifact?: Maybe<Artifact>;
  /** An edge for our `Artifact`. May be used by Relay 1. */
  artifactEdge?: Maybe<ArtifactEdge>;
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  deletedArtifactId?: Maybe<Scalars['ID']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
};


/** The output of our delete `Artifact` mutation. */
export type DeleteArtifactPayloadArtifactEdgeArgs = {
  orderBy?: Array<ArtifactOrderBy>;
};

/** All input for the `deleteNamespaceById` mutation. */
export type DeleteNamespaceByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Namespace` to be deleted. */
  id: Scalars['ID']['input'];
};

/** All input for the `deleteNamespaceByName` mutation. */
export type DeleteNamespaceByNameInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
};

/** All input for the `deleteNamespace` mutation. */
export type DeleteNamespaceInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  rowId: Scalars['UUID']['input'];
};

/** The output of our delete `Namespace` mutation. */
export type DeleteNamespacePayload = {
  __typename?: 'DeleteNamespacePayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  deletedNamespaceId?: Maybe<Scalars['ID']['output']>;
  /** The `Namespace` that was deleted by this mutation. */
  namespace?: Maybe<Namespace>;
  /** An edge for our `Namespace`. May be used by Relay 1. */
  namespaceEdge?: Maybe<NamespaceEdge>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
};


/** The output of our delete `Namespace` mutation. */
export type DeleteNamespacePayloadNamespaceEdgeArgs = {
  orderBy?: Array<NamespaceOrderBy>;
};

/** All input for the `deleteRepositoryById` mutation. */
export type DeleteRepositoryByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Repository` to be deleted. */
  id: Scalars['ID']['input'];
};

/** All input for the `deleteRepository` mutation. */
export type DeleteRepositoryInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  rowId: Scalars['UUID']['input'];
};

/** The output of our delete `Repository` mutation. */
export type DeleteRepositoryPayload = {
  __typename?: 'DeleteRepositoryPayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  deletedRepositoryId?: Maybe<Scalars['ID']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
  /** The `Repository` that was deleted by this mutation. */
  repository?: Maybe<Repository>;
  /** An edge for our `Repository`. May be used by Relay 1. */
  repositoryEdge?: Maybe<RepositoryEdge>;
};


/** The output of our delete `Repository` mutation. */
export type DeleteRepositoryPayloadRepositoryEdgeArgs = {
  orderBy?: Array<RepositoryOrderBy>;
};

/** All input for the `deleteTagById` mutation. */
export type DeleteTagByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Tag` to be deleted. */
  id: Scalars['ID']['input'];
};

/** All input for the `deleteTag` mutation. */
export type DeleteTagInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  rowId: Scalars['UUID']['input'];
};

/** The output of our delete `Tag` mutation. */
export type DeleteTagPayload = {
  __typename?: 'DeleteTagPayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  deletedTagId?: Maybe<Scalars['ID']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
  /** The `Tag` that was deleted by this mutation. */
  tag?: Maybe<Tag>;
  /** An edge for our `Tag`. May be used by Relay 1. */
  tagEdge?: Maybe<TagEdge>;
};


/** The output of our delete `Tag` mutation. */
export type DeleteTagPayloadTagEdgeArgs = {
  orderBy?: Array<TagOrderBy>;
};

/** The root mutation type which contains root level fields which mutate data. */
export type Mutation = {
  __typename?: 'Mutation';
  /** Creates a single `Artifact`. */
  createArtifact?: Maybe<CreateArtifactPayload>;
  /** Creates a single `Namespace`. */
  createNamespace?: Maybe<CreateNamespacePayload>;
  /** Creates a single `Repository`. */
  createRepository?: Maybe<CreateRepositoryPayload>;
  /** Creates a single `Tag`. */
  createTag?: Maybe<CreateTagPayload>;
  /** Deletes a single `Artifact` using a unique key. */
  deleteArtifact?: Maybe<DeleteArtifactPayload>;
  /** Deletes a single `Artifact` using its globally unique id. */
  deleteArtifactById?: Maybe<DeleteArtifactPayload>;
  /** Deletes a single `Namespace` using a unique key. */
  deleteNamespace?: Maybe<DeleteNamespacePayload>;
  /** Deletes a single `Namespace` using its globally unique id. */
  deleteNamespaceById?: Maybe<DeleteNamespacePayload>;
  /** Deletes a single `Namespace` using a unique key. */
  deleteNamespaceByName?: Maybe<DeleteNamespacePayload>;
  /** Deletes a single `Repository` using a unique key. */
  deleteRepository?: Maybe<DeleteRepositoryPayload>;
  /** Deletes a single `Repository` using its globally unique id. */
  deleteRepositoryById?: Maybe<DeleteRepositoryPayload>;
  /** Deletes a single `Tag` using a unique key. */
  deleteTag?: Maybe<DeleteTagPayload>;
  /** Deletes a single `Tag` using its globally unique id. */
  deleteTagById?: Maybe<DeleteTagPayload>;
  /** Updates a single `Artifact` using a unique key and a patch. */
  updateArtifact?: Maybe<UpdateArtifactPayload>;
  /** Updates a single `Artifact` using its globally unique id and a patch. */
  updateArtifactById?: Maybe<UpdateArtifactPayload>;
  /** Updates a single `Namespace` using a unique key and a patch. */
  updateNamespace?: Maybe<UpdateNamespacePayload>;
  /** Updates a single `Namespace` using its globally unique id and a patch. */
  updateNamespaceById?: Maybe<UpdateNamespacePayload>;
  /** Updates a single `Namespace` using a unique key and a patch. */
  updateNamespaceByName?: Maybe<UpdateNamespacePayload>;
  /** Updates a single `Repository` using a unique key and a patch. */
  updateRepository?: Maybe<UpdateRepositoryPayload>;
  /** Updates a single `Repository` using its globally unique id and a patch. */
  updateRepositoryById?: Maybe<UpdateRepositoryPayload>;
  /** Updates a single `Tag` using a unique key and a patch. */
  updateTag?: Maybe<UpdateTagPayload>;
  /** Updates a single `Tag` using its globally unique id and a patch. */
  updateTagById?: Maybe<UpdateTagPayload>;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationCreateArtifactArgs = {
  input: CreateArtifactInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationCreateNamespaceArgs = {
  input: CreateNamespaceInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationCreateRepositoryArgs = {
  input: CreateRepositoryInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationCreateTagArgs = {
  input: CreateTagInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteArtifactArgs = {
  input: DeleteArtifactInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteArtifactByIdArgs = {
  input: DeleteArtifactByIdInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteNamespaceArgs = {
  input: DeleteNamespaceInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteNamespaceByIdArgs = {
  input: DeleteNamespaceByIdInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteNamespaceByNameArgs = {
  input: DeleteNamespaceByNameInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteRepositoryArgs = {
  input: DeleteRepositoryInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteRepositoryByIdArgs = {
  input: DeleteRepositoryByIdInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteTagArgs = {
  input: DeleteTagInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationDeleteTagByIdArgs = {
  input: DeleteTagByIdInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateArtifactArgs = {
  input: UpdateArtifactInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateArtifactByIdArgs = {
  input: UpdateArtifactByIdInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateNamespaceArgs = {
  input: UpdateNamespaceInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateNamespaceByIdArgs = {
  input: UpdateNamespaceByIdInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateNamespaceByNameArgs = {
  input: UpdateNamespaceByNameInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateRepositoryArgs = {
  input: UpdateRepositoryInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateRepositoryByIdArgs = {
  input: UpdateRepositoryByIdInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateTagArgs = {
  input: UpdateTagInput;
};


/** The root mutation type which contains root level fields which mutate data. */
export type MutationUpdateTagByIdArgs = {
  input: UpdateTagByIdInput;
};

export type Namespace = Node & {
  __typename?: 'Namespace';
  /** Reads and enables pagination through a set of `ApiToken`. */
  apiTokens: ApiTokenConnection;
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  organizationId?: Maybe<Scalars['UUID']['output']>;
  /** Reads and enables pagination through a set of `Repository`. */
  repositories: RepositoryConnection;
  rowId: Scalars['UUID']['output'];
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
};


export type NamespaceApiTokensArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ApiTokenCondition>;
  filter?: InputMaybe<ApiTokenFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ApiTokenOrderBy>>;
};


export type NamespaceRepositoriesArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<RepositoryCondition>;
  filter?: InputMaybe<RepositoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<RepositoryOrderBy>>;
};

/**
 * A condition to be used against `Namespace` object types. All fields are tested
 * for equality and combined with a logical ‘and.’
 */
export type NamespaceCondition = {
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `organizationId` field. */
  organizationId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A connection to a list of `Namespace` values. */
export type NamespaceConnection = {
  __typename?: 'NamespaceConnection';
  /** A list of edges which contains the `Namespace` and cursor to aid in pagination. */
  edges: Array<Maybe<NamespaceEdge>>;
  /** A list of `Namespace` objects. */
  nodes: Array<Maybe<Namespace>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `Namespace` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `Namespace` edge in the connection. */
export type NamespaceEdge = {
  __typename?: 'NamespaceEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `Namespace` at the end of the edge. */
  node?: Maybe<Namespace>;
};

/** A filter to be used against `Namespace` object types. All fields are combined with a logical ‘and.’ */
export type NamespaceFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<NamespaceFilter>>;
  /** Filter by the object’s `apiTokens` relation. */
  apiTokens?: InputMaybe<NamespaceToManyApiTokenFilter>;
  /** Some related `apiTokens` exist. */
  apiTokensExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `name` field. */
  name?: InputMaybe<StringFilter>;
  /** Negates the expression. */
  not?: InputMaybe<NamespaceFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<NamespaceFilter>>;
  /** Filter by the object’s `organizationId` field. */
  organizationId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `repositories` relation. */
  repositories?: InputMaybe<NamespaceToManyRepositoryFilter>;
  /** Some related `repositories` exist. */
  repositoriesExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
};

/** An input for mutations affecting `Namespace` */
export type NamespaceInput = {
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  organizationId?: InputMaybe<Scalars['UUID']['input']>;
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  updatedAt?: InputMaybe<Scalars['Datetime']['input']>;
};

/** Methods to use when ordering `Namespace`. */
export enum NamespaceOrderBy {
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  OrganizationIdAsc = 'ORGANIZATION_ID_ASC',
  OrganizationIdDesc = 'ORGANIZATION_ID_DESC',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC'
}

/** Represents an update to a `Namespace`. Fields that are set will be updated. */
export type NamespacePatch = {
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  organizationId?: InputMaybe<Scalars['UUID']['input']>;
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  updatedAt?: InputMaybe<Scalars['Datetime']['input']>;
};

/** A filter to be used against many `ApiToken` object types. All fields are combined with a logical ‘and.’ */
export type NamespaceToManyApiTokenFilter = {
  /** Every related `ApiToken` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<ApiTokenFilter>;
  /** No related `ApiToken` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<ApiTokenFilter>;
  /** Some related `ApiToken` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<ApiTokenFilter>;
};

/** A filter to be used against many `Repository` object types. All fields are combined with a logical ‘and.’ */
export type NamespaceToManyRepositoryFilter = {
  /** Every related `Repository` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<RepositoryFilter>;
  /** No related `Repository` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<RepositoryFilter>;
  /** Some related `Repository` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<RepositoryFilter>;
};

/** An object with a globally unique `ID`. */
export type Node = {
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
};

export type NpmDistTag = Node & {
  __typename?: 'NpmDistTag';
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  /** Reads a single `Repository` that is related to this `NpmDistTag`. */
  repository?: Maybe<Repository>;
  repositoryId: Scalars['UUID']['output'];
  rowId: Scalars['UUID']['output'];
  tag: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
  version: Scalars['String']['output'];
};

/**
 * A condition to be used against `NpmDistTag` object types. All fields are tested
 * for equality and combined with a logical ‘and.’
 */
export type NpmDistTagCondition = {
  /** Checks for equality with the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `tag` field. */
  tag?: InputMaybe<Scalars['String']['input']>;
};

/** A connection to a list of `NpmDistTag` values. */
export type NpmDistTagConnection = {
  __typename?: 'NpmDistTagConnection';
  /** A list of edges which contains the `NpmDistTag` and cursor to aid in pagination. */
  edges: Array<Maybe<NpmDistTagEdge>>;
  /** A list of `NpmDistTag` objects. */
  nodes: Array<Maybe<NpmDistTag>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `NpmDistTag` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `NpmDistTag` edge in the connection. */
export type NpmDistTagEdge = {
  __typename?: 'NpmDistTagEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `NpmDistTag` at the end of the edge. */
  node?: Maybe<NpmDistTag>;
};

/** A filter to be used against `NpmDistTag` object types. All fields are combined with a logical ‘and.’ */
export type NpmDistTagFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<NpmDistTagFilter>>;
  /** Negates the expression. */
  not?: InputMaybe<NpmDistTagFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<NpmDistTagFilter>>;
  /** Filter by the object’s `repository` relation. */
  repository?: InputMaybe<RepositoryFilter>;
  /** Filter by the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `tag` field. */
  tag?: InputMaybe<StringFilter>;
};

/** Methods to use when ordering `NpmDistTag`. */
export enum NpmDistTagOrderBy {
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RepositoryIdAsc = 'REPOSITORY_ID_ASC',
  RepositoryIdDesc = 'REPOSITORY_ID_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  TagAsc = 'TAG_ASC',
  TagDesc = 'TAG_DESC'
}

export type NpmMetadatum = Node & {
  __typename?: 'NpmMetadatum';
  /** Reads a single `Artifact` that is related to this `NpmMetadatum`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  integrity: Scalars['String']['output'];
  manifest: Scalars['JSON']['output'];
  name: Scalars['String']['output'];
  rowId: Scalars['UUID']['output'];
  shasum: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
  version: Scalars['String']['output'];
};

/**
 * A condition to be used against `NpmMetadatum` object types. All fields are
 * tested for equality and combined with a logical ‘and.’
 */
export type NpmMetadatumCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `version` field. */
  version?: InputMaybe<Scalars['String']['input']>;
};

/** A connection to a list of `NpmMetadatum` values. */
export type NpmMetadatumConnection = {
  __typename?: 'NpmMetadatumConnection';
  /** A list of edges which contains the `NpmMetadatum` and cursor to aid in pagination. */
  edges: Array<Maybe<NpmMetadatumEdge>>;
  /** A list of `NpmMetadatum` objects. */
  nodes: Array<Maybe<NpmMetadatum>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `NpmMetadatum` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `NpmMetadatum` edge in the connection. */
export type NpmMetadatumEdge = {
  __typename?: 'NpmMetadatumEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `NpmMetadatum` at the end of the edge. */
  node?: Maybe<NpmMetadatum>;
};

/** A filter to be used against `NpmMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type NpmMetadatumFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<NpmMetadatumFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `name` field. */
  name?: InputMaybe<StringFilter>;
  /** Negates the expression. */
  not?: InputMaybe<NpmMetadatumFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<NpmMetadatumFilter>>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `version` field. */
  version?: InputMaybe<StringFilter>;
};

/** Methods to use when ordering `NpmMetadatum`. */
export enum NpmMetadatumOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  VersionAsc = 'VERSION_ASC',
  VersionDesc = 'VERSION_DESC'
}

/** Information about pagination in a connection. */
export type PageInfo = {
  __typename?: 'PageInfo';
  /** When paginating forwards, the cursor to continue. */
  endCursor?: Maybe<Scalars['Cursor']['output']>;
  /** When paginating forwards, are there more items? */
  hasNextPage: Scalars['Boolean']['output'];
  /** When paginating backwards, are there more items? */
  hasPreviousPage: Scalars['Boolean']['output'];
  /** When paginating backwards, the cursor to continue. */
  startCursor?: Maybe<Scalars['Cursor']['output']>;
};

export type PypiMetadatum = Node & {
  __typename?: 'PypiMetadatum';
  /** Reads a single `Artifact` that is related to this `PypiMetadatum`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  blake2256?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  filename: Scalars['String']['output'];
  filetype: Scalars['String']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  metadataVersion?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  pythonVersion?: Maybe<Scalars['String']['output']>;
  requiresDist: Scalars['JSON']['output'];
  requiresPython?: Maybe<Scalars['String']['output']>;
  rowId: Scalars['UUID']['output'];
  sha256: Scalars['String']['output'];
  summary?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
  version: Scalars['String']['output'];
  yanked: Scalars['Boolean']['output'];
};

/**
 * A condition to be used against `PypiMetadatum` object types. All fields are
 * tested for equality and combined with a logical ‘and.’
 */
export type PypiMetadatumCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `filename` field. */
  filename?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A connection to a list of `PypiMetadatum` values. */
export type PypiMetadatumConnection = {
  __typename?: 'PypiMetadatumConnection';
  /** A list of edges which contains the `PypiMetadatum` and cursor to aid in pagination. */
  edges: Array<Maybe<PypiMetadatumEdge>>;
  /** A list of `PypiMetadatum` objects. */
  nodes: Array<Maybe<PypiMetadatum>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `PypiMetadatum` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `PypiMetadatum` edge in the connection. */
export type PypiMetadatumEdge = {
  __typename?: 'PypiMetadatumEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `PypiMetadatum` at the end of the edge. */
  node?: Maybe<PypiMetadatum>;
};

/** A filter to be used against `PypiMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type PypiMetadatumFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<PypiMetadatumFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `filename` field. */
  filename?: InputMaybe<StringFilter>;
  /** Filter by the object’s `name` field. */
  name?: InputMaybe<StringFilter>;
  /** Negates the expression. */
  not?: InputMaybe<PypiMetadatumFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<PypiMetadatumFilter>>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
};

/** Methods to use when ordering `PypiMetadatum`. */
export enum PypiMetadatumOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  FilenameAsc = 'FILENAME_ASC',
  FilenameDesc = 'FILENAME_DESC',
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC'
}

/** The root query type which gives access points into the data universe. */
export type Query = Node & {
  __typename?: 'Query';
  /** Get a single `ApiToken`. */
  apiToken?: Maybe<ApiToken>;
  /** Reads and enables pagination through a set of `ApiToken`. */
  apiTokens?: Maybe<ApiTokenConnection>;
  /** Get a single `Artifact`. */
  artifact?: Maybe<Artifact>;
  /** Reads and enables pagination through a set of `Artifact`. */
  artifacts?: Maybe<ArtifactConnection>;
  /** Reads and enables pagination through a set of `CargoMetadatum`. */
  cargoMetadata?: Maybe<CargoMetadatumConnection>;
  /** Get a single `CargoMetadatum`. */
  cargoMetadatum?: Maybe<CargoMetadatum>;
  /** Reads and enables pagination through a set of `ContainerMetadatum`. */
  containerMetadata?: Maybe<ContainerMetadatumConnection>;
  /** Get a single `ContainerMetadatum`. */
  containerMetadatum?: Maybe<ContainerMetadatum>;
  /** The root query type must be a `Node` to work well with Relay 1 mutations. This just resolves to `query`. */
  id: Scalars['ID']['output'];
  /** Get a single `Namespace`. */
  namespace?: Maybe<Namespace>;
  /** Get a single `Namespace`. */
  namespaceByName?: Maybe<Namespace>;
  /** Reads and enables pagination through a set of `Namespace`. */
  namespaces?: Maybe<NamespaceConnection>;
  /** Get a single `NpmDistTag`. */
  npmDistTag?: Maybe<NpmDistTag>;
  /** Reads and enables pagination through a set of `NpmDistTag`. */
  npmDistTags?: Maybe<NpmDistTagConnection>;
  /** Reads and enables pagination through a set of `NpmMetadatum`. */
  npmMetadata?: Maybe<NpmMetadatumConnection>;
  /** Get a single `NpmMetadatum`. */
  npmMetadatum?: Maybe<NpmMetadatum>;
  /** Reads and enables pagination through a set of `PypiMetadatum`. */
  pypiMetadata?: Maybe<PypiMetadatumConnection>;
  /** Get a single `PypiMetadatum`. */
  pypiMetadatum?: Maybe<PypiMetadatum>;
  /**
   * Exposes the root query type nested one level down. This is helpful for Relay 1
   * which can only query top level fields if they are in a particular form.
   */
  query: Query;
  /** Reads and enables pagination through a set of `Repository`. */
  repositories?: Maybe<RepositoryConnection>;
  /** Get a single `Repository`. */
  repository?: Maybe<Repository>;
  /** Get a single `ScanResult`. */
  scanResult?: Maybe<ScanResult>;
  /** Reads and enables pagination through a set of `ScanResult`. */
  scanResults?: Maybe<ScanResultConnection>;
  /** Reads and enables pagination through a set of `SchemaMetadatum`. */
  schemaMetadata?: Maybe<SchemaMetadatumConnection>;
  /** Get a single `SchemaMetadatum`. */
  schemaMetadatum?: Maybe<SchemaMetadatum>;
  /** Get a single `Tag`. */
  tag?: Maybe<Tag>;
  /** Reads and enables pagination through a set of `Tag`. */
  tags?: Maybe<TagConnection>;
  /** Reads and enables pagination through a set of `WasmMetadatum`. */
  wasmMetadata?: Maybe<WasmMetadatumConnection>;
  /** Get a single `WasmMetadatum`. */
  wasmMetadatum?: Maybe<WasmMetadatum>;
};


/** The root query type which gives access points into the data universe. */
export type QueryApiTokenArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryApiTokensArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ApiTokenCondition>;
  filter?: InputMaybe<ApiTokenFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ApiTokenOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryArtifactArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryArtifactsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ArtifactCondition>;
  filter?: InputMaybe<ArtifactFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ArtifactOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryCargoMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<CargoMetadatumCondition>;
  filter?: InputMaybe<CargoMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<CargoMetadatumOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryCargoMetadatumArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryContainerMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ContainerMetadatumCondition>;
  filter?: InputMaybe<ContainerMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ContainerMetadatumOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryContainerMetadatumArgs = {
  artifactId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryNamespaceArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryNamespaceByNameArgs = {
  name: Scalars['String']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryNamespacesArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<NamespaceCondition>;
  filter?: InputMaybe<NamespaceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<NamespaceOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryNpmDistTagArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryNpmDistTagsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<NpmDistTagCondition>;
  filter?: InputMaybe<NpmDistTagFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<NpmDistTagOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryNpmMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<NpmMetadatumCondition>;
  filter?: InputMaybe<NpmMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<NpmMetadatumOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryNpmMetadatumArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryPypiMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<PypiMetadatumCondition>;
  filter?: InputMaybe<PypiMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<PypiMetadatumOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryPypiMetadatumArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryRepositoriesArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<RepositoryCondition>;
  filter?: InputMaybe<RepositoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<RepositoryOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryRepositoryArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryScanResultArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryScanResultsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ScanResultCondition>;
  filter?: InputMaybe<ScanResultFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ScanResultOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QuerySchemaMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<SchemaMetadatumCondition>;
  filter?: InputMaybe<SchemaMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<SchemaMetadatumOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QuerySchemaMetadatumArgs = {
  artifactId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryTagArgs = {
  rowId: Scalars['UUID']['input'];
};


/** The root query type which gives access points into the data universe. */
export type QueryTagsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<TagCondition>;
  filter?: InputMaybe<TagFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<TagOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryWasmMetadataArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<WasmMetadatumCondition>;
  filter?: InputMaybe<WasmMetadatumFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<WasmMetadatumOrderBy>>;
};


/** The root query type which gives access points into the data universe. */
export type QueryWasmMetadatumArgs = {
  artifactId: Scalars['UUID']['input'];
};

export type Repository = Node & {
  __typename?: 'Repository';
  /** Reads and enables pagination through a set of `ApiToken`. */
  apiTokens: ApiTokenConnection;
  artifactType: Scalars['String']['output'];
  /** Reads and enables pagination through a set of `Artifact`. */
  artifacts: ArtifactConnection;
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  downloadCount: Scalars['BigInt']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  isPublic: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  /** Reads a single `Namespace` that is related to this `Repository`. */
  namespace?: Maybe<Namespace>;
  namespaceId: Scalars['UUID']['output'];
  /** Reads and enables pagination through a set of `NpmDistTag`. */
  npmDistTags: NpmDistTagConnection;
  rowId: Scalars['UUID']['output'];
  /** Reads and enables pagination through a set of `Tag`. */
  tags: TagConnection;
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
};


export type RepositoryApiTokensArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ApiTokenCondition>;
  filter?: InputMaybe<ApiTokenFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ApiTokenOrderBy>>;
};


export type RepositoryArtifactsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<ArtifactCondition>;
  filter?: InputMaybe<ArtifactFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<ArtifactOrderBy>>;
};


export type RepositoryNpmDistTagsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<NpmDistTagCondition>;
  filter?: InputMaybe<NpmDistTagFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<NpmDistTagOrderBy>>;
};


export type RepositoryTagsArgs = {
  after?: InputMaybe<Scalars['Cursor']['input']>;
  before?: InputMaybe<Scalars['Cursor']['input']>;
  condition?: InputMaybe<TagCondition>;
  filter?: InputMaybe<TagFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<Array<TagOrderBy>>;
};

/**
 * A condition to be used against `Repository` object types. All fields are tested
 * for equality and combined with a logical ‘and.’
 */
export type RepositoryCondition = {
  /** Checks for equality with the object’s `artifactType` field. */
  artifactType?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `namespaceId` field. */
  namespaceId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A connection to a list of `Repository` values. */
export type RepositoryConnection = {
  __typename?: 'RepositoryConnection';
  /** A list of edges which contains the `Repository` and cursor to aid in pagination. */
  edges: Array<Maybe<RepositoryEdge>>;
  /** A list of `Repository` objects. */
  nodes: Array<Maybe<Repository>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `Repository` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `Repository` edge in the connection. */
export type RepositoryEdge = {
  __typename?: 'RepositoryEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `Repository` at the end of the edge. */
  node?: Maybe<Repository>;
};

/** A filter to be used against `Repository` object types. All fields are combined with a logical ‘and.’ */
export type RepositoryFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<RepositoryFilter>>;
  /** Filter by the object’s `apiTokens` relation. */
  apiTokens?: InputMaybe<RepositoryToManyApiTokenFilter>;
  /** Some related `apiTokens` exist. */
  apiTokensExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `artifactType` field. */
  artifactType?: InputMaybe<StringFilter>;
  /** Filter by the object’s `artifacts` relation. */
  artifacts?: InputMaybe<RepositoryToManyArtifactFilter>;
  /** Some related `artifacts` exist. */
  artifactsExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filter by the object’s `name` field. */
  name?: InputMaybe<StringFilter>;
  /** Filter by the object’s `namespace` relation. */
  namespace?: InputMaybe<NamespaceFilter>;
  /** Filter by the object’s `namespaceId` field. */
  namespaceId?: InputMaybe<UuidFilter>;
  /** Negates the expression. */
  not?: InputMaybe<RepositoryFilter>;
  /** Filter by the object’s `npmDistTags` relation. */
  npmDistTags?: InputMaybe<RepositoryToManyNpmDistTagFilter>;
  /** Some related `npmDistTags` exist. */
  npmDistTagsExist?: InputMaybe<Scalars['Boolean']['input']>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<RepositoryFilter>>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `tags` relation. */
  tags?: InputMaybe<RepositoryToManyTagFilter>;
  /** Some related `tags` exist. */
  tagsExist?: InputMaybe<Scalars['Boolean']['input']>;
};

/** An input for mutations affecting `Repository` */
export type RepositoryInput = {
  artifactType: Scalars['String']['input'];
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  downloadCount?: InputMaybe<Scalars['BigInt']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  namespaceId: Scalars['UUID']['input'];
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  updatedAt?: InputMaybe<Scalars['Datetime']['input']>;
};

/** Methods to use when ordering `Repository`. */
export enum RepositoryOrderBy {
  ArtifactTypeAsc = 'ARTIFACT_TYPE_ASC',
  ArtifactTypeDesc = 'ARTIFACT_TYPE_DESC',
  NamespaceIdAsc = 'NAMESPACE_ID_ASC',
  NamespaceIdDesc = 'NAMESPACE_ID_DESC',
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC'
}

/** Represents an update to a `Repository`. Fields that are set will be updated. */
export type RepositoryPatch = {
  artifactType?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  downloadCount?: InputMaybe<Scalars['BigInt']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  namespaceId?: InputMaybe<Scalars['UUID']['input']>;
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  updatedAt?: InputMaybe<Scalars['Datetime']['input']>;
};

/** A filter to be used against many `ApiToken` object types. All fields are combined with a logical ‘and.’ */
export type RepositoryToManyApiTokenFilter = {
  /** Every related `ApiToken` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<ApiTokenFilter>;
  /** No related `ApiToken` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<ApiTokenFilter>;
  /** Some related `ApiToken` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<ApiTokenFilter>;
};

/** A filter to be used against many `Artifact` object types. All fields are combined with a logical ‘and.’ */
export type RepositoryToManyArtifactFilter = {
  /** Every related `Artifact` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<ArtifactFilter>;
  /** No related `Artifact` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<ArtifactFilter>;
  /** Some related `Artifact` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<ArtifactFilter>;
};

/** A filter to be used against many `NpmDistTag` object types. All fields are combined with a logical ‘and.’ */
export type RepositoryToManyNpmDistTagFilter = {
  /** Every related `NpmDistTag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<NpmDistTagFilter>;
  /** No related `NpmDistTag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<NpmDistTagFilter>;
  /** Some related `NpmDistTag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<NpmDistTagFilter>;
};

/** A filter to be used against many `Tag` object types. All fields are combined with a logical ‘and.’ */
export type RepositoryToManyTagFilter = {
  /** Every related `Tag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  every?: InputMaybe<TagFilter>;
  /** No related `Tag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  none?: InputMaybe<TagFilter>;
  /** Some related `Tag` matches the filter criteria. All fields are combined with a logical ‘and.’ */
  some?: InputMaybe<TagFilter>;
};

export type ScanResult = Node & {
  __typename?: 'ScanResult';
  /** Reads a single `Artifact` that is related to this `ScanResult`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  critical: Scalars['Int']['output'];
  error?: Maybe<Scalars['String']['output']>;
  findings?: Maybe<Scalars['JSON']['output']>;
  high: Scalars['Int']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  low: Scalars['Int']['output'];
  medium: Scalars['Int']['output'];
  rowId: Scalars['UUID']['output'];
  scannedAt?: Maybe<Scalars['Datetime']['output']>;
  scanner?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  unknown: Scalars['Int']['output'];
};

/**
 * A condition to be used against `ScanResult` object types. All fields are tested
 * for equality and combined with a logical ‘and.’
 */
export type ScanResultCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `status` field. */
  status?: InputMaybe<Scalars['String']['input']>;
};

/** A connection to a list of `ScanResult` values. */
export type ScanResultConnection = {
  __typename?: 'ScanResultConnection';
  /** A list of edges which contains the `ScanResult` and cursor to aid in pagination. */
  edges: Array<Maybe<ScanResultEdge>>;
  /** A list of `ScanResult` objects. */
  nodes: Array<Maybe<ScanResult>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `ScanResult` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `ScanResult` edge in the connection. */
export type ScanResultEdge = {
  __typename?: 'ScanResultEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `ScanResult` at the end of the edge. */
  node?: Maybe<ScanResult>;
};

/** A filter to be used against `ScanResult` object types. All fields are combined with a logical ‘and.’ */
export type ScanResultFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<ScanResultFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Negates the expression. */
  not?: InputMaybe<ScanResultFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<ScanResultFilter>>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `status` field. */
  status?: InputMaybe<StringFilter>;
};

/** Methods to use when ordering `ScanResult`. */
export enum ScanResultOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC',
  StatusAsc = 'STATUS_ASC',
  StatusDesc = 'STATUS_DESC'
}

export type SchemaMetadatum = Node & {
  __typename?: 'SchemaMetadatum';
  /** Reads a single `Artifact` that is related to this `SchemaMetadatum`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  isValid: Scalars['Boolean']['output'];
  title?: Maybe<Scalars['String']['output']>;
  validationErrors?: Maybe<Scalars['JSON']['output']>;
  version?: Maybe<Scalars['String']['output']>;
};

/**
 * A condition to be used against `SchemaMetadatum` object types. All fields are
 * tested for equality and combined with a logical ‘and.’
 */
export type SchemaMetadatumCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A connection to a list of `SchemaMetadatum` values. */
export type SchemaMetadatumConnection = {
  __typename?: 'SchemaMetadatumConnection';
  /** A list of edges which contains the `SchemaMetadatum` and cursor to aid in pagination. */
  edges: Array<Maybe<SchemaMetadatumEdge>>;
  /** A list of `SchemaMetadatum` objects. */
  nodes: Array<Maybe<SchemaMetadatum>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `SchemaMetadatum` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `SchemaMetadatum` edge in the connection. */
export type SchemaMetadatumEdge = {
  __typename?: 'SchemaMetadatumEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `SchemaMetadatum` at the end of the edge. */
  node?: Maybe<SchemaMetadatum>;
};

/** A filter to be used against `SchemaMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type SchemaMetadatumFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<SchemaMetadatumFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Negates the expression. */
  not?: InputMaybe<SchemaMetadatumFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<SchemaMetadatumFilter>>;
};

/** Methods to use when ordering `SchemaMetadatum`. */
export enum SchemaMetadatumOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC'
}

/** A filter to be used against String fields. All fields are combined with a logical ‘and.’ */
export type StringFilter = {
  /** Not equal to the specified value, treating null like an ordinary value. */
  distinctFrom?: InputMaybe<Scalars['String']['input']>;
  /** Not equal to the specified value, treating null like an ordinary value (case-insensitive). */
  distinctFromInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Ends with the specified string (case-sensitive). */
  endsWith?: InputMaybe<Scalars['String']['input']>;
  /** Ends with the specified string (case-insensitive). */
  endsWithInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Equal to the specified value. */
  equalTo?: InputMaybe<Scalars['String']['input']>;
  /** Equal to the specified value (case-insensitive). */
  equalToInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Greater than the specified value. */
  greaterThan?: InputMaybe<Scalars['String']['input']>;
  /** Greater than the specified value (case-insensitive). */
  greaterThanInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Greater than or equal to the specified value. */
  greaterThanOrEqualTo?: InputMaybe<Scalars['String']['input']>;
  /** Greater than or equal to the specified value (case-insensitive). */
  greaterThanOrEqualToInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Included in the specified list. */
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Included in the specified list (case-insensitive). */
  inInsensitive?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Contains the specified string (case-sensitive). */
  includes?: InputMaybe<Scalars['String']['input']>;
  /** Contains the specified string (case-insensitive). */
  includesInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Is null (if `true` is specified) or is not null (if `false` is specified). */
  isNull?: InputMaybe<Scalars['Boolean']['input']>;
  /** Less than the specified value. */
  lessThan?: InputMaybe<Scalars['String']['input']>;
  /** Less than the specified value (case-insensitive). */
  lessThanInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Less than or equal to the specified value. */
  lessThanOrEqualTo?: InputMaybe<Scalars['String']['input']>;
  /** Less than or equal to the specified value (case-insensitive). */
  lessThanOrEqualToInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Matches the specified pattern (case-sensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters. */
  like?: InputMaybe<Scalars['String']['input']>;
  /** Matches the specified pattern (case-insensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters. */
  likeInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Equal to the specified value, treating null like an ordinary value. */
  notDistinctFrom?: InputMaybe<Scalars['String']['input']>;
  /** Equal to the specified value, treating null like an ordinary value (case-insensitive). */
  notDistinctFromInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Does not end with the specified string (case-sensitive). */
  notEndsWith?: InputMaybe<Scalars['String']['input']>;
  /** Does not end with the specified string (case-insensitive). */
  notEndsWithInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Not equal to the specified value. */
  notEqualTo?: InputMaybe<Scalars['String']['input']>;
  /** Not equal to the specified value (case-insensitive). */
  notEqualToInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Not included in the specified list. */
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Not included in the specified list (case-insensitive). */
  notInInsensitive?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Does not contain the specified string (case-sensitive). */
  notIncludes?: InputMaybe<Scalars['String']['input']>;
  /** Does not contain the specified string (case-insensitive). */
  notIncludesInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Does not match the specified pattern (case-sensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters. */
  notLike?: InputMaybe<Scalars['String']['input']>;
  /** Does not match the specified pattern (case-insensitive). An underscore (_) matches any single character; a percent sign (%) matches any sequence of zero or more characters. */
  notLikeInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Does not start with the specified string (case-sensitive). */
  notStartsWith?: InputMaybe<Scalars['String']['input']>;
  /** Does not start with the specified string (case-insensitive). */
  notStartsWithInsensitive?: InputMaybe<Scalars['String']['input']>;
  /** Starts with the specified string (case-sensitive). */
  startsWith?: InputMaybe<Scalars['String']['input']>;
  /** Starts with the specified string (case-insensitive). */
  startsWithInsensitive?: InputMaybe<Scalars['String']['input']>;
};

export type Tag = Node & {
  __typename?: 'Tag';
  /** Reads a single `Artifact` that is related to this `Tag`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  /** Reads a single `Repository` that is related to this `Tag`. */
  repository?: Maybe<Repository>;
  repositoryId: Scalars['UUID']['output'];
  rowId: Scalars['UUID']['output'];
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
};

/** A condition to be used against `Tag` object types. All fields are tested for equality and combined with a logical ‘and.’ */
export type TagCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `name` field. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Checks for equality with the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<Scalars['UUID']['input']>;
  /** Checks for equality with the object’s `rowId` field. */
  rowId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A connection to a list of `Tag` values. */
export type TagConnection = {
  __typename?: 'TagConnection';
  /** A list of edges which contains the `Tag` and cursor to aid in pagination. */
  edges: Array<Maybe<TagEdge>>;
  /** A list of `Tag` objects. */
  nodes: Array<Maybe<Tag>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `Tag` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `Tag` edge in the connection. */
export type TagEdge = {
  __typename?: 'TagEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `Tag` at the end of the edge. */
  node?: Maybe<Tag>;
};

/** A filter to be used against `Tag` object types. All fields are combined with a logical ‘and.’ */
export type TagFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<TagFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `name` field. */
  name?: InputMaybe<StringFilter>;
  /** Negates the expression. */
  not?: InputMaybe<TagFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<TagFilter>>;
  /** Filter by the object’s `repository` relation. */
  repository?: InputMaybe<RepositoryFilter>;
  /** Filter by the object’s `repositoryId` field. */
  repositoryId?: InputMaybe<UuidFilter>;
  /** Filter by the object’s `rowId` field. */
  rowId?: InputMaybe<UuidFilter>;
};

/** An input for mutations affecting `Tag` */
export type TagInput = {
  artifactId: Scalars['UUID']['input'];
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  name: Scalars['String']['input'];
  repositoryId: Scalars['UUID']['input'];
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  updatedAt?: InputMaybe<Scalars['Datetime']['input']>;
};

/** Methods to use when ordering `Tag`. */
export enum TagOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  NameAsc = 'NAME_ASC',
  NameDesc = 'NAME_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC',
  RepositoryIdAsc = 'REPOSITORY_ID_ASC',
  RepositoryIdDesc = 'REPOSITORY_ID_DESC',
  RowIdAsc = 'ROW_ID_ASC',
  RowIdDesc = 'ROW_ID_DESC'
}

/** Represents an update to a `Tag`. Fields that are set will be updated. */
export type TagPatch = {
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
  createdAt?: InputMaybe<Scalars['Datetime']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  repositoryId?: InputMaybe<Scalars['UUID']['input']>;
  rowId?: InputMaybe<Scalars['UUID']['input']>;
  updatedAt?: InputMaybe<Scalars['Datetime']['input']>;
};

/** A filter to be used against UUID fields. All fields are combined with a logical ‘and.’ */
export type UuidFilter = {
  /** Not equal to the specified value, treating null like an ordinary value. */
  distinctFrom?: InputMaybe<Scalars['UUID']['input']>;
  /** Equal to the specified value. */
  equalTo?: InputMaybe<Scalars['UUID']['input']>;
  /** Greater than the specified value. */
  greaterThan?: InputMaybe<Scalars['UUID']['input']>;
  /** Greater than or equal to the specified value. */
  greaterThanOrEqualTo?: InputMaybe<Scalars['UUID']['input']>;
  /** Included in the specified list. */
  in?: InputMaybe<Array<Scalars['UUID']['input']>>;
  /** Is null (if `true` is specified) or is not null (if `false` is specified). */
  isNull?: InputMaybe<Scalars['Boolean']['input']>;
  /** Less than the specified value. */
  lessThan?: InputMaybe<Scalars['UUID']['input']>;
  /** Less than or equal to the specified value. */
  lessThanOrEqualTo?: InputMaybe<Scalars['UUID']['input']>;
  /** Equal to the specified value, treating null like an ordinary value. */
  notDistinctFrom?: InputMaybe<Scalars['UUID']['input']>;
  /** Not equal to the specified value. */
  notEqualTo?: InputMaybe<Scalars['UUID']['input']>;
  /** Not included in the specified list. */
  notIn?: InputMaybe<Array<Scalars['UUID']['input']>>;
};

/** All input for the `updateArtifactById` mutation. */
export type UpdateArtifactByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Artifact` to be updated. */
  id: Scalars['ID']['input'];
  /** An object where the defined keys will be set on the `Artifact` being updated. */
  patch: ArtifactPatch;
};

/** All input for the `updateArtifact` mutation. */
export type UpdateArtifactInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** An object where the defined keys will be set on the `Artifact` being updated. */
  patch: ArtifactPatch;
  rowId: Scalars['UUID']['input'];
};

/** The output of our update `Artifact` mutation. */
export type UpdateArtifactPayload = {
  __typename?: 'UpdateArtifactPayload';
  /** The `Artifact` that was updated by this mutation. */
  artifact?: Maybe<Artifact>;
  /** An edge for our `Artifact`. May be used by Relay 1. */
  artifactEdge?: Maybe<ArtifactEdge>;
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
};


/** The output of our update `Artifact` mutation. */
export type UpdateArtifactPayloadArtifactEdgeArgs = {
  orderBy?: Array<ArtifactOrderBy>;
};

/** All input for the `updateNamespaceById` mutation. */
export type UpdateNamespaceByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Namespace` to be updated. */
  id: Scalars['ID']['input'];
  /** An object where the defined keys will be set on the `Namespace` being updated. */
  patch: NamespacePatch;
};

/** All input for the `updateNamespaceByName` mutation. */
export type UpdateNamespaceByNameInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  /** An object where the defined keys will be set on the `Namespace` being updated. */
  patch: NamespacePatch;
};

/** All input for the `updateNamespace` mutation. */
export type UpdateNamespaceInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** An object where the defined keys will be set on the `Namespace` being updated. */
  patch: NamespacePatch;
  rowId: Scalars['UUID']['input'];
};

/** The output of our update `Namespace` mutation. */
export type UpdateNamespacePayload = {
  __typename?: 'UpdateNamespacePayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** The `Namespace` that was updated by this mutation. */
  namespace?: Maybe<Namespace>;
  /** An edge for our `Namespace`. May be used by Relay 1. */
  namespaceEdge?: Maybe<NamespaceEdge>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
};


/** The output of our update `Namespace` mutation. */
export type UpdateNamespacePayloadNamespaceEdgeArgs = {
  orderBy?: Array<NamespaceOrderBy>;
};

/** All input for the `updateRepositoryById` mutation. */
export type UpdateRepositoryByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Repository` to be updated. */
  id: Scalars['ID']['input'];
  /** An object where the defined keys will be set on the `Repository` being updated. */
  patch: RepositoryPatch;
};

/** All input for the `updateRepository` mutation. */
export type UpdateRepositoryInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** An object where the defined keys will be set on the `Repository` being updated. */
  patch: RepositoryPatch;
  rowId: Scalars['UUID']['input'];
};

/** The output of our update `Repository` mutation. */
export type UpdateRepositoryPayload = {
  __typename?: 'UpdateRepositoryPayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
  /** The `Repository` that was updated by this mutation. */
  repository?: Maybe<Repository>;
  /** An edge for our `Repository`. May be used by Relay 1. */
  repositoryEdge?: Maybe<RepositoryEdge>;
};


/** The output of our update `Repository` mutation. */
export type UpdateRepositoryPayloadRepositoryEdgeArgs = {
  orderBy?: Array<RepositoryOrderBy>;
};

/** All input for the `updateTagById` mutation. */
export type UpdateTagByIdInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** The globally unique `ID` which will identify a single `Tag` to be updated. */
  id: Scalars['ID']['input'];
  /** An object where the defined keys will be set on the `Tag` being updated. */
  patch: TagPatch;
};

/** All input for the `updateTag` mutation. */
export type UpdateTagInput = {
  /**
   * An arbitrary string value with no semantic meaning. Will be included in the
   * payload verbatim. May be used to track mutations by the client.
   */
  clientMutationId?: InputMaybe<Scalars['String']['input']>;
  /** An object where the defined keys will be set on the `Tag` being updated. */
  patch: TagPatch;
  rowId: Scalars['UUID']['input'];
};

/** The output of our update `Tag` mutation. */
export type UpdateTagPayload = {
  __typename?: 'UpdateTagPayload';
  /**
   * The exact same `clientMutationId` that was provided in the mutation input,
   * unchanged and unused. May be used by a client to track mutations.
   */
  clientMutationId?: Maybe<Scalars['String']['output']>;
  /** Our root query field type. Allows us to run any query from our mutation payload. */
  query?: Maybe<Query>;
  /** The `Tag` that was updated by this mutation. */
  tag?: Maybe<Tag>;
  /** An edge for our `Tag`. May be used by Relay 1. */
  tagEdge?: Maybe<TagEdge>;
};


/** The output of our update `Tag` mutation. */
export type UpdateTagPayloadTagEdgeArgs = {
  orderBy?: Array<TagOrderBy>;
};

export type WasmMetadatum = Node & {
  __typename?: 'WasmMetadatum';
  /** Reads a single `Artifact` that is related to this `WasmMetadatum`. */
  artifact?: Maybe<Artifact>;
  artifactId: Scalars['UUID']['output'];
  exports: Scalars['JSON']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  imports: Scalars['JSON']['output'];
  runtime?: Maybe<Scalars['String']['output']>;
};

/**
 * A condition to be used against `WasmMetadatum` object types. All fields are
 * tested for equality and combined with a logical ‘and.’
 */
export type WasmMetadatumCondition = {
  /** Checks for equality with the object’s `artifactId` field. */
  artifactId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A connection to a list of `WasmMetadatum` values. */
export type WasmMetadatumConnection = {
  __typename?: 'WasmMetadatumConnection';
  /** A list of edges which contains the `WasmMetadatum` and cursor to aid in pagination. */
  edges: Array<Maybe<WasmMetadatumEdge>>;
  /** A list of `WasmMetadatum` objects. */
  nodes: Array<Maybe<WasmMetadatum>>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The count of *all* `WasmMetadatum` you could get from the connection. */
  totalCount: Scalars['Int']['output'];
};

/** A `WasmMetadatum` edge in the connection. */
export type WasmMetadatumEdge = {
  __typename?: 'WasmMetadatumEdge';
  /** A cursor for use in pagination. */
  cursor?: Maybe<Scalars['Cursor']['output']>;
  /** The `WasmMetadatum` at the end of the edge. */
  node?: Maybe<WasmMetadatum>;
};

/** A filter to be used against `WasmMetadatum` object types. All fields are combined with a logical ‘and.’ */
export type WasmMetadatumFilter = {
  /** Checks for all expressions in this list. */
  and?: InputMaybe<Array<WasmMetadatumFilter>>;
  /** Filter by the object’s `artifact` relation. */
  artifact?: InputMaybe<ArtifactFilter>;
  /** Filter by the object’s `artifactId` field. */
  artifactId?: InputMaybe<UuidFilter>;
  /** Negates the expression. */
  not?: InputMaybe<WasmMetadatumFilter>;
  /** Checks for any expressions in this list. */
  or?: InputMaybe<Array<WasmMetadatumFilter>>;
};

/** Methods to use when ordering `WasmMetadatum`. */
export enum WasmMetadatumOrderBy {
  ArtifactIdAsc = 'ARTIFACT_ID_ASC',
  ArtifactIdDesc = 'ARTIFACT_ID_DESC',
  Natural = 'NATURAL',
  PrimaryKeyAsc = 'PRIMARY_KEY_ASC',
  PrimaryKeyDesc = 'PRIMARY_KEY_DESC'
}

export type Webhook = Node & {
  __typename?: 'Webhook';
  createdAt?: Maybe<Scalars['Datetime']['output']>;
  events: Scalars['JSON']['output'];
  /** A globally unique identifier. Can be used in various places throughout the system to identify this single value. */
  id: Scalars['ID']['output'];
  isActive: Scalars['Boolean']['output'];
  namespaceId?: Maybe<Scalars['String']['output']>;
  organizationId: Scalars['String']['output'];
  rowId: Scalars['UUID']['output'];
  secret: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['Datetime']['output']>;
  url: Scalars['String']['output'];
};

export type CreateArtifactMutationVariables = Exact<{
  input: CreateArtifactInput;
}>;


export type CreateArtifactMutation = { __typename?: 'Mutation', createArtifact?: { __typename?: 'CreateArtifactPayload', artifact?: { __typename?: 'Artifact', id: string, rowId: string, repositoryId: string, digest: string, size: string, mediaType: string, createdAt?: string | null } | null } | null };

export type DeleteArtifactMutationVariables = Exact<{
  input: DeleteArtifactInput;
}>;


export type DeleteArtifactMutation = { __typename?: 'Mutation', deleteArtifact?: { __typename?: 'DeleteArtifactPayload', artifact?: { __typename?: 'Artifact', rowId: string, digest: string } | null } | null };

export type CreateNamespaceMutationVariables = Exact<{
  input: CreateNamespaceInput;
}>;


export type CreateNamespaceMutation = { __typename?: 'Mutation', createNamespace?: { __typename?: 'CreateNamespacePayload', namespace?: { __typename?: 'Namespace', id: string, rowId: string, name: string, description?: string | null } | null } | null };

export type UpdateNamespaceMutationVariables = Exact<{
  input: UpdateNamespaceInput;
}>;


export type UpdateNamespaceMutation = { __typename?: 'Mutation', updateNamespace?: { __typename?: 'UpdateNamespacePayload', namespace?: { __typename?: 'Namespace', id: string, rowId: string, name: string, description?: string | null } | null } | null };

export type DeleteNamespaceMutationVariables = Exact<{
  input: DeleteNamespaceInput;
}>;


export type DeleteNamespaceMutation = { __typename?: 'Mutation', deleteNamespace?: { __typename?: 'DeleteNamespacePayload', namespace?: { __typename?: 'Namespace', rowId: string, name: string } | null } | null };

export type CreateRepositoryMutationVariables = Exact<{
  input: CreateRepositoryInput;
}>;


export type CreateRepositoryMutation = { __typename?: 'Mutation', createRepository?: { __typename?: 'CreateRepositoryPayload', repository?: { __typename?: 'Repository', id: string, rowId: string, namespaceId: string, name: string, description?: string | null, artifactType: string, isPublic: boolean } | null } | null };

export type UpdateRepositoryMutationVariables = Exact<{
  input: UpdateRepositoryInput;
}>;


export type UpdateRepositoryMutation = { __typename?: 'Mutation', updateRepository?: { __typename?: 'UpdateRepositoryPayload', repository?: { __typename?: 'Repository', id: string, rowId: string, name: string, description?: string | null, artifactType: string, isPublic: boolean } | null } | null };

export type DeleteRepositoryMutationVariables = Exact<{
  input: DeleteRepositoryInput;
}>;


export type DeleteRepositoryMutation = { __typename?: 'Mutation', deleteRepository?: { __typename?: 'DeleteRepositoryPayload', repository?: { __typename?: 'Repository', rowId: string, name: string } | null } | null };

export type CreateTagMutationVariables = Exact<{
  input: CreateTagInput;
}>;


export type CreateTagMutation = { __typename?: 'Mutation', createTag?: { __typename?: 'CreateTagPayload', tag?: { __typename?: 'Tag', id: string, rowId: string, repositoryId: string, artifactId: string, name: string, createdAt?: string | null } | null } | null };

export type UpdateTagMutationVariables = Exact<{
  input: UpdateTagInput;
}>;


export type UpdateTagMutation = { __typename?: 'Mutation', updateTag?: { __typename?: 'UpdateTagPayload', tag?: { __typename?: 'Tag', id: string, rowId: string, artifactId: string, name: string, updatedAt?: string | null } | null } | null };

export type DeleteTagMutationVariables = Exact<{
  input: DeleteTagInput;
}>;


export type DeleteTagMutation = { __typename?: 'Mutation', deleteTag?: { __typename?: 'DeleteTagPayload', tag?: { __typename?: 'Tag', rowId: string, name: string } | null } | null };

export type NamespacesQueryVariables = Exact<{
  condition?: InputMaybe<NamespaceCondition>;
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['Cursor']['input']>;
}>;


export type NamespacesQuery = { __typename?: 'Query', namespaces?: { __typename?: 'NamespaceConnection', totalCount: number, nodes: Array<{ __typename?: 'Namespace', id: string, rowId: string, name: string, description?: string | null, createdAt?: string | null, repositories: { __typename?: 'RepositoryConnection', totalCount: number } } | null>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } | null };

export type NamespaceByNameQueryVariables = Exact<{
  name: Scalars['String']['input'];
}>;


export type NamespaceByNameQuery = { __typename?: 'Query', namespaceByName?: { __typename?: 'Namespace', id: string, rowId: string, name: string, description?: string | null } | null };

export type NamespaceRepositoryQueryVariables = Exact<{
  namespaceName: Scalars['String']['input'];
  repositoryName: Scalars['String']['input'];
}>;


export type NamespaceRepositoryQuery = { __typename?: 'Query', namespaceByName?: { __typename?: 'Namespace', id: string, rowId: string, repositories: { __typename?: 'RepositoryConnection', nodes: Array<{ __typename?: 'Repository', id: string, rowId: string, name: string } | null> } } | null };

export type RepositoryQueryVariables = Exact<{
  rowId: Scalars['UUID']['input'];
}>;


export type RepositoryQuery = { __typename?: 'Query', repository?: { __typename?: 'Repository', id: string, rowId: string, namespaceId: string, name: string, description?: string | null, artifactType: string, isPublic: boolean, downloadCount: string, createdAt?: string | null, updatedAt?: string | null, namespace?: { __typename?: 'Namespace', id: string, rowId: string, name: string } | null, artifacts: { __typename?: 'ArtifactConnection', totalCount: number }, tags: { __typename?: 'TagConnection', totalCount: number } } | null };

export type RepositoryArtifactsQueryVariables = Exact<{
  rowId: Scalars['UUID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['Cursor']['input']>;
}>;


export type RepositoryArtifactsQuery = { __typename?: 'Query', repository?: { __typename?: 'Repository', artifacts: { __typename?: 'ArtifactConnection', nodes: Array<{ __typename?: 'Artifact', id: string, rowId: string, digest: string, size: string, mediaType: string, content?: string | null, createdAt?: string | null, scanResults: { __typename?: 'ScanResultConnection', nodes: Array<{ __typename?: 'ScanResult', status: string, critical: number, high: number, medium: number, low: number, unknown: number, scannedAt?: string | null } | null> } } | null>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } } | null };

export type RepositoryTagsQueryVariables = Exact<{
  rowId: Scalars['UUID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['Cursor']['input']>;
}>;


export type RepositoryTagsQuery = { __typename?: 'Query', repository?: { __typename?: 'Repository', tags: { __typename?: 'TagConnection', nodes: Array<{ __typename?: 'Tag', id: string, rowId: string, name: string, artifactId: string, createdAt?: string | null, updatedAt?: string | null, artifact?: { __typename?: 'Artifact', digest: string, size: string, scanResults: { __typename?: 'ScanResultConnection', nodes: Array<{ __typename?: 'ScanResult', status: string, critical: number, high: number, medium: number, low: number, unknown: number, scannedAt?: string | null } | null> } } | null } | null>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } } | null };

export type RepositoriesByNamespaceQueryVariables = Exact<{
  namespaceId: Scalars['UUID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['Cursor']['input']>;
}>;


export type RepositoriesByNamespaceQuery = { __typename?: 'Query', repositories?: { __typename?: 'RepositoryConnection', totalCount: number, nodes: Array<{ __typename?: 'Repository', id: string, rowId: string, name: string, description?: string | null, artifactType: string, isPublic: boolean, downloadCount: string, createdAt?: string | null, artifacts: { __typename?: 'ArtifactConnection', totalCount: number }, tags: { __typename?: 'TagConnection', totalCount: number } } | null>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } | null };

export type SearchRepositoriesQueryVariables = Exact<{
  query: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
}>;


export type SearchRepositoriesQuery = { __typename?: 'Query', repositories?: { __typename?: 'RepositoryConnection', totalCount: number, nodes: Array<{ __typename?: 'Repository', id: string, rowId: string, name: string, description?: string | null, artifactType: string, isPublic: boolean, downloadCount: string, namespace?: { __typename?: 'Namespace', rowId: string, name: string } | null } | null> } | null };


export const CreateArtifactDocument = gql`
    mutation CreateArtifact($input: CreateArtifactInput!) {
  createArtifact(input: $input) {
    artifact {
      id
      rowId
      repositoryId
      digest
      size
      mediaType
      createdAt
    }
  }
}
    `;
export const DeleteArtifactDocument = gql`
    mutation DeleteArtifact($input: DeleteArtifactInput!) {
  deleteArtifact(input: $input) {
    artifact {
      rowId
      digest
    }
  }
}
    `;
export const CreateNamespaceDocument = gql`
    mutation CreateNamespace($input: CreateNamespaceInput!) {
  createNamespace(input: $input) {
    namespace {
      id
      rowId
      name
      description
    }
  }
}
    `;
export const UpdateNamespaceDocument = gql`
    mutation UpdateNamespace($input: UpdateNamespaceInput!) {
  updateNamespace(input: $input) {
    namespace {
      id
      rowId
      name
      description
    }
  }
}
    `;
export const DeleteNamespaceDocument = gql`
    mutation DeleteNamespace($input: DeleteNamespaceInput!) {
  deleteNamespace(input: $input) {
    namespace {
      rowId
      name
    }
  }
}
    `;
export const CreateRepositoryDocument = gql`
    mutation CreateRepository($input: CreateRepositoryInput!) {
  createRepository(input: $input) {
    repository {
      id
      rowId
      namespaceId
      name
      description
      artifactType
      isPublic
    }
  }
}
    `;
export const UpdateRepositoryDocument = gql`
    mutation UpdateRepository($input: UpdateRepositoryInput!) {
  updateRepository(input: $input) {
    repository {
      id
      rowId
      name
      description
      artifactType
      isPublic
    }
  }
}
    `;
export const DeleteRepositoryDocument = gql`
    mutation DeleteRepository($input: DeleteRepositoryInput!) {
  deleteRepository(input: $input) {
    repository {
      rowId
      name
    }
  }
}
    `;
export const CreateTagDocument = gql`
    mutation CreateTag($input: CreateTagInput!) {
  createTag(input: $input) {
    tag {
      id
      rowId
      repositoryId
      artifactId
      name
      createdAt
    }
  }
}
    `;
export const UpdateTagDocument = gql`
    mutation UpdateTag($input: UpdateTagInput!) {
  updateTag(input: $input) {
    tag {
      id
      rowId
      artifactId
      name
      updatedAt
    }
  }
}
    `;
export const DeleteTagDocument = gql`
    mutation DeleteTag($input: DeleteTagInput!) {
  deleteTag(input: $input) {
    tag {
      rowId
      name
    }
  }
}
    `;
export const NamespacesDocument = gql`
    query Namespaces($condition: NamespaceCondition, $first: Int, $after: Cursor) {
  namespaces(condition: $condition, first: $first, after: $after) {
    nodes {
      id
      rowId
      name
      description
      createdAt
      repositories {
        totalCount
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
    totalCount
  }
}
    `;
export const NamespaceByNameDocument = gql`
    query NamespaceByName($name: String!) {
  namespaceByName(name: $name) {
    id
    rowId
    name
    description
  }
}
    `;
export const NamespaceRepositoryDocument = gql`
    query NamespaceRepository($namespaceName: String!, $repositoryName: String!) {
  namespaceByName(name: $namespaceName) {
    id
    rowId
    repositories(condition: {name: $repositoryName}, first: 1) {
      nodes {
        id
        rowId
        name
      }
    }
  }
}
    `;
export const RepositoryDocument = gql`
    query Repository($rowId: UUID!) {
  repository(rowId: $rowId) {
    id
    rowId
    namespaceId
    name
    description
    artifactType
    isPublic
    downloadCount
    createdAt
    updatedAt
    namespace {
      id
      rowId
      name
    }
    artifacts {
      totalCount
    }
    tags {
      totalCount
    }
  }
}
    `;
export const RepositoryArtifactsDocument = gql`
    query RepositoryArtifacts($rowId: UUID!, $first: Int, $after: Cursor) {
  repository(rowId: $rowId) {
    artifacts(orderBy: [PRIMARY_KEY_DESC], first: $first, after: $after) {
      nodes {
        id
        rowId
        digest
        size
        mediaType
        content
        createdAt
        scanResults(first: 1, orderBy: [PRIMARY_KEY_DESC]) {
          nodes {
            status
            critical
            high
            medium
            low
            unknown
            scannedAt
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
}
    `;
export const RepositoryTagsDocument = gql`
    query RepositoryTags($rowId: UUID!, $first: Int, $after: Cursor) {
  repository(rowId: $rowId) {
    tags(first: $first, after: $after) {
      nodes {
        id
        rowId
        name
        artifactId
        createdAt
        updatedAt
        artifact {
          digest
          size
          scanResults(first: 1, orderBy: [PRIMARY_KEY_DESC]) {
            nodes {
              status
              critical
              high
              medium
              low
              unknown
              scannedAt
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
}
    `;
export const RepositoriesByNamespaceDocument = gql`
    query RepositoriesByNamespace($namespaceId: UUID!, $first: Int, $after: Cursor) {
  repositories(
    condition: {namespaceId: $namespaceId}
    first: $first
    after: $after
  ) {
    nodes {
      id
      rowId
      name
      description
      artifactType
      isPublic
      downloadCount
      createdAt
      artifacts {
        totalCount
      }
      tags {
        totalCount
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
    totalCount
  }
}
    `;
export const SearchRepositoriesDocument = gql`
    query SearchRepositories($query: String!, $first: Int) {
  repositories(filter: {name: {includesInsensitive: $query}}, first: $first) {
    nodes {
      id
      rowId
      name
      description
      artifactType
      isPublic
      downloadCount
      namespace {
        rowId
        name
      }
    }
    totalCount
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    CreateArtifact(variables: CreateArtifactMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateArtifactMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateArtifactMutation>({ document: CreateArtifactDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateArtifact', 'mutation', variables);
    },
    DeleteArtifact(variables: DeleteArtifactMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteArtifactMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteArtifactMutation>({ document: DeleteArtifactDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteArtifact', 'mutation', variables);
    },
    CreateNamespace(variables: CreateNamespaceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateNamespaceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateNamespaceMutation>({ document: CreateNamespaceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateNamespace', 'mutation', variables);
    },
    UpdateNamespace(variables: UpdateNamespaceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateNamespaceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateNamespaceMutation>({ document: UpdateNamespaceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateNamespace', 'mutation', variables);
    },
    DeleteNamespace(variables: DeleteNamespaceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteNamespaceMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteNamespaceMutation>({ document: DeleteNamespaceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteNamespace', 'mutation', variables);
    },
    CreateRepository(variables: CreateRepositoryMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateRepositoryMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateRepositoryMutation>({ document: CreateRepositoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateRepository', 'mutation', variables);
    },
    UpdateRepository(variables: UpdateRepositoryMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateRepositoryMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateRepositoryMutation>({ document: UpdateRepositoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateRepository', 'mutation', variables);
    },
    DeleteRepository(variables: DeleteRepositoryMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteRepositoryMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteRepositoryMutation>({ document: DeleteRepositoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteRepository', 'mutation', variables);
    },
    CreateTag(variables: CreateTagMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateTagMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateTagMutation>({ document: CreateTagDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateTag', 'mutation', variables);
    },
    UpdateTag(variables: UpdateTagMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateTagMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateTagMutation>({ document: UpdateTagDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateTag', 'mutation', variables);
    },
    DeleteTag(variables: DeleteTagMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<DeleteTagMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<DeleteTagMutation>({ document: DeleteTagDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'DeleteTag', 'mutation', variables);
    },
    Namespaces(variables?: NamespacesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<NamespacesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<NamespacesQuery>({ document: NamespacesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Namespaces', 'query', variables);
    },
    NamespaceByName(variables: NamespaceByNameQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<NamespaceByNameQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<NamespaceByNameQuery>({ document: NamespaceByNameDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'NamespaceByName', 'query', variables);
    },
    NamespaceRepository(variables: NamespaceRepositoryQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<NamespaceRepositoryQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<NamespaceRepositoryQuery>({ document: NamespaceRepositoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'NamespaceRepository', 'query', variables);
    },
    Repository(variables: RepositoryQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RepositoryQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<RepositoryQuery>({ document: RepositoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'Repository', 'query', variables);
    },
    RepositoryArtifacts(variables: RepositoryArtifactsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RepositoryArtifactsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<RepositoryArtifactsQuery>({ document: RepositoryArtifactsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RepositoryArtifacts', 'query', variables);
    },
    RepositoryTags(variables: RepositoryTagsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RepositoryTagsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<RepositoryTagsQuery>({ document: RepositoryTagsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RepositoryTags', 'query', variables);
    },
    RepositoriesByNamespace(variables: RepositoriesByNamespaceQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RepositoriesByNamespaceQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<RepositoriesByNamespaceQuery>({ document: RepositoriesByNamespaceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RepositoriesByNamespace', 'query', variables);
    },
    SearchRepositories(variables: SearchRepositoriesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SearchRepositoriesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SearchRepositoriesQuery>({ document: SearchRepositoriesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SearchRepositories', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;