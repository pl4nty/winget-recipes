export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'mstorsjo',
		repo: 'llvm-mingw',
		method: 'api-latest',
		assetRegex: /^(?:llvm-mingw-\d+-msvcrt-i686\.zip|llvm-mingw-\d+-msvcrt-x86_64\.zip)$/i,
	},
});
