export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OhMyGuus',
		repo: 'BetterCrewLink',
	},
	urls: [
		'https://github.com/OhMyGuus/BetterCrewLink/releases/download/v{version}/Better-CrewLink-Setup-{version}.exe',
	],
});
