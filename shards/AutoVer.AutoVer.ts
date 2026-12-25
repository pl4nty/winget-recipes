export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hunterbeanland',
		repo: 'AutoVer',
	},
	urls: [
		'https://github.com/hunterbeanland/AutoVer/releases/download/{github.rawTag}/AutoVer-setup{version|.|}.exe',
	],
});
