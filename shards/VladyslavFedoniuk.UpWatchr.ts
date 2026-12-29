export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://apps.microsoft.com/detail/xp99vx619ks2sh?referrer=appbadge&mode=full&cid=upwatchr-home-download&hl=en-US',
		regex: /releases\/UpWatchr-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://upwatchr.io/releases/UpWatchr-Setup-{version}.exe'],
});
