export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nickotmazgin',
		repo: 'fluentvoice-pro',
	},
	urls: [
		'https://github.com/nickotmazgin/fluentvoice-pro/releases/download/v{version}/FluentVoicePro-{version}-portable-win64.zip',
	],
});
