export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'khaledsabae',
		repo: 'mailvault',
	},
	urls: [
		'https://github.com/khaledsabae/mailvault/releases/download/v{version}/MailVaultPro-{version}-Windows.exe',
	],
});
