export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xjwm5685-ui',
		repo: 'cliai',
	},
	urls: [
		'https://github.com/xjwm5685-ui/cliai/releases/download/v{version}/cliai_Windows_x86_64.zip',
		'https://github.com/xjwm5685-ui/cliai/releases/download/v{version}/cliai_Windows_ARM64.zip',
	],
});
