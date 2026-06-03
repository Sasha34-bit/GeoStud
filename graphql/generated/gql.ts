/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "mutation CreateUser($user: UserInput!) {\n  createUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n  }\n}": typeof types.CreateUserDocument,
    "query GetMe {\n  getMe {\n    id\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}": typeof types.GetMeDocument,
    "mutation Login($login: String!, $password: String!) {\n  login(login: $login, password: $password) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}": typeof types.LoginDocument,
    "mutation Logout {\n  logout\n}": typeof types.LogoutDocument,
    "mutation UpdateUser($user: UpdateUserInput!) {\n  updateUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}": typeof types.UpdateUserDocument,
    "query GetCouriersMap {\n  getCouriersMap {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}\n\nsubscription OnCouriersLocation {\n  onCouriersLocation {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}": typeof types.GetCouriersMapDocument,
    "query GetCollegeRoute($points: [GeoPointIn!]!) {\n  geoRoute(points: $points) {\n    distanceMeters\n    durationSeconds\n    polyline\n    legs {\n      distanceMeters\n      durationSeconds\n    }\n  }\n}": typeof types.GetCollegeRouteDocument,
    "mutation UpdateMyLocation($location: UpdateLocationInput!) {\n  updateMyLocation(location: $location) {\n    id\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}": typeof types.UpdateMyLocationDocument,
    "fragment StudentGroupFields on StudentGroup {\n  id\n  name\n  managers {\n    id\n    login\n    name\n    role\n    isAdmin\n  }\n  students {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nquery GetStudentGroups {\n  getStudentGroups {\n    ...StudentGroupFields\n  }\n}\n\nmutation CreateStudentGroup($name: String!) {\n  createStudentGroup(name: $name) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddStudentToGroup($groupId: UUID!, $userId: UUID!) {\n  addStudentToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveStudentFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeStudentFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddManagerToGroup($groupId: UUID!, $userId: UUID!) {\n  addManagerToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveManagerFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeManagerFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}": typeof types.StudentGroupFieldsFragmentDoc,
    "query AdminListUsers($limit: Int!, $offset: Int!) {\n  getUsers(limit: $limit, offset: $offset) {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nmutation AdminDeleteCourier($courierId: UUID!) {\n  adminDeleteCourier(courierId: $courierId) {\n    value\n  }\n}\n\nmutation AdminUpdateUserRole($userId: UUID!, $role: UserRole!) {\n  adminUpdateUserRole(userId: $userId, role: $role) {\n    __typename\n  }\n}": typeof types.AdminListUsersDocument,
};
const documents: Documents = {
    "mutation CreateUser($user: UserInput!) {\n  createUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n  }\n}": types.CreateUserDocument,
    "query GetMe {\n  getMe {\n    id\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}": types.GetMeDocument,
    "mutation Login($login: String!, $password: String!) {\n  login(login: $login, password: $password) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}": types.LoginDocument,
    "mutation Logout {\n  logout\n}": types.LogoutDocument,
    "mutation UpdateUser($user: UpdateUserInput!) {\n  updateUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}": types.UpdateUserDocument,
    "query GetCouriersMap {\n  getCouriersMap {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}\n\nsubscription OnCouriersLocation {\n  onCouriersLocation {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}": types.GetCouriersMapDocument,
    "query GetCollegeRoute($points: [GeoPointIn!]!) {\n  geoRoute(points: $points) {\n    distanceMeters\n    durationSeconds\n    polyline\n    legs {\n      distanceMeters\n      durationSeconds\n    }\n  }\n}": types.GetCollegeRouteDocument,
    "mutation UpdateMyLocation($location: UpdateLocationInput!) {\n  updateMyLocation(location: $location) {\n    id\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}": types.UpdateMyLocationDocument,
    "fragment StudentGroupFields on StudentGroup {\n  id\n  name\n  managers {\n    id\n    login\n    name\n    role\n    isAdmin\n  }\n  students {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nquery GetStudentGroups {\n  getStudentGroups {\n    ...StudentGroupFields\n  }\n}\n\nmutation CreateStudentGroup($name: String!) {\n  createStudentGroup(name: $name) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddStudentToGroup($groupId: UUID!, $userId: UUID!) {\n  addStudentToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveStudentFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeStudentFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddManagerToGroup($groupId: UUID!, $userId: UUID!) {\n  addManagerToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveManagerFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeManagerFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}": types.StudentGroupFieldsFragmentDoc,
    "query AdminListUsers($limit: Int!, $offset: Int!) {\n  getUsers(limit: $limit, offset: $offset) {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nmutation AdminDeleteCourier($courierId: UUID!) {\n  adminDeleteCourier(courierId: $courierId) {\n    value\n  }\n}\n\nmutation AdminUpdateUserRole($userId: UUID!, $role: UserRole!) {\n  adminUpdateUserRole(userId: $userId, role: $role) {\n    __typename\n  }\n}": types.AdminListUsersDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation CreateUser($user: UserInput!) {\n  createUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n  }\n}"): (typeof documents)["mutation CreateUser($user: UserInput!) {\n  createUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetMe {\n  getMe {\n    id\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}"): (typeof documents)["query GetMe {\n  getMe {\n    id\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation Login($login: String!, $password: String!) {\n  login(login: $login, password: $password) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}"): (typeof documents)["mutation Login($login: String!, $password: String!) {\n  login(login: $login, password: $password) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation Logout {\n  logout\n}"): (typeof documents)["mutation Logout {\n  logout\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateUser($user: UpdateUserInput!) {\n  updateUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}"): (typeof documents)["mutation UpdateUser($user: UpdateUserInput!) {\n  updateUser(user: $user) {\n    __typename\n    ... on ErrorNotFound {\n      a\n    }\n    ... on ErrorUnauthorized {\n      a\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetCouriersMap {\n  getCouriersMap {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}\n\nsubscription OnCouriersLocation {\n  onCouriersLocation {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}"): (typeof documents)["query GetCouriersMap {\n  getCouriersMap {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}\n\nsubscription OnCouriersLocation {\n  onCouriersLocation {\n    courierId\n    lat\n    lon\n    at\n    isOnline\n    accuracy\n    speed\n    bearing\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetCollegeRoute($points: [GeoPointIn!]!) {\n  geoRoute(points: $points) {\n    distanceMeters\n    durationSeconds\n    polyline\n    legs {\n      distanceMeters\n      durationSeconds\n    }\n  }\n}"): (typeof documents)["query GetCollegeRoute($points: [GeoPointIn!]!) {\n  geoRoute(points: $points) {\n    distanceMeters\n    durationSeconds\n    polyline\n    legs {\n      distanceMeters\n      durationSeconds\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateMyLocation($location: UpdateLocationInput!) {\n  updateMyLocation(location: $location) {\n    id\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}"): (typeof documents)["mutation UpdateMyLocation($location: UpdateLocationInput!) {\n  updateMyLocation(location: $location) {\n    id\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment StudentGroupFields on StudentGroup {\n  id\n  name\n  managers {\n    id\n    login\n    name\n    role\n    isAdmin\n  }\n  students {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nquery GetStudentGroups {\n  getStudentGroups {\n    ...StudentGroupFields\n  }\n}\n\nmutation CreateStudentGroup($name: String!) {\n  createStudentGroup(name: $name) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddStudentToGroup($groupId: UUID!, $userId: UUID!) {\n  addStudentToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveStudentFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeStudentFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddManagerToGroup($groupId: UUID!, $userId: UUID!) {\n  addManagerToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveManagerFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeManagerFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}"): (typeof documents)["fragment StudentGroupFields on StudentGroup {\n  id\n  name\n  managers {\n    id\n    login\n    name\n    role\n    isAdmin\n  }\n  students {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nquery GetStudentGroups {\n  getStudentGroups {\n    ...StudentGroupFields\n  }\n}\n\nmutation CreateStudentGroup($name: String!) {\n  createStudentGroup(name: $name) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddStudentToGroup($groupId: UUID!, $userId: UUID!) {\n  addStudentToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveStudentFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeStudentFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation AddManagerToGroup($groupId: UUID!, $userId: UUID!) {\n  addManagerToGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}\n\nmutation RemoveManagerFromGroup($groupId: UUID!, $userId: UUID!) {\n  removeManagerFromGroup(groupId: $groupId, userId: $userId) {\n    ...StudentGroupFields\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query AdminListUsers($limit: Int!, $offset: Int!) {\n  getUsers(limit: $limit, offset: $offset) {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nmutation AdminDeleteCourier($courierId: UUID!) {\n  adminDeleteCourier(courierId: $courierId) {\n    value\n  }\n}\n\nmutation AdminUpdateUserRole($userId: UUID!, $role: UserRole!) {\n  adminUpdateUserRole(userId: $userId, role: $role) {\n    __typename\n  }\n}"): (typeof documents)["query AdminListUsers($limit: Int!, $offset: Int!) {\n  getUsers(limit: $limit, offset: $offset) {\n    id\n    login\n    name\n    role\n    isAdmin\n    lastLocationLat\n    lastLocationLon\n    lastLocationAt\n  }\n}\n\nmutation AdminDeleteCourier($courierId: UUID!) {\n  adminDeleteCourier(courierId: $courierId) {\n    value\n  }\n}\n\nmutation AdminUpdateUserRole($userId: UUID!, $role: UserRole!) {\n  adminUpdateUserRole(userId: $userId, role: $role) {\n    __typename\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;