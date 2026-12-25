export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheJoeFin',
		repo: 'Text-Grab',
	},
	urls: [
		'https://github.com/TheJoeFin/Text-Grab/releases/download/v{version}/Text-Grab.exe',
		'https://github.com/TheJoeFin/Text-Grab/releases/download/v{version}/Text-Grab-arm64.exe',
	],
});
