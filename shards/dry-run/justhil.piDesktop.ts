export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'justhil',
		repo: 'pi-app',
	},
	urls: [
		'https://github.com/justhil/pi-app/releases/download/{github.rawTag}/pi-Desktop-Setup-{version}-x64.exe',
	],
});
