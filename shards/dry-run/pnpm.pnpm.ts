export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pnpm',
		repo: 'pnpm',
	},
	urls: [
		'https://github.com/pnpm/pnpm/releases/download/v{version}/pnpm-win32-x64.zip',
		'https://github.com/pnpm/pnpm/releases/download/v{version}/pnpm-win32-arm64.zip',
	],
});
