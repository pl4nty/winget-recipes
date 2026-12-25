export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CyrilPeng',
		repo: 'venera-next',
	},
	urls: [
		'https://github.com/CyrilPeng/venera-next/releases/download/{github.rawTag}/VeneraNext-{version}-windows-installer.exe',
	],
});
