export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Keeper-Security',
		repo: 'secrets-manager',
		method: 'api-list',
		tagRegex: /^ksm-cli-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/Keeper-Security/secrets-manager/releases/download/{github.rawTag}/keeper-secrets-manager-cli-windows-{version}.exe',
	],
});
