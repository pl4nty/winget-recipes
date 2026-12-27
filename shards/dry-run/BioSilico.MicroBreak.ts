export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.spark-space.com/cgi-bin/updateinfo.cgi?program=MicroBreak&os=win32&serialno=0&major=0&minor=0&patchlevel=0',
		regex:
			/downloadlink=https:\/\/download\.microbreaksoftware\.com\/(\d+(?:\.\d+)+)\/win32\/setup_microbreak_\d+(?:_\d+)+\.exe/i,
	},
	urls: [
		'https://download.microbreaksoftware.com/{version}/win32/setup_microbreak_{version|.|_}.exe',
	],
});
