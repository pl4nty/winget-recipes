export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.logi.com/api/v2/help_center/en-us/articles/11754226373015.json',
		regex: /Software Version: <\/span><\/b>(?<version>\d+(?:\.\d+)+)<\/li>/i,
	},
	urls: [
		{
			url: 'https://download01.logi.com/web/ftp/pub/techsupport/mouse/SetPoint{version}_64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://support.logi.com/hc/en-us/articles/11754226373015',
	},
});
