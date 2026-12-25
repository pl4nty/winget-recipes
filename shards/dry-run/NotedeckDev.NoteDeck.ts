export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'notedeck-dev',
		repo: 'notedeck',
	},
	urls: [
		'https://github.com/notedeck-dev/notedeck/releases/download/v{version}/NoteDeck-{version}-windows-x64-setup.exe',
	],
});
