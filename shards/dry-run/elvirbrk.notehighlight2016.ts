export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elvirbrk',
		repo: 'NoteHighlight2016',
	},
	urls: [
		'https://github.com/elvirbrk/NoteHighlight2016/releases/download/v{version}/NoteHighlight2016x86.msi',
		'https://github.com/elvirbrk/NoteHighlight2016/releases/download/v{version}/NoteHighlight2016.msi',
	],
});
