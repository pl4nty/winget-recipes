export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getreu',
		repo: 'tp-note',
	},
	urls: [
		'https://github.com/getreu/tp-note/releases/download/{github.rawTag}/tpnote-{version}-x64.msi',
	],
});
