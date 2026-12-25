export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mirillis.com/download-splash-free-hd-video-player',
		regex: /files\/splash_(\d+(?:_\d+)+)_setup\.exe/i,
	},
	version: '{version|_|.}',
	urls: ['https://download.mirillis.com/files/splash_{version}_setup.exe'],
});
