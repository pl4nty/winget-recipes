export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mp3tag.de/en/changelog.html',
		regex: /:\s*VERSION\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.mp3tag.de/mp3tag-v{version}-setup.exe',
		'https://download.mp3tag.de/mp3tag-v{version}-x64-setup.exe',
	],
});
