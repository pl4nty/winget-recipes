export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.elster.de/eportal/infoseite/download_elsterauthenticator',
		regex: /ElsterAuthenticator_windows_(?<a>\d+)_(?<b>\d+)_(?<c>\d+)_x64\.exe/i,
	},
	version: '{captures.a}.{captures.b}.{captures.c}',
	urls: [
		{
			url: 'https://download.elster.de/download/authenticator/ElsterAuthenticator_windows_{captures.a}_{captures.b}_{captures.c}_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
