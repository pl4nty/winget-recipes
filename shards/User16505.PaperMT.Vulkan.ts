export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'User16505',
		repo: 'PaperMT',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/User16505/PaperMT/releases/download/v{version}/PaperMT-Vulkan-WinGet-x64.exe',
	],
});
