export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gridness',
		repo: 'a365',
		method: 'api-sort',
		assetRegex:
			/^(?:a\d+dt\-v\d+\.\d+\.\d+\-aarch64\-pc\-windows\-msvc\.zip|a\d+dt\-v\d+\.\d+\.\d+\-x86_64\-pc\-windows\-msvc\.zip)$/i,
	},
});
