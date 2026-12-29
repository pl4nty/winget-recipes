export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Solavixa',
		repo: 'system-audio-recorder',
		method: 'api-latest',
		assetRegex: /^Solavixa_SAR_\d+(?:[._]\d+)*_Setup\.exe$/i,
	},
});
