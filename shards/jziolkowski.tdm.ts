export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jziolkowski',
		repo: 'tdm',
	},
	urls: [
		'https://github.com/jziolkowski/tdm/releases/download/{github.rawTag}/tdmgr_{version}.exe',
	],
});
