export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lencx',
		repo: 'ChatGPT',
	},
	urls: [
		'https://github.com/lencx/ChatGPT/releases/download/v{version}/ChatGPT_{version}_windows_x86_64.msi',
	],
});
