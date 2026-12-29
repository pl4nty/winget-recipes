export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rapidemo',
		repo: 'releases',
	},
	urls: [
		'https://github.com/Rapidemo/releases/releases/download/v{version}/Rapidemo-{version}-Setup.exe',
	],
});
