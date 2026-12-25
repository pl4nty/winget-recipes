export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'espressif',
		repo: 'idf-im-ui',
	},
	urls: [
		'https://github.com/espressif/idf-im-ui/releases/download/v{version}/eim-gui-windows-x64.msi',
	],
});
