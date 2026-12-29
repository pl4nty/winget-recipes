export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'markdown-office',
		repo: 'mdoffice',
	},
	urls: [
		'https://github.com/markdown-office/mdoffice/releases/download/v{version}/mdoffice-{version}-windows-x64.exe',
	],
});
