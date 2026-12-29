export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PrivacyPenguin',
		repo: 'PrivacyPenguin',
	},
	urls: [
		'https://github.com/PrivacyPenguin/PrivacyPenguin/releases/download/v{version}/PrivacyPenguin-Setup-{version}.exe',
	],
});
