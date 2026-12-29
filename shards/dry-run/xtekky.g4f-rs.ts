export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xtekky',
		repo: 'gpt4free',
	},
	urls: [
		'https://github.com/xtekky/gpt4free/releases/download/v{version}/g4f-rs-v{version}-x86_64-pc-windows-gnu.zip',
	],
});
