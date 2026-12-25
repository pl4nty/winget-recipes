export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'co2-lab',
		repo: 'anchors',
	},
	urls: [
		'https://github.com/co2-lab/anchors/releases/download/v{version}/anchors_{version}_windows_amd64.zip',
		'https://github.com/co2-lab/anchors/releases/download/v{version}/anchors_{version}_windows_arm64.zip',
	],
});
