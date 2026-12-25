export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mukunthpr',
		repo: 'UltimateLauncher',
	},
	urls: [
		'https://github.com/mukunthpr/UltimateLauncher/releases/download/v{version}/UltimateLauncher-Windows-x64-Setup.exe',
	],
});
