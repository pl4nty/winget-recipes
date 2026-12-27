export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'teamslop',
		repo: 'slopcode',
	},
	urls: [
		'https://github.com/teamslop/slopcode/releases/download/v{version}/slopcode-windows-x64-baseline.zip',
	],
});
