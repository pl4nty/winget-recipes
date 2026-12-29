export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ariazonaa',
		repo: 'sonarune',
	},
	urls: [
		'https://github.com/Ariazonaa/sonarune/releases/download/v{version}/Sonarune_{version}_x64-setup.exe',
	],
});
