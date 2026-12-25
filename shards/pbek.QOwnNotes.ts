export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pbek',
		repo: 'QOwnNotes',
	},
	urls: [
		{
			url: 'https://github.com/pbek/QOwnNotes/releases/download/v{version}/QOwnNotes.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
		{
			url: 'https://github.com/pbek/QOwnNotes/releases/download/v{version}/QOwnNotes.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
