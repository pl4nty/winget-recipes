export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://palshell.com/download',
		regex: /Palshell_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://updates.palshell.com/releases/{version}/Palshell_{version}_x64-setup.exe'],
});
