export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'squarecloudofc',
		repo: 'old-cli',
	},
	urls: [
		'https://github.com/squarecloudofc/old-cli/releases/download/v{version}/squarecloud_{version}_windows_amd64.zip',
		'https://github.com/squarecloudofc/old-cli/releases/download/v{version}/squarecloud_{version}_windows_386.zip',
		'https://github.com/squarecloudofc/old-cli/releases/download/v{version}/squarecloud_{version}_windows_arm64.zip',
	],
});
