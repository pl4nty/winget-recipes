export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'casablanque-code',
		repo: 'cfzt',
	},
	urls: [
		'https://github.com/casablanque-code/cfzt/releases/download/{github.rawTag}/zt-windows-amd64.exe',
	],
});
