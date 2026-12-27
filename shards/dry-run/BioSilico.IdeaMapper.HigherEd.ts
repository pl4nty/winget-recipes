export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.ideamapper.com/cgi-bin/updateinfo.cgi?program=IdeaMapperHigherEd&os=win32&serialno=0&major=0&minor=0&patchlevel=0',
		regex:
			/downloadlink=https:\/\/download\.ideamapperhighered\.com\/(\d+(?:\.\d+)+)\/windows\/setup_ideamapperhighered_\d+(?:_\d+)+\.exe/i,
	},
	urls: [
		{
			url: 'https://download.ideamapperhighered.com/{version}/windows/setup_ideamapperhighered_{version|.|_}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
