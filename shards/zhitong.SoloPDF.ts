export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhitongblog',
		repo: 'solopdf',
	},
	urls: [
		'https://github.com/zhitongblog/solopdf/releases/download/v{version}/SoloPDF_{version}_x64_en-US.msi',
		'https://github.com/zhitongblog/solopdf/releases/download/v{version}/SoloPDF_{version}_arm64_en-US.msi',
	],
});
