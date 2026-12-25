export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Adamant-im',
		repo: 'adamant-im',
	},
	urls: [
		'https://github.com/Adamant-im/adamant-im/releases/download/v{version}/ADAMANT.Messenger.Setup.{version}.exe',
	],
});
