export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sabrogden',
		repo: 'Ditto',
	},
	urls: [
		'https://github.com/sabrogden/Ditto/releases/download/{version}/DittoSetup_{version|.|_}.exe',
	],
});
