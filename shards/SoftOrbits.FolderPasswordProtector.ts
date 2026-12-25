export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/folder-password-protector/',
		regex: /so-req-lbl'>Version<\/div><b>(\d+(?:\.\d+)+)<\/b>/i,
	},
	urls: [
		{
			url: 'https://download.softorbits.com/filesNew/v/{version}/FolderPasswordProtectorSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
