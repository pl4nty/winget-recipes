export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'skate',
	},
	urls: [
		'https://github.com/charmbracelet/skate/releases/download/{github.rawTag}/skate_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/skate/releases/download/{github.rawTag}/skate_{version}_Windows_x86_64.zip',
	],
});
