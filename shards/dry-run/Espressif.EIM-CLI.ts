export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'espressif',
		repo: 'idf-im-ui',
	},
	urls: [
		'https://github.com/espressif/idf-im-ui/releases/download/v{version}/eim-cli-windows-x64.exe',
	],
});
