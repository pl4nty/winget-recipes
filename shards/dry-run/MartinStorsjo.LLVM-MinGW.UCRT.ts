export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'mstorsjo',
		repo: 'llvm-mingw',
		method: 'api-latest',
		assetRegex:
			/^(?:llvm-mingw-\d+-ucrt-aarch64\.zip|llvm-mingw-\d+-ucrt-armv\d+\.zip|llvm-mingw-\d+-ucrt-i686\.zip|llvm-mingw-\d+-ucrt-x86_64\.zip)$/i,
	},
});
