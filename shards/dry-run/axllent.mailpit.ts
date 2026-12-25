export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axllent',
		repo: 'mailpit',
	},
	urls: [
		'https://github.com/axllent/mailpit/releases/download/v{version}/mailpit-windows-amd64.zip',
		'https://github.com/axllent/mailpit/releases/download/v{version}/mailpit-windows-arm64.zip',
	],
});
