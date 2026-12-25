export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cordx56',
		repo: 'rustowl',
	},
	urls: [
		'https://github.com/cordx56/rustowl/releases/download/v{version}/rustowl-x86_64-pc-windows-msvc.exe',
		'https://github.com/cordx56/rustowl/releases/download/v{version}/rustowl-aarch64-pc-windows-msvc.exe',
	],
});
