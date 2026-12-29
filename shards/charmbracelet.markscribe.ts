export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'markscribe',
	},
	urls: [
		'https://github.com/charmbracelet/markscribe/releases/download/v{version}/markscribe_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/markscribe/releases/download/v{version}/markscribe_{version}_Windows_x86_64.zip',
	],
});
