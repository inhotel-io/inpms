// Modified by inHotel Sàrl for inPMS; see NOTICE for upstream provenance.
/**
 * Canonical definition lives in `@inhotel-io/shared` so core modules that
 * need this trivial flag check (e.g. `apps/api`'s `DatabaseModule`) can
 * import it without pulling in this package's full compiled bundle.
 */
export { isBookingRequestsEnabled } from '@inhotel-io/shared';
