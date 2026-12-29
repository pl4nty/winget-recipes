export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itsdestin',
		repo: 'youcoded',
	},
	urls: [
		'https://github.com/itsdestin/youcoded/releases/download/v{version}/YouCoded-Installer-{version}.exe',
	],
});
