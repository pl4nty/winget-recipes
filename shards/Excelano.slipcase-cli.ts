export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'slpc-rust',
	},
	urls: [
		'https://github.com/excelano/slpc-rust/releases/download/{github.rawTag}/slipcase-x86_64-pc-windows-msvc.zip',
	],
});
