export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azizbek16l',
		repo: 'mytools-osint',
		method: 'api-latest',
		assetRegex: /^osint-windows-x64\.exe$/,
	},
});
