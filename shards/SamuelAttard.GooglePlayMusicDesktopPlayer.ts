export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MarshallOfSound',
		repo: 'Google-Play-Music-Desktop-Player-UNOFFICIAL-',
	},
	urls: [
		'https://github.com/MarshallOfSound/Google-Play-Music-Desktop-Player-UNOFFICIAL-/releases/download/v{version}/Google.Play.Music.Desktop.Player.Setup.exe',
	],
});
