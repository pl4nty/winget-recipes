export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yjid',
		repo: 'kensaku',
	},
	urls: [
		'https://github.com/yjid/kensaku/releases/download/v{version}/kensaku_{version}_x64-setup.exe',
		'https://github.com/yjid/kensaku/releases/download/v{version}/kensaku_{version}_arm64-setup.exe',
		'https://github.com/yjid/kensaku/releases/download/v{version}/kensaku_{version}_x64_en-US.msi',
		'https://github.com/yjid/kensaku/releases/download/v{version}/kensaku_{version}_arm64_en-US.msi',
	],
});
