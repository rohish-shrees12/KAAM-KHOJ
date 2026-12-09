import { useState } from 'react';
import DashboardHeader from '../../components/DashboardHeader';
import BookingTable from '../../components/BookingTable';
import { SERVICE_GROUPS, getCategoryLabel } from '../../data/serviceGroups';
import { PROVIDERS, BOOKINGS } from '../../data/placeholders';
import { getUser } from '../../utils/session';
import '../../style/Dashboard.css';

export default function CustomerDashboard() {
  const user = getUser();

  const [group, setGroup] = useState('');
  const [category, setCategory] = useState('');
  const [searchedCategory, setSearchedCategory] = useState('');
  const [bookings, setBookings] = useState(BOOKINGS);

  const categories = SERVICE_GROUPS[group]?.categories ?? [];
  const results = PROVIDERS.filter((p) => p.category === searchedCategory);

  const handleGroupChange = (value) => {
    setGroup(value);
    setCategory('');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchedCategory(category);
  };

  const hasRequested = (provider) =>
    bookings.some((b) => b.partyId === provider.id && b.status === 'pending');

  const handleRequest = (provider) => {
    setBookings((current) => [
      ...current,
      {
        id: Date.now(),
        partyId: provider.id,
        party: provider.fullName,
        service: getCategoryLabel(provider.category),
        requested: new Date().toLocaleDateString(),
        status: 'pending',
      },
    ]);
  };

  return (
    <div className="dash">
      <DashboardHeader user={user} roleLabel="Service Finder (Customer)" />

      <div className="dash-body">
        <div className="dash-main">
          <section className="dash-panel" aria-labelledby="find-heading">
            <h2 className="dash-heading" id="find-heading">Find a provider</h2>

            <form className="dash-search" onSubmit={handleSearch}>
              <div className="dash-field">
                <label htmlFor="search-group">Service group</label>
                <select
                  id="search-group"
                  className="dash-input"
                  value={group}
                  onChange={(e) => handleGroupChange(e.target.value)}
                  required
                >
                  <option value="">Choose a group</option>
                  {Object.entries(SERVICE_GROUPS).map(([value, g]) => (
                    <option key={value} value={value}>{g.label}</option>
                  ))}
                </select>
              </div>

              <div className="dash-field">
                <label htmlFor="search-category">Category</label>
                <select
                  id="search-category"
                  className="dash-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  disabled={!group}
                >
                  <option value="">{group ? 'Choose a category' : 'Choose a group first'}</option>
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              <button type="submit" className="dash-button dash-button-primary">
                Search providers
              </button>
            </form>

            <div className="dash-results" aria-live="polite">
              {searchedCategory && results.length === 0 && (
                <div className="dash-empty">
                  <p className="dash-empty-title">
                    No providers in {getCategoryLabel(searchedCategory)} yet
                  </p>
                  <p className="dash-empty-text">Try another category or check back later.</p>
                </div>
              )}

              {results.length > 0 && (
                <ul className="dash-list">
                  {results.map((p) => (
                    <li key={p.id} className="dash-list-item">
                      <div>
                        <p className="dash-list-name">{p.fullName}</p>
                        <p className="dash-list-meta">
                          {getCategoryLabel(p.category)}, {p.phone}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="dash-button dash-button-primary"
                        onClick={() => handleRequest(p)}
                        disabled={hasRequested(p)}
                      >
                        {hasRequested(p) ? 'Requested' : 'Request booking'}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="dash-panel" aria-labelledby="bookings-heading">
            <h2 className="dash-heading" id="bookings-heading">Your bookings</h2>
            <BookingTable
              bookings={bookings}
              partyLabel="Provider"
              emptyTitle="You have no bookings"
              emptyText="Search for a provider above and request a booking."
            />
          </section>
        </div>

        <aside className="dash-panel" aria-labelledby="account-heading">
          <h2 className="dash-heading" id="account-heading">Your account</h2>
          <dl className="dash-details">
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