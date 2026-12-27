export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.spark-space.com/cgi-bin/updateinfo.cgi?program=EssayWriter&os=win32&serialno=0&major=0&minor=0&patchlevel=0',
		regex:
			/downloadlink=https:\/\/download\.fasteressays\.com\/(\d+(?:\.\d+)+)\/windows\/setup_essaywriter_\d+(?:_\d+)+\.exe/i,
	},
	urls: [
		{
			url: 'https://download.fasteressays.com/{version}/windows/setup_essaywriter_{version|.|_}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
