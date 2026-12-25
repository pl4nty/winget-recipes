export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'issinoho',
		repo: 'tvdinner',
	},
	urls: [
		'https://github.com/issinoho/tvdinner/releases/download/{github.rawTag}/tvdinner-setup-{version}.exe',
	],
});
