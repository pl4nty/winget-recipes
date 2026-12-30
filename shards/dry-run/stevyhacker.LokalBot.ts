export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stevyhacker',
		repo: 'LokalBot',
	},
	urls: [
		'https://github.com/stevyhacker/LokalBot/releases/download/v{version}/LokalBot-{version}-windows-x86_64-setup.exe',
	],
});
