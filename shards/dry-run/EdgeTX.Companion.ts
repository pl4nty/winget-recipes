export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EdgeTX',
		repo: 'edgetx',
	},
	urls: [
		'https://github.com/EdgeTX/edgetx/releases/download/v{version}/edgetx-cpn-win64-v{version}.zip',
	],
});
