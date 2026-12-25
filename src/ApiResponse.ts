/**
 * The shape of every API response. Records always have `id`, never `_id` or
 * `__v`, at every depth. A delete is a 204 with no body.
 */

/** One record: { status: 'success', data: record } */
export interface ApiItemResponse<T> {
  status: 'success';
  data: T;
}

/** A list: { status: 'success', results, data: record[] } */
export interface ApiListResponse<T> {
  status: 'success';
  results: number; // data.length
  data: T[];
}

/** Where a page sits in the whole list */
export interface ApiPage {
  total: number; // Records matching the search and filters, on every page
  page: number; // From 1
  pages: number; // ceil(total / limit); 0 when nothing matches
}

/** A list asked for with ?limit=: one page, with total, page and pages */
export interface ApiPagedListResponse<T> extends ApiListResponse<T>, ApiPage {}

/** A list with or without a limit */
export type ApiAnyListResponse<T> = ApiListResponse<T> | ApiPagedListResponse<T>;

/**
 * Words the rows of a list share (a power system's labels), sent once
 * beside data instead of on every row
 */
export interface ApiIncluded<TIncluded> {
  included: TIncluded;
}

/** Log in, sign up and password changes: the user, with a login token beside it */
export interface ApiAuthResponse<TUser> extends ApiItemResponse<TUser> {
  token: string;
}

/**
 * One problem with a request, at its field's path in the request body:
 * "name", "casting.0.prepared", "lore.2.title". "" is the request as a
 * whole.
 */
export interface ApiFieldError {
  field: string;
  message: string;
}

/**
 * A refused or failed request. status is 'fail' for 4xx and 'error' for
 * 5xx. message says everything wrong; errors, when present, lists each
 * problem at its field, for a form to show beside its inputs. Outside
 * production, error and stack add debugging details.
 */
export interface ApiErrorResponse {
  status: 'fail' | 'error';
  message: string;
  errors?: ApiFieldError[];
  error?: unknown;
  stack?: string;
}
