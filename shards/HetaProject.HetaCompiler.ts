export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hetalang',
		repo: 'heta-compiler',
	},
	urls: [
		'https://github.com/hetalang/heta-compiler/releases/download/v{version}/heta-compiler-windows-x64.zip',
	],
});
