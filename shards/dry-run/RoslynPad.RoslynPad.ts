export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roslynpad',
		repo: 'roslynpad',
	},
	urls: [
		'https://github.com/roslynpad/roslynpad/releases/download/{version}/RoslynPad-windows-x64.zip',
		'https://github.com/roslynpad/roslynpad/releases/download/{version}/RoslynPad-windows-arm64.zip',
	],
});
