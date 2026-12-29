export default defineShard({
	strategy: 'github-release',
	version: ({ version }) => `v${version}`,
	github: {
		owner: 'MinhTuLeHoang',
		repo: 'minhthetus-cli',
	},
	urls: [
		'https://github.com/MinhTuLeHoang/minhthetus-cli/releases/download/v{version}/minhthetus-cli-windows-amd64.zip',
		'https://github.com/MinhTuLeHoang/minhthetus-cli/releases/download/v{version}/minhthetus-cli-windows-arm64.zip',
	],
});
