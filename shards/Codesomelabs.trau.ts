export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RomkaLTU',
		repo: 'trau',
		method: 'api-latest',
		assetRegex: /^(?:trau_[\d.]+_windows_arm64\.zip|trau_[\d.]+_windows_amd64\.zip)$/,
	},
});
