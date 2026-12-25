export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'waddle',
	},
	urls: [
		'https://github.com/excelano/waddle/releases/download/{github.rawTag}/waddle-x86_64-pc-windows-msvc.zip',
	],
});
