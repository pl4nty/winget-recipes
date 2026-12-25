export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stack-Cairn',
		repo: 'LiveAgent',
	},
	urls: [
		'https://github.com/Stack-Cairn/LiveAgent/releases/download/v{version}/LiveAgent-v{version}-Windows-x64-Setup.exe',
		'https://github.com/Stack-Cairn/LiveAgent/releases/download/v{version}/LiveAgent-v{version}-Windows-x64.msi',
	],
});
