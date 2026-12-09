import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUser } from '../../utils/session';
import '../../style/Register.css';

const ROLES = [
  {
    value: 'customer',
    title: 'I need a service',
    text: 'Find trusted professionals for your tasks.',
  },
  {
    value: 'provider',
    title: 'I provide a service',
    text: 'Offer your skills to the community.',
  },
];

const SERVICE_GROUPS = {
  home: {
    label: 'Home services',
    categories: [
      { value: 'plumbing', label: 'Plumbing' },
      { value: 'electrical', label: 'Electrical' },
      { value: 'carpentry', label: 'Carpentry' },
      { value: 'painting', label: 'Painting' },
    ],
  },
  it: {
    label: 'Digital and IT services',
    categories: [
      { value: 'web', label: 'Web development' },
      { value: 'design', label: 'Graphic design' },
      { value: 'repair', label: 'Phone and computer repair' },
    ],
  },
};
    

function Field({ id, label, hint, children }) {
  return (
    <div className="register-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && (
        <p className="register-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [serviceGroup, setServiceGroup] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState(null);

  const isProvider = role === 'provider';
  const categories = SERVICE_GROUPS[serviceGroup]?.categories ?? [];
  const roleMissing = status?.type === 'error' && !role;

  const handleRoleChange = (value) => {
    setRole(value);
    setStatus(null);
  };

  const handleGroupChange = (value) => {
    setServiceGroup(value);
    setCategory(''); 
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!role) {
    setStatus({ type: 'error', message: 'Please select an account type first.' });
    return;
  }

  const payload = {
    fullName,
    email,
    phone,
    password,
    role,
    ...(role === 'provider' && { serviceGroup, category }),
  };

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      setStatus({ type: 'error', message: data.message || 'Registration failed.' });
      return;
    }

    saveUser({
      id: data.userId,
      fullName,
      email,
      phone,
      role,
      ...(role === 'provider' && { serviceGroup, category }),
    });

    navigate(role === 'provider' ? '/provider-dashboard' : '/customer-dashboard');
  } catch {
    setStatus({ type: 'error', message: 'Could not connect to server.' });
  }
};

  return (
    <div className="register">
      <aside className="register-aside">
        <div>
          <p className="register-wordmark" lang="ne">काम खोज</p>
          <p className="register-latin">Kaam Khoj</p>
        </div>

        <p className="register-intro">
          Find trusted professionals for your tasks, or offer your skills to the community.
        </p>

        <div
          className="register-roles"
          role="radiogroup"
          aria-label="Account type"
          data-invalid={roleMissing}
        >
          {ROLES.map((r) => (
            <label
              key={r.value}
              className="register-role"
              data-checked={role === r.value}
            >
              <input
                type="radio"
                name="role"
                value={r.value}
                checked={role === r.value}
                onChange={() => handleRoleChange(r.value)}
              />
              <span className="register-role-title">{r.title}</span>
              <span className="register-role-text">{r.text}</span>
            </label>
          ))}
        </div>
      </aside>

      <main className="register-main">
        <div className="register-form-wrap">
          <h1 className="register-title">Create your account</h1>

          <form onSubmit={handleSubmit}>
            <Field id="reg-name" label="Full name">
              <input
                id="reg-name"
                className="register-input"
                type="text"
                autoComplete="name"
                placeholder="e.g. Alex Chaudhary"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </Field>

            <Field id="reg-email" label="Email address">
              <input
                id="reg-email"
                className="register-input"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>

            <Field id="reg-phone" label="Phone number" hint="10-digit mobile number, like 98XXXXXXXX.">
              <input
                id="reg-phone"
                className="register-input"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                pattern="9[678][0-9]{8}"
                title="Enter a 10-digit mobile number starting with 96, 97 or 98."
                aria-describedby="reg-phone-hint"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </Field>

            <Field id="reg-password" label="Password" hint="At least 8 characters.">
              <input
                id="reg-password"
                className="register-input"
                type="password"
                autoComplete="new-password"
                aria-describedby="reg-password-hint"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </Field>

            <div className="register-provider" data-open={isProvider}>
              <div className="register-provider-inner">
                <div
                  className="register-provider-body"
                  role="group"
                  aria-labelledby="reg-provider-heading"
                >
                  <h2 className="register-provider-heading" id="reg-provider-heading">
                    About your service
                  </h2>

                  <Field id="reg-group" label="Service group">
                    <select
                      id="reg-group"
                      className="register-input"
                      value={serviceGroup}
                      onChange={(e) => handleGroupChange(e.target.value)}
                      required={isProvider}
                      disabled={!isProvider}
                    >
                      <option value="">Choose a group</option>
                      {Object.entries(SERVICE_GROUPS).map(([value, g]) => (
                        <option key={value} value={value}>{g.label}</option>
                      ))}
                    </select>
                  </Field>

                  <Field id="reg-category" label="Category">
                    <select
                      id="reg-category"
                      className="register-input"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required={isProvider}
                      disabled={!isProvider || !serviceGroup}
                    >
                      <option value="">
                        {serviceGroup ? 'Choose a category' : 'Choose a group first'}
                      </option>
                      {categories.map((c) => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>
            </div>

            {status && (
              <p
                className="register-status"
                data-type={status.type}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.message}
              </p>
            )}

            <button type="submit" className="register-submit">
              Create account
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}