export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.ideamapper.com/cgi-bin/updateinfo.cgi?program=IdeaMapper&os=win32&serialno=0&major=0&minor=0&patchlevel=0',
		regex:
			/downloadlink=https:\/\/download\.ideamapper\.com\/(\d+(?:\.\d+)+)\/windows\/setup_ideamapper_\d+(?:_\d+)+\.exe/i,
	},
	urls: [
		{
			url: 'https://download.ideamapper.com/{version}/windows/setup_ideamapper_{version|.|_}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
