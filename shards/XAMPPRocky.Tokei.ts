export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XAMPPRocky',
		repo: 'tokei',
		method: 'api-sort',
		assetRegex: /^tokei-(x86_64|i686)-pc-windows-msvc\.exe$/i,
	},
});
