export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stack-Cairn',
		repo: 'K-brain',
	},
	urls: [
		'https://github.com/Stack-Cairn/K-brain/releases/download/v{version}/k-brain-windows-x64.exe',
		'https://github.com/Stack-Cairn/K-brain/releases/download/v{version}/k-brain-windows-arm64.exe',
	],
});
