export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ramboxapp',
		repo: 'download',
	},
	urls: [
		'https://github.com/ramboxapp/download/releases/download/v{version}/Rambox-{version}-win-x64.exe',
	],
});
