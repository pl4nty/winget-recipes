export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Buktal',
		repo: 'deepseek-desktop',
	},
	urls: [
		'https://github.com/Buktal/deepseek-desktop/releases/download/v{version}/DeepSeek.Desktop_{version}_x64-setup.exe',
	],
});
