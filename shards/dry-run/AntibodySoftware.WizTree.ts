export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://antibody-software.com/files/wiztreeversion.php',
		regex: /\bVERSION=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://diskanalyzer.com/files/wiztree_{version|.|_}_setup.exe'],
});
