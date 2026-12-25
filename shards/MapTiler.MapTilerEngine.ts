export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.maptiler.com/engine/download/',
		regex: /engineVersion\\?"\s*:\s*\\?"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://maptiler.download/engine/maptiler-engine-{version}-app-win-x64-setup.exe'],
});
