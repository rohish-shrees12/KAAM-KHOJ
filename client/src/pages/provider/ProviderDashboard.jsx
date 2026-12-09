import { useState } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import BookingTable from '../../components/BookingTable';
import { getGroupLabel, getCategoryLabel } from '../../data/serviceGroups';
import { BOOKINGS } from '../../data/placeholders';
import { getUser } from '../../utils/session';
import '../../style/Dashboard.css';

export default function ProviderDashboard() {
  const user = getUser();
  const [bookings, setBookings] = useState(BOOKINGS);

  const pending = bookings.filter((b) => b.status === 'pending');
  const accepted = bookings.filter((b) => b.status === 'accepted');

  const updateStatus = (id, status) => {
    setBookings((current) => current.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const renderActions = (b) => (
    <div className="dash-actions">
      <button
        type="button"
        className="dash-button dash-button-primary"
        aria-label={`Accept request from ${b.party}`}
        onClick={() => updateStatus(b.id, 'accepted')}
      >
        Accept
      </button>
      <button
        type="button"
        className="dash-button dash-button-secondary"
        aria-label={`Decline request from ${b.party}`}
        onClick={() => updateStatus(b.id, 'declined')}
      >
        Decline
      </button>
    </div>
  );

  return (
    <div className="dash">
      <DashboardHeader user={user} roleLabel="Service Provider" />

      <div className="dash-body">
        <div className="dash-main">
          <section className="dash-panel" aria-labelledby="requests-heading">
            <h2 className="dash-heading" id="requests-heading">Booking requests</h2>
            <BookingTable
              bookings={pending}
              partyLabel="Customer"
              emptyTitle="No requests yet"
              emptyText="When a customer requests you, it will appear here for you to accept or decline."
              renderActions={renderActions}
            />
          </section>

          <section className="dash-panel" aria-labelledby="jobs-heading">
            <h2 className="dash-heading" id="jobs-heading">Accepted jobs</h2>
            <BookingTable
              bookings={accepted}
              partyLabel="Customer"
              emptyTitle="No accepted jobs"
              emptyText="Jobs you accept will be listed here."
            />
          </section>
        </div>

        <aside className="dash-panel" aria-labelledby="service-heading">
          <h2 className="dash-heading" id="service-heading">Your service</h2>
          <dl className="dash-details">
            <dt>Service group</dt>
            <dd>{getGroupLabel(user.serviceGroup) || 'Not set'}</dd>
            <dt>Category</dt>
            <dd>{getCategoryLabel(user.category) || 'Not set'}</dd>
            <dt>Email</dt>
            <dd>{user.email}</dd>
            <dt>Phone</dt>
            <dd>{user.phone}</dd>
          </dl>
        </aside>
      </div>
    </div>
  );
}