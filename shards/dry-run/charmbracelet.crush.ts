export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'crush',
	},
	urls: [
		'https://github.com/charmbracelet/crush/releases/download/v{version}/crush_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/crush/releases/download/v{version}/crush_{version}_Windows_arm64.zip',
		'https://github.com/charmbracelet/crush/releases/download/v{version}/crush_{version}_Windows_x86_64.zip',
	],
});
