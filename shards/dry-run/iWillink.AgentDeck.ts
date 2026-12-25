export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'willink-oss',
		repo: 'agentdeck',
	},
	urls: [
		'https://github.com/willink-oss/agentdeck/releases/download/v{version}/Agent.Deck.Setup.{version}.exe',
	],
});
