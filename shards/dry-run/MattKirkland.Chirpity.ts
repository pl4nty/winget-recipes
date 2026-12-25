export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mattk70',
		repo: 'Chirpity-Electron',
	},
	urls: [
		'https://github.com/Mattk70/Chirpity-Electron/releases/download/v{version}/Chirpity-Setup-{version}.exe',
	],
});
