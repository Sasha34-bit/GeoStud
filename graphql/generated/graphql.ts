/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: any; output: any; }
  Datetime: { input: any; output: any; }
  UUID: { input: any; output: any; }
  Upload: { input: any; output: any; }
  Url: { input: any; output: any; }
  Void: { input: any; output: any; }
};

export type CourierLocation = {
  __typename?: 'CourierLocation';
  accuracy?: Maybe<Scalars['Float']['output']>;
  at: Scalars['Datetime']['output'];
  bearing?: Maybe<Scalars['Float']['output']>;
  courierId: Scalars['UUID']['output'];
  isOnline: Scalars['Boolean']['output'];
  lat: Scalars['Float']['output'];
  lon: Scalars['Float']['output'];
  speed?: Maybe<Scalars['Float']['output']>;
};

export type CreateUserError = ErrorNotFound;

export type DistanceMatrix = {
  __typename?: 'DistanceMatrix';
  rows: Array<DistanceMatrixRow>;
};

export type DistanceMatrixRow = {
  __typename?: 'DistanceMatrixRow';
  distancesMeters: Array<Scalars['Int']['output']>;
  durationsSeconds: Array<Scalars['Int']['output']>;
};

export type ErrorAlreadyDone = {
  __typename?: 'ErrorAlreadyDone';
  a?: Maybe<Scalars['Boolean']['output']>;
};

export type ErrorAlreadyExists = {
  __typename?: 'ErrorAlreadyExists';
  a?: Maybe<Scalars['Boolean']['output']>;
};

export type ErrorInvalidName = {
  __typename?: 'ErrorInvalidName';
  a?: Maybe<Scalars['Boolean']['output']>;
};

export type ErrorNameExpired = {
  __typename?: 'ErrorNameExpired';
  a?: Maybe<Scalars['Boolean']['output']>;
};

export type ErrorNotFound = {
  __typename?: 'ErrorNotFound';
  a?: Maybe<Scalars['Boolean']['output']>;
};

export type ErrorUnauthorized = {
  __typename?: 'ErrorUnauthorized';
  a?: Maybe<Scalars['Boolean']['output']>;
};

export type GeoPoint = {
  __typename?: 'GeoPoint';
  lat: Scalars['Float']['output'];
  lon: Scalars['Float']['output'];
};

export type GeoPointIn = {
  lat: Scalars['Float']['input'];
  lon: Scalars['Float']['input'];
};

export type LoginError = ErrorNotFound | ErrorUnauthorized;

export type Mutation = {
  __typename?: 'Mutation';
  addManagerToGroup: StudentGroup;
  addStudentToGroup: StudentGroup;
  adminDeleteCourier: UuidObject;
  adminUpdateUserRole?: Maybe<UpdateUserError>;
  createStudentGroup: StudentGroup;
  createUser?: Maybe<CreateUserError>;
  login?: Maybe<LoginError>;
  logout: Scalars['Void']['output'];
  removeManagerFromGroup: StudentGroup;
  removeStudentFromGroup: StudentGroup;
  updateMyLocation: User;
  updateUser?: Maybe<UpdateUserError>;
};


export type MutationAddManagerToGroupArgs = {
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
};


export type MutationAddStudentToGroupArgs = {
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
};


export type MutationAdminDeleteCourierArgs = {
  courierId: Scalars['UUID']['input'];
};


export type MutationAdminUpdateUserRoleArgs = {
  role: UserRole;
  userId: Scalars['UUID']['input'];
};


export type MutationCreateStudentGroupArgs = {
  name: Scalars['String']['input'];
};


export type MutationCreateUserArgs = {
  user: UserInput;
};


