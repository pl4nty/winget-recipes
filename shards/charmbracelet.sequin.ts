export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'sequin',
	},
	urls: [
		'https://github.com/charmbracelet/sequin/releases/download/{github.rawTag}/sequin_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/sequin/releases/download/{github.rawTag}/sequin_{version}_Windows_x86_64.zip',
	],
});
