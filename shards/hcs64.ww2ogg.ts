export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hcs64',
		repo: 'ww2ogg',
	},
	urls: [
		'https://github.com/hcs64/ww2ogg/releases/download/{github.rawTag}/ww2ogg{version|.|}.zip',
	],
});
