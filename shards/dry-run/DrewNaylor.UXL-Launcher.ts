export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DrewNaylor',
		repo: 'UXL-Launcher',
	},
	version: '{version}.0.0',
	urls: [
		'https://github.com/DrewNaylor/UXL-Launcher/releases/download/{github.rawTag}/UXL-Launcher_v{version}-Stable.exe',
	],
});
