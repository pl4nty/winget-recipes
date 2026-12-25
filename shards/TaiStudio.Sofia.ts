export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TaiStudio',
		repo: 'Sofia',
	},
	urls: [
		'https://github.com/TaiStudio/Sofia/releases/download/{github.rawTag}/Sofia.Setup.{version}.exe',
	],
});
