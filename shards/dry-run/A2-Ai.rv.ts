export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'A2-ai',
		repo: 'rv',
	},
	urls: [
		'https://github.com/A2-ai/rv/releases/download/v{version}/rv-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
