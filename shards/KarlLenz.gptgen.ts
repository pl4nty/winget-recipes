export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xorangekiller',
		repo: 'gptgen',
	},
	urls: [
		'https://github.com/xorangekiller/gptgen/releases/download/{github.rawTag}/gptgen-{version}.zip',
	],
});
