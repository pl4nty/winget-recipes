const repository = { owner: 'microsoft', repo: 'DxCapsViewer' };

// Tags name only the month (feb2022). winget-pkgs uses the first three parts of the file's product version.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect(repository);
		const url = `https://github.com/microsoft/DxCapsViewer/releases/download/${rawTag}/dxcapsviewer.exe`;
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		const {
			groups: [version],
		} = Anthelion.match(versions.product, /^(\d+\.\d+\.\d+)/, `No product version in ${url}`);

		return { version, data: { url, rawTag } };
	},
	urls: ({ data: { url } }) => [url],
	releaseNotes: ({ data: { rawTag } }) => ({ source: 'github', ...repository, tag: rawTag }),
});
