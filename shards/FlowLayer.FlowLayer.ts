export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FlowLayer',
		repo: 'flowlayer',
	},
	urls: [
		'https://github.com/FlowLayer/flowlayer/releases/download/{github.rawTag}/flowlayer-{version}-windows-amd64.zip',
		'https://github.com/FlowLayer/flowlayer/releases/download/{github.rawTag}/flowlayer-{version}-windows-arm64.zip',
	],
});
