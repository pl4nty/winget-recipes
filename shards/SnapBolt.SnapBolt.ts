export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'poron2356-a11y',
		repo: 'SnapBolt',
		method: 'api-latest',
		assetRegex: /^SnapBolt[\w.-]*Setup[\w.-]*\.exe$/i,
	},
});
