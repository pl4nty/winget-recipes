export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'houseabsolute',
		repo: 'ubi',
	},
	urls: [
		'https://github.com/houseabsolute/ubi/releases/download/v{version}/ubi-Windows-msvc-i686.zip',
		'https://github.com/houseabsolute/ubi/releases/download/v{version}/ubi-Windows-msvc-x86_64.zip',
		'https://github.com/houseabsolute/ubi/releases/download/v{version}/ubi-Windows-msvc-arm64.zip',
	],
});
