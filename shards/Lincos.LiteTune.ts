export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'EARTH-CODE-42',
		repo: 'LiteTune',
	},
	urls: [
		'https://github.com/EARTH-CODE-42/LiteTune/releases/download/{version}/LiteTune.exe',
	],
});
