export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mgba-emu',
		repo: 'mgba',
	},
	urls: [
		'https://github.com/mgba-emu/mgba/releases/download/{version}/mGBA-{version}-win64-installer.exe',
		'https://github.com/mgba-emu/mgba/releases/download/{version}/mGBA-{version}-win32-installer.exe',
	],
});
