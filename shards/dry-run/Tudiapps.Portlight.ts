export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tudiapps',
		repo: 'portlight-cli',
	},
	urls: [
		'https://github.com/tudiapps/portlight-cli/releases/download/v{version}/portlight_{version}_windows_arm64.zip',
		'https://github.com/tudiapps/portlight-cli/releases/download/v{version}/portlight_{version}_windows_amd64.zip',
	],
});
