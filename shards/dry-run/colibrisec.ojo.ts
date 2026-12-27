export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'colibrisec',
		repo: 'ojo',
	},
	urls: [
		'https://github.com/colibrisec/ojo/releases/download/{github.rawTag}/ojo_v{version}_windows_amd64.msi',
	],
	version: 'vv{version}',
});
