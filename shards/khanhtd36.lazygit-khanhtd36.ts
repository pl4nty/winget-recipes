export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'khanhtd36',
		repo: 'lazygit',
	},
	urls: [
		'https://github.com/khanhtd36/lazygit/releases/download/v{version}/lazygit_{version}_windows_x86_64.zip',
	],
});
