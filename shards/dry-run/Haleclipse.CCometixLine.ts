export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Haleclipse',
		repo: 'CCometixLine',
	},
	urls: [
		'https://github.com/Haleclipse/CCometixLine/releases/download/v{version}/ccline-windows-x64.zip',
	],
});
