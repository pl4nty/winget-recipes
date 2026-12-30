export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://radiosky.com/spec/spectrographnews.txt',
		regex: /\/Spectrograph_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://radiosky.com/spec/Spectrograph_{version}.exe'],
});
