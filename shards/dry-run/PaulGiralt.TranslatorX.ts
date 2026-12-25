export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pgiralt',
		repo: 'translatorx-releases',
	},
	urls: [
		'https://github.com/pgiralt/translatorx-releases/releases/download/v{version}/TranslatorX_{version}_x64-setup.exe',
	],
});
