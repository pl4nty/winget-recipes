export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hanshuaikang',
		repo: 'nezha',
	},
	urls: [
		'https://github.com/hanshuaikang/nezha/releases/download/v{version}/NeZha_{version}_x64-setup.exe',
		'https://github.com/hanshuaikang/nezha/releases/download/v{version}/NeZha_{version}_x64_en-US.msi',
		'https://github.com/hanshuaikang/nezha/releases/download/v{version}/NeZha_{version}_arm64-setup.exe',
		'https://github.com/hanshuaikang/nezha/releases/download/v{version}/NeZha_{version}_arm64_en-US.msi',
	],
});
