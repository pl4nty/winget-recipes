export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lunasans',
		repo: 'N-MailClient',
		method: 'api-latest',
		assetRegex: /^n-mailclient-Setup-[\d.]+\.exe$/,
	},
});
