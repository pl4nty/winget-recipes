export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iDescriptor',
		repo: 'iDescriptor',
	},
	urls: [
		'https://github.com/iDescriptor/iDescriptor/releases/download/{github.rawTag}/iDescriptor-v{version}-Windows_x86_64.msi',
	],
	version: 'vv{version}',
});
