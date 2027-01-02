export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erkemoz-wq',
		repo: 'erkemoz-channel-analytics',
	},
	urls: [
		'https://github.com/erkemoz-wq/erkemoz-channel-analytics/releases/download/v{version}/ErkemozChannelAnalytics_Kurulum_{version}.exe',
	],
});
