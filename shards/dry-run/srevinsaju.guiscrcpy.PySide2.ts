export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'srevinsaju',
		repo: 'guiscrcpy',
		method: 'api-latest',
		assetRegex: /^(?:guiscrcpy-PySide2-x64\.exe|guiscrcpy-PySide2-x86\.exe)$/i,
	},
});
