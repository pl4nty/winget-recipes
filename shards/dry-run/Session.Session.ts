export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'session-foundation',
		repo: 'session-desktop',
	},
	urls: [
		'https://github.com/session-foundation/session-desktop/releases/download/v{version}/session-desktop-win-x64-{version}.exe',
	],
});
