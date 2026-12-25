export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hunlongyu',
		repo: 'ZY-Player',
	},
	urls: [
		'https://github.com/Hunlongyu/ZY-Player/releases/download/v{version}/ZY.Player.Setup.{version}_i32.exe',
		'https://github.com/Hunlongyu/ZY-Player/releases/download/v{version}/ZY-Player-Setup-{version}.exe',
	],
});
