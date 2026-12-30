export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ht7850142',
		repo: 'DeskStickyNotes',
	},
	urls: [
		'https://github.com/ht7850142/DeskStickyNotes/releases/download/v{version}/DeskStickyNotes-portable-{version}-win-x64-runtime.zip',
	],
});
