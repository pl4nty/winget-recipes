export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deviceinsight',
		repo: 'kafkactl',
	},
	urls: [
		'https://github.com/deviceinsight/kafkactl/releases/download/v{version}/kafkactl_{version}_windows_386.zip',
		'https://github.com/deviceinsight/kafkactl/releases/download/v{version}/kafkactl_{version}_windows_arm64.zip',
		'https://github.com/deviceinsight/kafkactl/releases/download/v{version}/kafkactl_{version}_windows_amd64.zip',
	],
});
