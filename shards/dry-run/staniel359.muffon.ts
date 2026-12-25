export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'staniel359',
		repo: 'muffon',
	},
	urls: [
		'https://github.com/staniel359/muffon/releases/download/v{version}/muffon-{version}-win-x64.exe',
	],
});
