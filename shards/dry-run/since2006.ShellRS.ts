export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dl.shellrs.com/update/v1/stable.json',
		regex: /(\d+(?:\.\d+)+)\/ShellRS-\d+(?:\.\d+)+-windows-x86_64-setup\.exe/i,
	},
	urls: ['https://dl.shellrs.com/releases/{version}/ShellRS-{version}-windows-x86_64-setup.exe'],
});
