export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eeyzs1',
		repo: 'DevWit',
	},
	urls: [
		'https://github.com/eeyzs1/DevWit/releases/download/{github.rawTag}/DevWit.Setup.{version}.exe',
	],
});
