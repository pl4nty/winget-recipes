export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.ideamapper.com/cgi-bin/updateinfo.cgi?program=IdeaMapperPro&os=win32&serialno=0&major=0&minor=0&patchlevel=0',
		regex:
			/downloadlink=https:\/\/download\.ideamapperpro\.com\/(\d+(?:\.\d+)+)\/windows\/setup_ideamapperpro_\d+(?:_\d+)+\.exe/i,
	},
	urls: [
		{
			url: 'https://download.ideamapperpro.com/{version}/windows/setup_ideamapperpro_{version|.|_}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
