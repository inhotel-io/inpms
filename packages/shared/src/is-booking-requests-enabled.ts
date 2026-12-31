// Modified by inHotel Sàrl for inPMS; see NOTICE for upstream provenance.
/** True when the optional `@inhotel-io/booking-requests` module should load. */
export function isBookingRequestsEnabled(): boolean {
  return process.env['HAIP_BOOKING_REQUESTS'] === 'true';
}
