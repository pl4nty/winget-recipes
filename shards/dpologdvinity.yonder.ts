export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dpologdvinity',
		repo: 'yonder',
	},
	urls: [
		'https://github.com/dpologdvinity/yonder/releases/download/v{version}/yonder_{version}_windows_amd64.zip',
		'https://github.com/dpologdvinity/yonder/releases/download/v{version}/yonder_{version}_windows_arm64.zip',
	],
});
