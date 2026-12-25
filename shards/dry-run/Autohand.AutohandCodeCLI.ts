export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'autohandai',
		repo: 'code-cli',
	},
	urls: [
		'https://github.com/autohandai/code-cli/releases/download/v{version}/autohand-windows-x64.zip',
	],
});
