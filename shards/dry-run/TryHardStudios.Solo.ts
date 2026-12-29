export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://soloterm.com/download',
		regex: /Solo_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://releases.soloterm.com/windows/x86_64/Solo_{version}_x64-setup.exe'],
});
