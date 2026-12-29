// Upstream publishes tag v1.1.0 as PackageVersion 1.1, so a zero patch component is dropped.
export default defineShard({
	strategy: async () => {
		const { rawTag, version: tagVersion } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'peterandree',
			repo: 'winget-chocolatey-manager',
		});
		const version = tagVersion.replace(/^(\d+\.\d+)\.0$/, '$1');

		return { version, data: { rawTag } };
	},
	urls: ({ data: { rawTag } }) => [
		`https://github.com/peterandree/winget-chocolatey-manager/releases/download/${rawTag}/winget-choco-manager.exe`,
	],
});
