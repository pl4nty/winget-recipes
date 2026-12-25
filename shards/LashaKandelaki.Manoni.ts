export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kandelucky',
		repo: 'Manoni',
	},
	urls: [
		'https://github.com/kandelucky/Manoni/releases/download/{github.rawTag}/Manoni-{version}-Setup.exe',
	],
});
