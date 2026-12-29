export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tran-minh-khoi',
		repo: 'SATF',
	},
	urls: [
		'https://github.com/tran-minh-khoi/SATF/releases/download/v{version}/SATF-Setup-{version}.exe',
	],
});
