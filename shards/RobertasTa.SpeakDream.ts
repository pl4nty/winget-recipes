export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RobertasTa',
		repo: 'speakdream',
	},
	urls: [
		'https://github.com/RobertasTa/speakdream/releases/download/v{version}/SpeakDream-{version}-setup.exe',
	],
});
