export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'upscayl',
		repo: 'upscayl',
	},
	urls: [
		'https://github.com/upscayl/upscayl/releases/download/v{version}/upscayl-{version}-win.exe',
	],
});
