export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shadps4-emu',
		repo: 'shadPS4',
		tagRegex: /^v?\./,
	},
	urls: [
		'https://github.com/shadps4-emu/shadPS4/releases/download/{github.rawTag}/shadps4-win64-sdl-{version}.zip',
	],
});
