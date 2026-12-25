export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Eclipse-Community',
		repo: 'r3dfox',
		tagRegex: /(-\d+)?-multi(-XP)?$/,
	},
	urls: [
		'https://github.com/Eclipse-Community/r3dfox/releases/download/{github.rawTag}/r3dfox-v{version}.win32.installer.exe',
		'https://github.com/Eclipse-Community/r3dfox/releases/download/{github.rawTag}/r3dfox-v{version}.win64.installer.exe',
	],
});
