export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.kde.org/stable/haruna/?C=N;O=D',
		regex: /"><a\s*href="(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.kde.org/stable/haruna/{version}/haruna-{version}-windows-mingw-x86_64.exe',
	],
});
