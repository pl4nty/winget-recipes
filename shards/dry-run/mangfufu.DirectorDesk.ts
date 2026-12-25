export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mangfufu',
		repo: 'director-desk',
	},
	urls: [
		'https://github.com/mangfufu/director-desk/releases/download/v{version}/DirectorDesk-Setup-{version}.exe',
	],
});
