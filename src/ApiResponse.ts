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

/** Log in, sign up and password changes: the user, with a login token beside it */
export interface ApiAuthResponse<TUser> extends ApiItemResponse<TUser> {
  token: string;
}

/**
 * A refused or failed request. status is 'fail' for 4xx and 'error' for
 * 5xx. Outside production, error and stack add debugging details.
 */
export interface ApiErrorResponse {
  status: 'fail' | 'error';
  message: string;
  error?: unknown;
  stack?: string;
}
