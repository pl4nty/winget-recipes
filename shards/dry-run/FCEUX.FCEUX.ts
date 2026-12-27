export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TASEmulators',
		repo: 'fceux',
		tagRegex: /^fceux-/,
	},
	urls: [
		'https://github.com/TASEmulators/fceux/releases/download/{github.rawTag}/fceux-{version}-win32.zip',
		'https://github.com/TASEmulators/fceux/releases/download/{github.rawTag}/fceux-{version}-win64-QtSDL.zip',
	],
});
