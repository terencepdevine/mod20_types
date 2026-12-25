/**
 * What every list route takes beside its own filters (?type=, ?tier=, ...):
 * - search: records whose name contains it, in any case; every character
 *   matches itself (up to 100 characters)
 * - sort: one or more of the list's sort fields, comma-separated, each
 *   descending with a leading "-" ("-tier,name"). Without it the list keeps
 *   its usual order.
 * - limit: 1 to 200 records per page. Without it the list returns every
 *   record (pickers need them all), and the response has no page fields.
 * - page: from 1, only with a limit
 *
 * With a limit the response adds total, page and pages
 * (ApiPagedListResponse).
 */
export interface ListQuery<TSortField extends string = string> {
  search?: string;
  sort?: ListSort<TSortField>[];
  limit?: number;
  page?: number;
}

/** A sort field, descending with a leading "-" */
export type ListSort<TSortField extends string> = TSortField | `-${TSortField}`;

/** A list item, category or ability as a summary row shows it */
export interface ListItemRef {
  id: string;
  name: string;
}
