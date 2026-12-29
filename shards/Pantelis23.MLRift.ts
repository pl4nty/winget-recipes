// Upstream keeps the tag's leading "v" in PackageVersion (v1.1.0), which Anthelion
// strips from detected versions, so the raw tag is used as the version.
export default defineShard({
	strategy: async () => {
		const owner = 'Heniokhos-Systems';
		const repo = 'MLRift';
		const { rawTag } = await Anthelion.getLatestRelease({ owner, repo });
		const base = `https://github.com/${owner}/${repo}/releases/download/${rawTag}`;

		return { version: rawTag, data: { base, owner, repo, rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { base } }) => [
		`${base}/mlrc-windows-x86_64.zip`,
		`${base}/mlrc-windows-arm64.zip`,
	],
	releaseNotes: ({ data: { owner, repo, rawTag } }) => ({
		releaseNotesUrl: `https://github.com/${owner}/${repo}/releases/tag/${rawTag}`,
	}),
});
