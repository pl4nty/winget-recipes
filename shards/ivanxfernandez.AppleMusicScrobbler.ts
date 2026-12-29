export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ivanxfernandez',
		repo: 'Apple-Music-Scrobbler',
	},
	urls: [
		'https://github.com/ivanxfernandez/Apple-Music-Scrobbler/releases/download/v{version}/AppleMusicScrobbler.exe',
	],
});
