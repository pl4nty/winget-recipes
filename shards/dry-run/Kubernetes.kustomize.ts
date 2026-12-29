export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^kustomize_v(\d+(?:\.\d+)+)_windows_amd64\.zip$/im,
		).groups[0],
	github: {
		owner: 'kubernetes-sigs',
		repo: 'kustomize',
		method: 'api-list',
		tagRegex: /^kustomize\/v/,
		perPage: 100,
		assetRegex: /^(?:kustomize_v[\d.]+_windows_amd64\.zip|kustomize_v[\d.]+_windows_arm64\.zip)$/i,
	},
});
