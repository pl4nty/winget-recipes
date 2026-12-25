export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deviceinsight',
		repo: 'kafkactl-plugins',
	},
	urls: [
		'https://github.com/deviceinsight/kafkactl-plugins/releases/download/{github.rawTag}/kafkactl-azure-plugin_{version}_windows_arm64.zip',
		'https://github.com/deviceinsight/kafkactl-plugins/releases/download/{github.rawTag}/kafkactl-azure-plugin_{version}_windows_amd64.zip',
		'https://github.com/deviceinsight/kafkactl-plugins/releases/download/{github.rawTag}/kafkactl-azure-plugin_{version}_windows_386.zip',
	],
});
