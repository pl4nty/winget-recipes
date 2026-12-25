export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sagami121',
		repo: 'DotVis',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/sagami121/DotVis/releases/download/{github.rawTag}/DotVis_{github.rawTag}_x64_ja-JP.msi',
	],
});
