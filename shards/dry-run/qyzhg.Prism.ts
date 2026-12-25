export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qyzhg',
		repo: 'prism',
	},
	urls: [
		'https://github.com/qyzhg/prism/releases/download/v{version}/prism_{version}_x64-setup.exe',
		'https://github.com/qyzhg/prism/releases/download/v{version}/prism_{version}_x64_en-US.msi',
	],
});
