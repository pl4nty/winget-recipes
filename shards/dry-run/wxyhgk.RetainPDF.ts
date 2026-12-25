export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wxyhgk',
		repo: 'retain-pdf',
	},
	urls: [
		'https://github.com/wxyhgk/retain-pdf/releases/download/v{version}/RetainPDF-Windows-{version}-Setup.exe',
	],
});
