export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bochs-emu',
		repo: 'Bochs',
		tagRegex: /^REL_/,
	},
	versionRemove: '_FINAL',
	version: '{version|_|.}',
	urls: [
		'https://github.com/bochs-emu/Bochs/releases/download/{github.rawTag}/Bochs-win64-{packageVersion}.exe',
	],
});
