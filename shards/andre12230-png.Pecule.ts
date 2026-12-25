export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andre12230-png',
		repo: 'Pecule',
	},
	urls: [
		'https://github.com/andre12230-png/Pecule/releases/download/{github.rawTag}/Pecule-{version}-win64.zip',
	],
});
