function deltaForge(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'deltaforge-org',
			repo: 'delta-forge',
		},
		urls: [
			`https://github.com/deltaforge-org/delta-forge/releases/download/{github.rawTag}/deltaforge${file}-{version}-windows-x64.msi`,
		],
	});
}

export default {
	'DeltaForge.CLI': deltaForge('-cli'),
	'DeltaForge.Platform': deltaForge(''),
};
