export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gram-editor.com/',
		regex: /release-(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://codeberg.org/GramEditor/gram/releases/download/{version}/Gram-x86_64.exe'],
});
