export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'excelano',
		repo: 'ved',
	},
	urls: [
		'https://github.com/excelano/ved/releases/download/{github.rawTag}/ved-x86_64-pc-windows-msvc.zip',
	],
});
