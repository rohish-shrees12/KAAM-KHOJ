const STATUS_LABELS = {
  pending: 'Pending',
  accepted: 'Accepted',
  declined: 'Declined',
};

export default function BookingTable({ bookings, partyLabel, emptyTitle, emptyText, renderActions }) {
  if (bookings.length === 0) {
    return (
      <div className="dash-empty">
        <p className="dash-empty-title">{emptyTitle}</p>
        <p className="dash-empty-text">{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="dash-table-wrap">
      <table className="dash-table">
        <thead>
          <tr>
            <th scope="col">{partyLabel}</th>
            <th scope="col">Service</th>
            <th scope="col">Requested</th>
            <th scope="col">Status</th>
            {renderActions && <th scope="col">Action</th>}
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.party}</td>
              <td>{b.service}</td>
              <td>{b.requested}</td>
              <td>{STATUS_LABELS[b.status]}</td>
              {renderActions && <td>{renderActions(b)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
