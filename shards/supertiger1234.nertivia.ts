export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SupertigerDev',
		repo: 'nertivia-desktop-app',
	},
	urls: [
		'https://github.com/SupertigerDev/nertivia-desktop-app/releases/download/{github.rawTag}/nertivia-Setup-{version}.exe',
	],
});
