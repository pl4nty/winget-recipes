export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'freeze',
	},
	urls: [
		'https://github.com/charmbracelet/freeze/releases/download/v{version}/freeze_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/freeze/releases/download/v{version}/freeze_{version}_Windows_x86_64.zip',
	],
});
