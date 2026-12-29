export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fxd-gif',
		repo: 'vibedesk',
	},
	urls: [
		'https://github.com/fxd-gif/vibedesk/releases/download/v{version}/VibeDesk-Setup-{version}.exe',
	],
});
