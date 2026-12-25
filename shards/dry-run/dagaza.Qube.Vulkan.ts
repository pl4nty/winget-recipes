export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dagaza',
		repo: 'Qube',
	},
	urls: [
		'https://github.com/dagaza/Qube/releases/download/v{version}/Qube-{version}-vulkan-Setup.exe',
	],
});
