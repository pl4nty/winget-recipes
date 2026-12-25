export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getsentry',
		repo: 'sentry-cli',
	},
	urls: [
		'https://github.com/getsentry/sentry-cli/releases/download/{version}/sentry-cli-Windows-i686.exe',
		'https://github.com/getsentry/sentry-cli/releases/download/{version}/sentry-cli-Windows-x86_64.exe',
		'https://github.com/getsentry/sentry-cli/releases/download/{version}/sentry-cli-Windows-aarch64.exe',
	],
});
