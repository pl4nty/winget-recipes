export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'subhankarcoder',
		repo: 'ganymede-cli',
	},
	urls: [
		'https://github.com/subhankarcoder/ganymede-cli/releases/download/v{version}/ganymede-windows-amd64.zip',
		'https://github.com/subhankarcoder/ganymede-cli/releases/download/v{version}/ganymede-windows-arm64.zip',
	],
});
