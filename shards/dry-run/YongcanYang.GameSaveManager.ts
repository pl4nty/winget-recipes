export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dyang886',
		repo: 'Game-Save-Manager',
	},
	urls: [
		'https://github.com/dyang886/Game-Save-Manager/releases/download/v{version}/Game.Save.Manager.Setup.{version}.exe',
	],
});
