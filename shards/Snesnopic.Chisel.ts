export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snesnopic',
		repo: 'chisel',
	},
	urls: [
		'https://github.com/Snesnopic/chisel/releases/download/v{version}/chsl-windows-x64.zip',
		'https://github.com/Snesnopic/chisel/releases/download/v{version}/chsl-windows-arm64.zip',
		'https://github.com/Snesnopic/chisel/releases/download/v{version}/chsl-windows-x86.zip',
	],
});
