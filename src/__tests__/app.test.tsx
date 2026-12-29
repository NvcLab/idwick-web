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

  it('renders overview with runtime spec and zero axe violations', async () => {
    const { container } = renderRoute('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/~18/i);
    expect(screen.getByText('Ed25519 (EdDSA)')).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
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

  it('filters modules and shows empty state on /modules', async () => {
    const user = userEvent.setup();
    renderRoute('/modules');

    await user.click(screen.getByRole('button', { name: 'Proxy' }));
    expect(screen.getByText('Caddy / Nginx ForwardAuth')).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox'), 'does-not-exist');
    expect(screen.getByText(/No matching modules/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reset filters/i }));
    expect(screen.getByText('Passkeys (WebAuthn)')).toBeInTheDocument();
  });

  it('switches between workspace crates and security invariants on /architecture with RTL', async () => {
    const user = userEvent.setup();
    renderRoute('/architecture?dir=rtl');
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByText('idwick-server')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Security/i }));
    expect(screen.getByText(/Single-use auth codes/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'ru' }));
    expect(document.documentElement.lang).toBe('ru');
    expect(screen.getByText(/Одноразовые auth-коды/i)).toBeInTheDocument();
  });

  it('renders /roadmap and 404 for unknown routes', () => {
    const { unmount } = renderRoute('/roadmap');
    expect(screen.getByText('v0.8')).toBeInTheDocument();
    unmount();

    renderRoute('/unknown-path');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Page not found/i);
  });
});
