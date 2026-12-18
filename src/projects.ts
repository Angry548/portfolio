const account = 'https://github.com/Angry548';
export const github = account;
export const linkedin = 'https://www.linkedin.com/in/jose-angel-mate-carias-602689430/';

export const projects = [
  { name: 'ConnectaOficios Mobile', repo: 'connectaoficios-app-mobile', stack: ['React Native', 'Expo', 'REST', 'Jest'], glyph: '▯', category: 'mobile' },
  { name: 'ConnectaOficios Portal Web', repo: 'connectaoficios-portal-web', stack: ['React', 'Vite', 'REST', 'Playwright'], glyph: '▤', category: 'web' },
  { name: 'CSV Reader', repo: 'csv-reader-speed-makefun-20261121', stack: ['Node.js', 'JavaScript', 'TypeScript'], glyph: '≡', category: 'tool' },
  { name: 'NETPULSE', repo: 'netpulse', stack: ['Java', 'Spring Boot', 'Thymeleaf', 'SQL Server'], glyph: '⌁', category: 'web' },
  { name: 'ConnectaOficios API .NET', repo: 'connectaoficios-api-dotnet', stack: ['.NET 8', 'C#', 'SQL Server'], glyph: '{ }', category: 'api' },
  { name: 'ConnectaOficios API Java', repo: 'connectaoficios-api-java', stack: ['Java 21', 'Spring Boot', 'MySQL'], glyph: '{ }', category: 'api' },
] as const;

export const contributions = [
  account + '/connectaoficios-app-mobile/commit/25aa7b29a2ebad17e6a1248f3ccbd39c44ba85ec',
  account + '/connectaoficios-app-mobile/commit/c97d4422a5192e46f4ebdb4d8a59cf17c485ab14',
] as const;
