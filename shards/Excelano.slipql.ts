export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'slipql',
	},
	urls: [
		'https://github.com/excelano/slipql/releases/download/{github.rawTag}/slipql-x86_64-pc-windows-msvc.zip',
	],
});
