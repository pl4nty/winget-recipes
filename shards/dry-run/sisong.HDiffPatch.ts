export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sisong',
		repo: 'HDiffPatch',
	},
	urls: [
		'https://github.com/sisong/HDiffPatch/releases/download/v{version}/hdiffpatch_v{version}_bin_windows_arm64.zip',
		'https://github.com/sisong/HDiffPatch/releases/download/v{version}/hdiffpatch_v{version}_bin_windows32.zip',
		'https://github.com/sisong/HDiffPatch/releases/download/v{version}/hdiffpatch_v{version}_bin_windows64.zip',
	],
});
