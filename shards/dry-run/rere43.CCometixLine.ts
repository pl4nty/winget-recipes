export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rere43',
		repo: 'CCometixLine',
	},
	urls: [
		'https://github.com/rere43/CCometixLine/releases/download/v{version}/ccline-windows-x64.zip',
	],
});
