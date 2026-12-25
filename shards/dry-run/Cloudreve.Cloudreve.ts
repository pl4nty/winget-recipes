export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cloudreve',
		repo: 'cloudreve',
	},
	urls: [
		'https://github.com/cloudreve/cloudreve/releases/download/{version}/cloudreve_{version}_windows_amd64.zip',
		'https://github.com/cloudreve/cloudreve/releases/download/{version}/cloudreve_{version}_windows_arm64.zip',
	],
});
