export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sudo-Rahman',
		repo: 'UltraExplorer-Releases',
	},
	urls: [
		'https://github.com/Sudo-Rahman/UltraExplorer-Releases/releases/download/v{version}/UltraExplorer_{version}_Windows_x64.exe',
	],
});
