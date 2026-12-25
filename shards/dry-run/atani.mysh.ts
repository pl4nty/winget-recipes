export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atani',
		repo: 'mysh',
	},
	urls: [
		'https://github.com/atani/mysh/releases/download/v{version}/mysh-windows-x64.msi',
		'https://github.com/atani/mysh/releases/download/v{version}/mysh-windows-arm64.msi',
	],
});
