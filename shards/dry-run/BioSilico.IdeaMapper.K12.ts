export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.ideamapper.com/cgi-bin/updateinfo.cgi?program=IdeaMapperK12&os=win32&serialno=0&major=0&minor=0&patchlevel=0',
		regex:
			/downloadlink=https:\/\/download\.ideamapperk12\.com\/(\d+(?:\.\d+)+)\/windows\/setup_ideamapperk12_\d+(?:_\d+)+\.exe/i,
	},
	urls: [
		{
			url: 'https://download.ideamapperk12.com/{version}/windows/setup_ideamapperk12_{version|.|_}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
