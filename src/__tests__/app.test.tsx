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

describe('idwick-web product site', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
    document.documentElement.dir = 'ltr';
  });

  it('renders overview with interactive OIDC sandbox, quick command copy, and zero axe violations', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    const { container } = renderRoute('/');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/~18/i);
    expect(screen.getByText('Ed25519 (EdDSA)')).toBeInTheDocument();
    expect(screen.getByText('38k+ req/s')).toBeInTheDocument();
    expect(screen.getByText('v1.0.0')).toBeInTheDocument();
    expect(screen.queryByText(/Pre-1\.0|WIP/i)).not.toBeInTheDocument();

    // Quickstart CTA points to external docs.nvclab.com (versionless latest)
    expect(screen.getByRole('link', { name: /Quick start/i })).toHaveAttribute(
      'href',
      'https://docs.nvclab.com/idwick/quickstart',
    );

    // Copy hero CLI command
    await user.click(screen.getByRole('button', { name: /Copy/i }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('status')).toHaveTextContent(/Copied/i);

    // Switch interactive OIDC flow tabs
    await user.click(screen.getByRole('tab', { name: /OIDC JWT & PKCE/i }));
    expect(screen.getByText(/grant_type=authorization_code/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Sessions & AAL2/i }));
    await user.click(screen.getByRole('button', { name: /Revoke session/i }));
    expect(screen.getByText(/event: session_revoked/i)).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders /integrations with SDK links to docs, preset filter, and empty state', async () => {
    const user = userEvent.setup();
    renderRoute('/integrations');

    expect(screen.getByText('@idwick/sdk')).toBeInTheDocument();
    expect(screen.getByText('idwick[fastapi]')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'MCP OAuth 2.1' }));
    expect(screen.getByText('MCP Server')).toBeInTheDocument();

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

  it('renders /roadmap and 404 for unknown routes', () => {
    const { unmount } = renderRoute('/roadmap');
    expect(screen.getByText('v1.0')).toBeInTheDocument();
    expect(screen.getByText('v1.0.1')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Released · v1\.0\.0/i })).toHaveAttribute(
      'href',
      'https://github.com/NvcLab/idwick/releases/tag/v1.0.0',
    );
    unmount();

    renderRoute('/unknown-path');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Page not found/i);
  });
});
