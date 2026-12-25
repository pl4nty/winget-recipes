export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sailpoint-oss',
		repo: 'sailpoint-cli',
	},
	urls: [
		'https://github.com/sailpoint-oss/sailpoint-cli/releases/download/{version}/sail_{version}_windows_386.zip',
		'https://github.com/sailpoint-oss/sailpoint-cli/releases/download/{version}/sail_{version}_windows_amd64.zip',
		'https://github.com/sailpoint-oss/sailpoint-cli/releases/download/{version}/sail_{version}_windows_arm64.zip',
		'https://github.com/sailpoint-oss/sailpoint-cli/releases/download/{version}/sail_{version}_windows_amd64.msi',
	],
});
