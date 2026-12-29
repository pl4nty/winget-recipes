export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jmmgc.com',
		regex: /-paket-v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.jmmgc.com/downloads/Text_File_Editor_Standalone.exe',
		'https://www.jmmgc.com/downloads/Text_File_Editor_Standalone_ARM64.exe',
	],
	replace: true,
});
