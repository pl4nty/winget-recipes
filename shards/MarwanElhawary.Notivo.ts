export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Melhawary21',
		repo: 'molahazati',
	},
	urls: [
		'https://github.com/Melhawary21/molahazati/releases/download/v{version}/StickyNotes-Setup-{version}-x64.exe',
		'https://github.com/Melhawary21/molahazati/releases/download/v{version}/StickyNotes-Setup-{version}-arm64.exe',
		'https://github.com/Melhawary21/molahazati/releases/download/v{version}/StickyNotes-Setup-{version}-x86.exe',
	],
});