export type MutationLoginArgs = {
  login: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationRemoveManagerFromGroupArgs = {
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
};


export type MutationRemoveStudentFromGroupArgs = {
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
};


export type MutationUpdateMyLocationArgs = {
  location: UpdateLocationInput;
};


export type MutationUpdateUserArgs = {
  user: UpdateUserInput;
};

export type Query = {
  __typename?: 'Query';
  geoDistanceMatrix: DistanceMatrix;
  geoRoute: Route;
  getCouriersMap: Array<CourierLocation>;
  getMe: User;
  getStudentGroups: Array<StudentGroup>;
  getUser?: Maybe<User>;
  getUsers: Array<User>;
};


export type QueryGeoDistanceMatrixArgs = {
  destinations: Array<GeoPointIn>;
  origins: Array<GeoPointIn>;
};


export type QueryGeoRouteArgs = {
  points: Array<GeoPointIn>;
};


export type QueryGetUserArgs = {
  id: Scalars['UUID']['input'];
};


export type QueryGetUsersArgs = {
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
};

export type Route = {
  __typename?: 'Route';
  distanceMeters: Scalars['Int']['output'];
  durationSeconds: Scalars['Int']['output'];
  legs: Array<RouteLeg>;
  polyline: Scalars['String']['output'];
};

export type RouteLeg = {
  __typename?: 'RouteLeg';
  distanceMeters: Scalars['Int']['output'];
  durationSeconds: Scalars['Int']['output'];
};

export enum SortDirection {
  Asc = 'ASC',
  Dsc = 'DSC'
}

export type StudentGroup = {
  __typename?: 'StudentGroup';
  id: Scalars['UUID']['output'];
  managers: Array<User>;
  name: Scalars['String']['output'];
  students: Array<User>;
};

export type Subscription = {
  __typename?: 'Subscription';
  onCouriersLocation: CourierLocation;
};

export type UuidObject = {
  __typename?: 'UUIDObject';
  value: Scalars['UUID']['output'];
};

export type UpdateLocationInput = {
  lat: Scalars['Float']['input'];
  lon: Scalars['Float']['input'];
};

export type UpdateUserError = ErrorNotFound | ErrorUnauthorized;

export type UpdateUserInput = {
  login?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
};

export type UrlObject = {
  __typename?: 'UrlObject';
  value: Scalars['Url']['output'];
};

export type User = {
  __typename?: 'User';
  id: Scalars['UUID']['output'];
  isAdmin: Scalars['Boolean']['output'];
  lastLocationAt?: Maybe<Scalars['Datetime']['output']>;
  lastLocationLat?: Maybe<Scalars['Float']['output']>;
  lastLocationLon?: Maybe<Scalars['Float']['output']>;
  login: Scalars['String']['output'];
  name: Scalars['String']['output'];
  password: Scalars['String']['output'];
  role: UserRole;
};

export type UserInput = {
  id: Scalars['UUID']['input'];
  login: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export enum UserRole {
  Admin = 'ADMIN',
  Manager = 'MANAGER',
  Student = 'STUDENT'
}

export type CreateUserMutationVariables = Exact<{
  user: UserInput;
}>;


export type CreateUserMutation = { __typename?: 'Mutation', createUser?: { __typename: 'ErrorNotFound', a?: boolean | null } | null };

export type GetMeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeQuery = { __typename?: 'Query', getMe: { __typename?: 'User', id: any, name: string, role: UserRole, isAdmin: boolean, lastLocationLat?: number | null, lastLocationLon?: number | null, lastLocationAt?: any | null } };

export type LoginMutationVariables = Exact<{
  login: Scalars['String']['input'];
  password: Scalars['String']['input'];
}>;


export type LoginMutation = { __typename?: 'Mutation', login?: { __typename: 'ErrorNotFound', a?: boolean | null } | { __typename: 'ErrorUnauthorized', a?: boolean | null } | null };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { __typename?: 'Mutation', logout: any };

export type UpdateUserMutationVariables = Exact<{
  user: UpdateUserInput;
}>;


export type UpdateUserMutation = { __typename?: 'Mutation', updateUser?: { __typename: 'ErrorNotFound', a?: boolean | null } | { __typename: 'ErrorUnauthorized', a?: boolean | null } | null };

export type GetCouriersMapQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCouriersMapQuery = { __typename?: 'Query', getCouriersMap: Array<{ __typename?: 'CourierLocation', courierId: any, lat: number, lon: number, at: any, isOnline: boolean, accuracy?: number | null, speed?: number | null, bearing?: number | null }> };

export type OnCouriersLocationSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type OnCouriersLocationSubscription = { __typename?: 'Subscription', onCouriersLocation: { __typename?: 'CourierLocation', courierId: any, lat: number, lon: number, at: any, isOnline: boolean, accuracy?: number | null, speed?: number | null, bearing?: number | null } };

export type GetCollegeRouteQueryVariables = Exact<{
  points: Array<GeoPointIn> | GeoPointIn;
}>;


export type GetCollegeRouteQuery = { __typename?: 'Query', geoRoute: { __typename?: 'Route', distanceMeters: number, durationSeconds: number, polyline: string, legs: Array<{ __typename?: 'RouteLeg', distanceMeters: number, durationSeconds: number }> } };

export type UpdateMyLocationMutationVariables = Exact<{
  location: UpdateLocationInput;
}>;


export type UpdateMyLocationMutation = { __typename?: 'Mutation', updateMyLocation: { __typename?: 'User', id: any, lastLocationLat?: number | null, lastLocationLon?: number | null, lastLocationAt?: any | null } };

export type StudentGroupFieldsFragment = { __typename?: 'StudentGroup', id: any, name: string, managers: Array<{ __typename?: 'User', id: any, login: string, name: string, role: UserRole, isAdmin: boolean }>, students: Array<{ __typename?: 'User', id: any, login: string, name: string, role: UserRole, isAdmin: boolean, lastLocationLat?: number | null, lastLocationLon?: number | null, lastLocationAt?: any | null }> } & { ' $fragmentName'?: 'StudentGroupFieldsFragment' };

export type GetStudentGroupsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetStudentGroupsQuery = { __typename?: 'Query', getStudentGroups: Array<(
    { __typename?: 'StudentGroup' }
    & { ' $fragmentRefs'?: { 'StudentGroupFieldsFragment': StudentGroupFieldsFragment } }
  )> };

export type CreateStudentGroupMutationVariables = Exact<{
  name: Scalars['String']['input'];
}>;


export type CreateStudentGroupMutation = { __typename?: 'Mutation', createStudentGroup: (
    { __typename?: 'StudentGroup' }
    & { ' $fragmentRefs'?: { 'StudentGroupFieldsFragment': StudentGroupFieldsFragment } }
  ) };

export type AddStudentToGroupMutationVariables = Exact<{
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
}>;


export type AddStudentToGroupMutation = { __typename?: 'Mutation', addStudentToGroup: (
    { __typename?: 'StudentGroup' }
    & { ' $fragmentRefs'?: { 'StudentGroupFieldsFragment': StudentGroupFieldsFragment } }
  ) };

export type RemoveStudentFromGroupMutationVariables = Exact<{
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
}>;


export type RemoveStudentFromGroupMutation = { __typename?: 'Mutation', removeStudentFromGroup: (
    { __typename?: 'StudentGroup' }
    & { ' $fragmentRefs'?: { 'StudentGroupFieldsFragment': StudentGroupFieldsFragment } }
  ) };

export type AddManagerToGroupMutationVariables = Exact<{
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
}>;


export type AddManagerToGroupMutation = { __typename?: 'Mutation', addManagerToGroup: (
    { __typename?: 'StudentGroup' }
    & { ' $fragmentRefs'?: { 'StudentGroupFieldsFragment': StudentGroupFieldsFragment } }
  ) };

export type RemoveManagerFromGroupMutationVariables = Exact<{
  groupId: Scalars['UUID']['input'];
  userId: Scalars['UUID']['input'];
}>;


export type RemoveManagerFromGroupMutation = { __typename?: 'Mutation', removeManagerFromGroup: (
    { __typename?: 'StudentGroup' }
    & { ' $fragmentRefs'?: { 'StudentGroupFieldsFragment': StudentGroupFieldsFragment } }
  ) };

export type AdminListUsersQueryVariables = Exact<{
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type AdminListUsersQuery = { __typename?: 'Query', getUsers: Array<{ __typename?: 'User', id: any, login: string, name: string, role: UserRole, isAdmin: boolean, lastLocationLat?: number | null, lastLocationLon?: number | null, lastLocationAt?: any | null }> };

export type AdminDeleteCourierMutationVariables = Exact<{
  courierId: Scalars['UUID']['input'];
}>;


export type AdminDeleteCourierMutation = { __typename?: 'Mutation', adminDeleteCourier: { __typename?: 'UUIDObject', value: any } };

export type AdminUpdateUserRoleMutationVariables = Exact<{
  userId: Scalars['UUID']['input'];
  role: UserRole;
}>;


export type AdminUpdateUserRoleMutation = { __typename?: 'Mutation', adminUpdateUserRole?: { __typename: 'ErrorNotFound' } | { __typename: 'ErrorUnauthorized' } | null };

export const StudentGroupFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"StudentGroupFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"StudentGroup"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"managers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}}]}},{"kind":"Field","name":{"kind":"Name","value":"students"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<StudentGroupFieldsFragment, unknown>;
export const CreateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"user"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UserInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"user"},"value":{"kind":"Variable","name":{"kind":"Name","value":"user"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ErrorNotFound"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"a"}}]}}]}}]}}]} as unknown as DocumentNode<CreateUserMutation, CreateUserMutationVariables>;
export const GetMeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<GetMeQuery, GetMeQueryVariables>;
export const LoginDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Login"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"login"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"password"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"login"},"value":{"kind":"Variable","name":{"kind":"Name","value":"login"}}},{"kind":"Argument","name":{"kind":"Name","value":"password"},"value":{"kind":"Variable","name":{"kind":"Name","value":"password"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ErrorNotFound"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"a"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ErrorUnauthorized"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"a"}}]}}]}}]}}]} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;
export const LogoutDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Logout"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"logout"}}]}}]} as unknown as DocumentNode<LogoutMutation, LogoutMutationVariables>;
export const UpdateUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"user"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateUserInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateUser"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"user"},"value":{"kind":"Variable","name":{"kind":"Name","value":"user"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ErrorNotFound"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"a"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ErrorUnauthorized"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"a"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateUserMutation, UpdateUserMutationVariables>;
export const GetCouriersMapDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCouriersMap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCouriersMap"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"courierId"}},{"kind":"Field","name":{"kind":"Name","value":"lat"}},{"kind":"Field","name":{"kind":"Name","value":"lon"}},{"kind":"Field","name":{"kind":"Name","value":"at"}},{"kind":"Field","name":{"kind":"Name","value":"isOnline"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"bearing"}}]}}]}}]} as unknown as DocumentNode<GetCouriersMapQuery, GetCouriersMapQueryVariables>;
export const OnCouriersLocationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"OnCouriersLocation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"onCouriersLocation"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"courierId"}},{"kind":"Field","name":{"kind":"Name","value":"lat"}},{"kind":"Field","name":{"kind":"Name","value":"lon"}},{"kind":"Field","name":{"kind":"Name","value":"at"}},{"kind":"Field","name":{"kind":"Name","value":"isOnline"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}},{"kind":"Field","name":{"kind":"Name","value":"bearing"}}]}}]}}]} as unknown as DocumentNode<OnCouriersLocationSubscription, OnCouriersLocationSubscriptionVariables>;
export const GetCollegeRouteDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetCollegeRoute"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"points"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"GeoPointIn"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"geoRoute"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"points"},"value":{"kind":"Variable","name":{"kind":"Name","value":"points"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"distanceMeters"}},{"kind":"Field","name":{"kind":"Name","value":"durationSeconds"}},{"kind":"Field","name":{"kind":"Name","value":"polyline"}},{"kind":"Field","name":{"kind":"Name","value":"legs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"distanceMeters"}},{"kind":"Field","name":{"kind":"Name","value":"durationSeconds"}}]}}]}}]}}]} as unknown as DocumentNode<GetCollegeRouteQuery, GetCollegeRouteQueryVariables>;
export const UpdateMyLocationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateMyLocation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"location"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateLocationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateMyLocation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"location"},"value":{"kind":"Variable","name":{"kind":"Name","value":"location"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<UpdateMyLocationMutation, UpdateMyLocationMutationVariables>;
export const GetStudentGroupsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetStudentGroups"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getStudentGroups"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"StudentGroupFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"StudentGroupFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"StudentGroup"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"managers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}}]}},{"kind":"Field","name":{"kind":"Name","value":"students"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<GetStudentGroupsQuery, GetStudentGroupsQueryVariables>;
export const CreateStudentGroupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateStudentGroup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createStudentGroup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"StudentGroupFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"StudentGroupFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"StudentGroup"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"managers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}}]}},{"kind":"Field","name":{"kind":"Name","value":"students"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<CreateStudentGroupMutation, CreateStudentGroupMutationVariables>;
export const AddStudentToGroupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddStudentToGroup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addStudentToGroup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"groupId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}}},{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"StudentGroupFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"StudentGroupFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"StudentGroup"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"managers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}}]}},{"kind":"Field","name":{"kind":"Name","value":"students"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<AddStudentToGroupMutation, AddStudentToGroupMutationVariables>;
export const RemoveStudentFromGroupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveStudentFromGroup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeStudentFromGroup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"groupId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}}},{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"StudentGroupFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"StudentGroupFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"StudentGroup"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"managers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}}]}},{"kind":"Field","name":{"kind":"Name","value":"students"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<RemoveStudentFromGroupMutation, RemoveStudentFromGroupMutationVariables>;
export const AddManagerToGroupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddManagerToGroup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addManagerToGroup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"groupId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}}},{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"StudentGroupFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"StudentGroupFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"StudentGroup"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"managers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}}]}},{"kind":"Field","name":{"kind":"Name","value":"students"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<AddManagerToGroupMutation, AddManagerToGroupMutationVariables>;
export const RemoveManagerFromGroupDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RemoveManagerFromGroup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removeManagerFromGroup"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"groupId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"groupId"}}},{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"StudentGroupFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"StudentGroupFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"StudentGroup"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"managers"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}}]}},{"kind":"Field","name":{"kind":"Name","value":"students"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<RemoveManagerFromGroupMutation, RemoveManagerFromGroupMutationVariables>;
export const AdminListUsersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminListUsers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUsers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"isAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLat"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationLon"}},{"kind":"Field","name":{"kind":"Name","value":"lastLocationAt"}}]}}]}}]} as unknown as DocumentNode<AdminListUsersQuery, AdminListUsersQueryVariables>;
export const AdminDeleteCourierDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminDeleteCourier"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"courierId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminDeleteCourier"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"courierId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"courierId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]} as unknown as DocumentNode<AdminDeleteCourierMutation, AdminDeleteCourierMutationVariables>;
export const AdminUpdateUserRoleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AdminUpdateUserRole"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"role"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UserRole"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"adminUpdateUserRole"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}},{"kind":"Argument","name":{"kind":"Name","value":"role"},"value":{"kind":"Variable","name":{"kind":"Name","value":"role"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}}]}}]}}]} as unknown as DocumentNode<AdminUpdateUserRoleMutation, AdminUpdateUserRoleMutationVariables>;