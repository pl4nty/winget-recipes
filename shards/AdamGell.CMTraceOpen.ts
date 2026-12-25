export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adamgell',
		repo: 'cmtraceopen',
	},
	urls: [
		'https://github.com/adamgell/cmtraceopen/releases/download/{github.rawTag}/CMTrace-Open_{version}_arm64.exe',
		'https://github.com/adamgell/cmtraceopen/releases/download/{github.rawTag}/CMTrace-Open_{version}_arm64.msi',
		'https://github.com/adamgell/cmtraceopen/releases/download/{github.rawTag}/CMTrace-Open_{version}_x64.exe',
		'https://github.com/adamgell/cmtraceopen/releases/download/{github.rawTag}/CMTrace-Open_{version}_x64.msi',
	],
});
