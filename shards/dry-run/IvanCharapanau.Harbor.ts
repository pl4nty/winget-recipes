export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'av',
		repo: 'harbor',
	},
	urls: [
		'https://github.com/av/harbor/releases/download/v{version}/Harbor_{version}_x64-setup.exe',
		'https://github.com/av/harbor/releases/download/v{version}/Harbor_{version}_x64_en-US.msi',
	],
});
