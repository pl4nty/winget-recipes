export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://nodejs.org/dist/index.json',
		regex: /"version":"v(22\.\d+\.\d+)"/i,
	},
	urls: [
		'https://nodejs.org/dist/v{version}/node-v{version}-x86.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-x64.msi',
		'https://nodejs.org/dist/v{version}/node-v{version}-arm64.msi',
	],
});
