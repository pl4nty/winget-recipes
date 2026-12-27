export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'osconfig',
		method: 'api-list',
		kind: 'prerelease',
		assetRegex:
			/^(?:Microsoft\.OSConfig-[\d.]+\.msixbundle|oscfg-[\d.]+-preview\d+-(?:aarch64|x86_64)_pc_windows_msvc\.zip)$/i,
	},
	version: '{version|-preview|.}',
});
