import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { contributions, projects } from './projects';

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe('portfolio', () => {
  it('features Mobile within ConnectaOficios and leads the other projects with the CSV reader', () => {
    render(<App />);
    const projectsSection = screen.getByRole('region', { name: 'Proyectos destacados' });
    expect(projectsSection.querySelector('.ecosystem h4')?.textContent).toBe('ConnectaOficios Mobile');
    expect(projectsSection.querySelector('.secondary-projects h4')?.textContent).toBe('CSV Reader');
    expect(document.querySelector('a.hero-evidence')?.getAttribute('href')).toBe('#contributions');
  });

  it('localizes the portrait alternative and keeps initials if loading fails', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('img', { name: 'Retrato de Jose Angel Mate Carias' })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }));
    const image = screen.getByRole('img', { name: 'Portrait of Jose Angel Mate Carias' });
    fireEvent.error(image);
    expect(screen.queryByRole('img')).toBeNull();
    expect(document.querySelector('.portrait-fallback')?.textContent).toBe('JA.');
  });

  it('provides a mailto link and confirms successful clipboard writes', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('link', { name: 'Enviar correo' }).getAttribute('href')).toBe('mailto:angelmate827@gmail.com');
    await user.click(screen.getByRole('button', { name: 'Copiar correo' }));
    expect(await navigator.clipboard.readText()).toBe('angelmate827@gmail.com');
    expect(screen.getByRole('status').textContent).toBe('Correo copiado');
  });

  it('translates the full interface and persists the selected language', async () => {
    const user = userEvent.setup();
    const view = render(<App />);
    await user.click(screen.getByRole('button', { name: 'Cambiar idioma a inglés' }));
    expect(document.documentElement.lang).toBe('en');
    for (const name of ['About me', 'Technical toolkit', 'Selected projects', 'Verified contributions', 'Experience and education', 'Public résumé editions', 'Let’s talk about your project']) {
      expect(screen.getByRole('heading', { name })).toBeTruthy();
    }
    expect(document.querySelectorAll('#projects article')).toHaveLength(6);
    view.unmount();
    render(<App />);
    expect(screen.getByRole('button', { name: 'Switch language to Spanish' })).toBeTruthy();
  });

  it('supports keyboard focus and persists the color theme', async () => {
    const user = userEvent.setup();
    const view = render(<App />);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Saltar al contenido' }));
    const toggle = screen.getByRole('button', { name: 'Cambiar tema' });
    toggle.focus();
    await user.keyboard('{Enter}');
    expect(document.documentElement.dataset.theme).toBe('light');
    view.unmount();
    render(<App />);
    expect(screen.getByRole('button', { pressed: true })).toBeTruthy();
  });

  it('provides all project links and evidence without advertising unavailable downloads', () => {
    render(<App />);
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a')];
    for (const project of projects) {
      expect(links.some((link) => link.href === 'https://github.com/Angry548/' + project.repo)).toBe(true);
    }
    for (const url of contributions) {
      expect(links.some((link) => link.href === url)).toBe(true);
    }
    for (const link of links.filter((item) => item.hash && item.getAttribute('href')?.startsWith('#'))) {
      expect(document.getElementById(link.hash.slice(1))).toBeTruthy();
    }
    expect(links.filter((link) => link.hasAttribute('download'))).toHaveLength(0);
    expect(screen.queryByRole('button', { name: /descargar cv/i })).toBeNull();
  });
});
