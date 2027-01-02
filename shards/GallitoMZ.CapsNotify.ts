export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GallitoMZ',
		repo: 'caps-notify',
	},
	urls: [
		'https://github.com/GallitoMZ/caps-notify/releases/download/v{version}/caps-notify-setup.exe',
	],
});
