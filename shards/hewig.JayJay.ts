export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://jayjay.hewig.dev/',
		regex: /\/download\/v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://pkgs.hewig.dev/windows/JayJay-{version}-windows-x64.zip',
		'https://pkgs.hewig.dev/windows/JayJay-{version}-windows-arm64.zip',
	],
});
