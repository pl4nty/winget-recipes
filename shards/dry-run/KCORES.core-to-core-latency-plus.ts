export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KCORES',
		repo: 'core-to-core-latency-plus',
	},
	urls: [
		'https://github.com/KCORES/core-to-core-latency-plus/releases/download/{version}/core-to-core-latency-plus-windows-amd64.exe',
	],
});
