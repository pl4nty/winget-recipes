export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spieglt',
		repo: 'FlyingCarpet',
		method: 'api-sort',
		assetRegex: /^FlyingCarpet_[\d.]+_x64_en-US\.msi$/i,
	},
});
