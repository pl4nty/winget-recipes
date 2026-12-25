export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'joadoumie',
		repo: 'NBACmdPalExtension',
		tagRegex: /^NBAExtension\-v/,
		method: 'api-sort',
		assetRegex:
			/^(?:NBAExtension\-Setup\-\d+\.\d+\.\d+\.\d+\-arm64\.exe|NBAExtension\-Setup\-\d+\.\d+\.\d+\.\d+\-x64\.exe)$/i,
	},
});
