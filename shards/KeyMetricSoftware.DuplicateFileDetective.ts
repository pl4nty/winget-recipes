export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.duplicatedetective.com/content/static/releasenotes.htm',
		regex: /\s*<p>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.duplicatedetective.com/content/download/v{version}.0/dfd8-setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
