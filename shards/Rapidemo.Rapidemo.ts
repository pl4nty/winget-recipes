export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rapidemo',
		repo: 'releases',
		method: 'api-latest',
	},
	urls: [
		'https://github.com/Rapidemo/releases/releases/download/v{version}/Rapidemo-{version}-Setup.exe',
	],
});
