export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DISTRHO',
		repo: 'Cardinal',
	},
	urls: [
		'https://github.com/DISTRHO/Cardinal/releases/download/{version}/Cardinal-win32-{version}-installer.exe',
		'https://github.com/DISTRHO/Cardinal/releases/download/{version}/Cardinal-win64-{version}-installer.exe',
	],
});
