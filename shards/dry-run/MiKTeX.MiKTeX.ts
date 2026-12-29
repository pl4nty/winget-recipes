export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://miktex.org/download',
		regex: /windows-x64\/basic-miktex-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: [
		'https://miktex.org/download/ctan/systems/win32/miktex/setup/windows-x64/basic-miktex-{version}-x64.exe',
	],
});
