export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ricardocabral',
		repo: 'icuvisor',
	},
	urls: [
		'https://github.com/ricardocabral/icuvisor/releases/download/v{version}/icuvisor_{version}_windows_amd64.msi',
		'https://github.com/ricardocabral/icuvisor/releases/download/v{version}/icuvisor_{version}_windows_arm64.msi',
	],
});
