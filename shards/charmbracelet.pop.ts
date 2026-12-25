export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'pop',
	},
	urls: [
		'https://github.com/charmbracelet/pop/releases/download/{github.rawTag}/pop_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/pop/releases/download/{github.rawTag}/pop_{version}_Windows_x86_64.zip',
	],
});
