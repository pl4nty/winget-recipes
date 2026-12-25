export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MiniZinc',
		repo: 'MiniZincIDE',
	},
	urls: [
		'https://github.com/MiniZinc/MiniZincIDE/releases/download/{version}/MiniZincIDE-{version}-x86_64-windows-setup.exe',
	],
});
