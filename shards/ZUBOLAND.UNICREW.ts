export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'takayukiyukii-commits',
		repo: 'unicrew',
	},
	urls: [
		'https://github.com/takayukiyukii-commits/unicrew/releases/download/v{version}/UNICREW_{version}_x64-setup.exe',
		'https://github.com/takayukiyukii-commits/unicrew/releases/download/v{version}/UNICREW_{version}_x64_ja-JP.msi',
	],
});
