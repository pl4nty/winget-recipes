export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'snapgrid',
	},
	urls: [
		'https://github.com/RakTikoo/snapgrid/releases/download/v{version}/snapgrid.exe',
	],
});
