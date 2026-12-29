export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cider.sh/downloads/client',
		regex: /href="\/changelogs\/(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://cdn.cider.sh/winget/cider-v{version}-windows-x64.exe'],
});
