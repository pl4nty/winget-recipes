export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AhaSend',
		repo: 'ahasend-cli',
	},
	urls: [
		'https://github.com/AhaSend/ahasend-cli/releases/download/v{version}/ahasend_{version}_windows_amd64.zip',
		'https://github.com/AhaSend/ahasend-cli/releases/download/v{version}/ahasend_{version}_windows_arm64.zip',
	],
});
