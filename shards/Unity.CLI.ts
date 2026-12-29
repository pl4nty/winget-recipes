const cdn = 'https://public-cdn.cloud.unity3d.com/hub/prod/cli';

// MSIX versions put the channel in the revision field:
// 1.0.0-beta.15 is packaged as 1.0.0.20015, stable 1.1.0 as 1.1.0.65535
export default defineShard({
	strategy: async () => {
		const { version: tag } = await fetch(`${cdn}/latest-beta.json`).then((response) =>
			response.json(),
		);
		const {
			groups: [base, beta],
		} = Anthelion.match(tag, /^(\d+\.\d+\.\d+)(?:-beta\.)?(\d*)$/);

		return { version: `${base}.${beta ? 20000 + Number(beta) : 65535}`, data: { tag } };
	},
	urls: ({ data: { tag } }) => [
		`${cdn}/${tag}/unity-windows-x64.msix`,
		`${cdn}/${tag}/unity-windows-arm64.msix`,
	],
	releaseNotes: ({ data: { tag } }) => ({
		source: 'markdown',
		sourceUrl: `${cdn}/${tag}/CHANGELOG.md`,
		releaseNotesUrl: `${cdn}/${tag}/CHANGELOG.md`,
		cleanup: false,
	}),
});
