const repository = { owner: '7-Zip-ZS', repo: '7-Zip-zstd' };

// Tags look like v26.05-v1.5.7-R1 (7-Zip version, zstd version, revision). The file names have only the 7-Zip version.
const sevenZip = (suffix = '') =>
	defineShard({
		strategy: async () => {
			const { rawTag } = await Anthelion.getLatestReleaseFromRedirect(repository);
			const {
				groups: [version, short],
			} = Anthelion.match(rawTag, /^v((\d+\.\d+)-v.+)$/);

			return { version, data: { rawTag, short } };
		},
		urls: ({ data: { rawTag, short } }) =>
			['x86', 'x64', 'arm64'].map(
				(architecture) =>
					`https://github.com/7-Zip-ZS/7-Zip-zstd/releases/download/${rawTag}/7z${short}-zstd-${architecture}${suffix}.exe`,
			),
		releaseNotes: ({ data: { rawTag } }) => ({ source: 'github', ...repository, tag: rawTag }),
	});

export default {
	'mcmilk.7zip-zstd': sevenZip(),
	'mcmilk.7zip-zstd-ndm': sevenZip('-ndm'),
};
