export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'srevinsaju',
		repo: 'guiscrcpy',
		method: 'api-latest',
		assetRegex: /^(?:guiscrcpy-PyQt5-x64\.exe|guiscrcpy-PyQt5-x86\.exe)$/i,
	},
});
