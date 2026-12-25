export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dyang886',
		repo: 'Game-Cheats-Manager',
	},
	urls: [
		'https://github.com/dyang886/Game-Cheats-Manager/releases/download/v{version}/Game.Cheats.Manager.Setup.{version}.exe',
	],
});
