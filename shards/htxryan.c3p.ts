export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'htxryan',
		repo: 'claude-code-config-profiles',
		method: 'api-latest',
		assetRegex: /^(?:c3p_[\d.]+_windows_arm64\.zip|c3p_[\d.]+_windows_amd64\.zip)$/,
	},
});
