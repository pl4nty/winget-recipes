export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gilmarsquinelato',
		repo: 'i18n-manager',
	},
	urls: [
		'https://github.com/gilmarsquinelato/i18n-manager/releases/download/{github.rawTag}/i18n-Manager-Setup-{version}.exe',
	],
});
