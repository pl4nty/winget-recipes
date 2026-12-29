export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martinrotter',
		repo: 'rssguard',
		method: 'api-latest',
		assetRegex: /^rssguard-\d+(?:[._]\d+)*-[0-9a-f]+-win10\.exe$/i,
	},
});
