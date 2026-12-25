export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'silentsilo',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/silentsilo/desktop/releases/download/{github.rawTag}/SilentSilo_{version}_x64-setup.exe',
	],
});
