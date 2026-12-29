export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'tone',
	},
	urls: [
		'https://github.com/charmbracelet/tone/releases/download/v{version}/charmtone_{version}_Windows_arm64.zip',
		'https://github.com/charmbracelet/tone/releases/download/v{version}/charmtone_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/tone/releases/download/v{version}/charmtone_{version}_Windows_x86_64.zip',
	],
});
