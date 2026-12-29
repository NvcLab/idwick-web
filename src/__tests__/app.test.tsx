import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import App from '@/App';
import i18n from '@/i18n';

function renderRoute(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

describe('idwick-web application', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
    document.documentElement.dir = 'ltr';
  });

  it('renders overview with interactive OIDC sandbox and zero axe violations', async () => {
    const user = userEvent.setup();
    const { container } = renderRoute('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/~18/i);
    expect(screen.getByText('Ed25519 (EdDSA)')).toBeInTheDocument();

    // Switch interactive OIDC flow tabs
    await user.click(screen.getByRole('tab', { name: /OIDC JWT & PKCE/i }));
    expect(screen.getByText(/grant_type=authorization_code/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Sessions & AAL2/i }));
    await user.click(screen.getByRole('button', { name: /Revoke session/i }));
    expect(screen.getByText(/event: session_revoked/i)).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders /integrations with SDK switcher, preset filter, and empty state', async () => {
    const user = userEvent.setup();
    renderRoute('/integrations');

    await user.click(screen.getByRole('tab', { name: /Python \(FastAPI\)/i }));
    expect(screen.getByRole('region', { name: /app\.py/i })).toHaveTextContent(/IdwickAuth/);

    await user.click(screen.getByRole('button', { name: 'Native RFC 8252' }));
    expect(screen.getByText('Immich')).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox'), 'missing-app');
    expect(screen.getByText(/No matching presets/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reset filters/i }));
    expect(screen.getByText('Grafana')).toBeInTheDocument();
  });

  it('renders /compare with honest open-source IdP matrix and zero axe violations', async () => {
    const { container } = renderRoute('/compare');
    expect(screen.getByRole('columnheader', { name: 'Keycloak' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Authentik' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Ory' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Logto' })).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders /security with cryptographic primitives and supports RU + RTL', async () => {
    const user = userEvent.setup();
    renderRoute('/security?dir=rtl');
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByText('AES-256-GCM (versioned KEK)')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'ru' }));
    expect(document.documentElement.lang).toBe('ru');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Без самописной криптографии/i,
    );
  });

  it('switches config tabs and copies snippet on /quickstart', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    renderRoute('/quickstart');

    await user.click(screen.getByRole('tab', { name: 'Caddyfile' }));
    expect(screen.getByRole('region', { name: 'Caddyfile' })).toHaveTextContent(
      /forward_auth idwick:8080/i,
    );

    await user.click(screen.getByRole('button', { name: /Copy/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('status')).toHaveTextContent(/Copied/i);
  });

  it('renders /architecture, /roadmap, and 404 for unknown routes', () => {
    const { unmount } = renderRoute('/architecture');
    expect(screen.getByText('idwick-server')).toBeInTheDocument();
    unmount();

    const { unmount: unmountRoadmap } = renderRoute('/roadmap');
    expect(screen.getByText('v0.8')).toBeInTheDocument();
    unmountRoadmap();

    renderRoute('/unknown-path');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Page not found/i);
  });
});
