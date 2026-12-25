export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pypa',
		repo: 'hatch',
		tagRegex: /^hatch-v/,
	},
	urls: [
		'https://github.com/pypa/hatch/releases/download/{github.rawTag}/hatch-x86.msi',
		'https://github.com/pypa/hatch/releases/download/{github.rawTag}/hatch-x64.msi',
		'https://github.com/pypa/hatch/releases/download/{github.rawTag}/hatch-universal.exe',
	],
});
