export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timokoessler',
		repo: '2FAGuard',
	},
	urls: [
		'https://github.com/timokoessler/2FAGuard/releases/download/v{version}/2FAGuard-Installer-{version}.exe',
		'https://github.com/timokoessler/2FAGuard/releases/download/v{version}/2FAGuard-Portable-{version}.zip',
	],
});
