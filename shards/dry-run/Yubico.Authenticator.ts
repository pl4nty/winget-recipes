export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yubico',
		repo: 'yubioath-flutter',
	},
	urls: [
		'https://github.com/Yubico/yubioath-flutter/releases/download/{version}/yubico-authenticator-{version}-win-x64.msi',
	],
});
