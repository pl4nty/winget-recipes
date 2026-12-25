// Tags are major.minor.patch.build (3.0.0.1105), but the MSIX version is major.minor.build.patch (3.0.1105.0).
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'd2phap',
			repo: 'ExifGlass',
		});
		const [major, minor, patch, build] = rawTag.split('.');
		const base = `https://github.com/d2phap/ExifGlass/releases/download/${rawTag}/ExifGlass_${rawTag}`;

		return { version: `${major}.${minor}.${build}.${patch}`, data: { base, rawTag } };
	},
	urls: ({ data: { base } }) => [
		`${base}_win-x64.msix`,
		`${base}_win-x64.zip`,
		`${base}_win-arm64.msix`,
		`${base}_win-arm64.zip`,
	],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'd2phap',
		repo: 'ExifGlass',
		tag: rawTag,
	}),
});
