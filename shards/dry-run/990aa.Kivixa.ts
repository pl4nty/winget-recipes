export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '990aa',
		repo: 'Kivixa',
		method: 'api-latest',
		assetRegex: /^Kivixa-Setup-\d+(?:\.\d+)+\.exe$/i,
	},
});
