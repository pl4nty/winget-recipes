export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VE3NEA',
		repo: 'SkyRoof',
		tagRegex: /^v?\./,
		method: 'api-sort',
		assetRegex: /^(?:SkyRoofSetup\-v\.\d+\.\d+\.zip)$/i,
	},
});
