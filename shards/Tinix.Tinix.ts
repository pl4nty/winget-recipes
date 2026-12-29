export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://tinix.tech',
		regex: /-scale=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://tinixreleases.blob.core.windows.net/releases/TINIX_setup_v{version}.0.exe'],
});
