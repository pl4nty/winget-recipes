export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phrase',
		repo: 'phrase-cli',
	},
	urls: [
		'https://github.com/phrase/phrase-cli/releases/download/{version}/phrase_windows_setup_386.exe',
		'https://github.com/phrase/phrase-cli/releases/download/{version}/phrase_windows_setup.exe',
		'https://github.com/phrase/phrase-cli/releases/download/{version}/phrase_windows_386.exe',
		'https://github.com/phrase/phrase-cli/releases/download/{version}/phrase_windows_amd64.exe',
	],
});
