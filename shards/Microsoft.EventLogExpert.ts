export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'EventLogExpert',
	},
	urls: [
		'https://github.com/microsoft/EventLogExpert/releases/download/v{version}/EventLogExpert_{version}.msixbundle',
	],
});
