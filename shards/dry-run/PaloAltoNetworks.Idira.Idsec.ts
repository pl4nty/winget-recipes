export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyberark',
		repo: 'idsec-cli-golang',
	},
	urls: [
		'https://github.com/cyberark/idsec-cli-golang/releases/download/v{version}/idsec_{version}_windows_amd64.zip',
		'https://github.com/cyberark/idsec-cli-golang/releases/download/v{version}/idsec_{version}_windows_386.zip',
		'https://github.com/cyberark/idsec-cli-golang/releases/download/v{version}/idsec_{version}_windows_arm64.zip',
	],
});
