export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lukasbach',
		repo: 'yana',
	},
	urls: [
		'https://github.com/lukasbach/yana/releases/download/{github.rawTag}/Yana-Setup-{version}.exe',
	],
});
