export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'henrypp',
		repo: 'freeshooter',
		method: 'api-list',
		tagRegex: /^v?\./,
		assetRegex: /-setup\.exe$/i,
	},
});
