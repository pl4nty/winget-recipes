export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ankitects',
		repo: 'anki',
	},
	urls: [
		'https://github.com/ankitects/anki/releases/download/{version}/anki-{version}-win-x64.msi',
		'https://github.com/ankitects/anki/releases/download/{version}/anki-{version}-win-arm64.msi',
	],
});
