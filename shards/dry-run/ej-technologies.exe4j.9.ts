export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.ej-technologies.com/exe4j/download',
		regex: /exe4j\/exe4j_windows-x64_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: [
		'https://download.ej-technologies.com/exe4j/exe4j_windows-x64_{version}.exe',
		'https://download.ej-technologies.com/exe4j/exe4j_windows-arm64_{version}.exe',
	],
});
