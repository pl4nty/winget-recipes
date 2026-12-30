export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'miangee21',
		repo: 'Msgify-Lite',
		method: 'api-latest',
		assetRegex: /^Msgify_[\d.]+_x64_en-US\.msi$/,
	},
});
