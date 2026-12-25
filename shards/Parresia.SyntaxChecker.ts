export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elguala9',
		repo: 'SyntaxChecker',
	},
	urls: [
		'https://github.com/elguala9/SyntaxChecker/releases/download/v{version}/syntaxchecker-v{version}-windows-amd64.zip',
	],
});
