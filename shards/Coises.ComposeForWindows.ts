export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Coises',
		repo: 'Compose-for-Windows',
	},
	urls: [
		'https://github.com/Coises/Compose-for-Windows/releases/download/{github.rawTag}/Compose-for-Windows-{version}-setup.exe',
	],
});
