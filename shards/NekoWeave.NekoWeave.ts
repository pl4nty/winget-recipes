export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nekoweave',
		repo: 'app',
	},
	version: '{version}.0',
	urls: ['https://github.com/nekoweave/app/releases/download/{github.rawTag}/NekoWEAVE_Setup.exe'],
});
