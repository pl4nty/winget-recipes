// Package versions keep the leading "v" (v1.3.34).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({ owner: 'skycoin', repo: 'skywire' });
		const version = Anthelion.match(release.rawTag, /^(v\d+(?:\.\d+)+)$/).groups[0];
		const base = `https://github.com/skycoin/skywire/releases/download/${release.rawTag}`;

		return { version, data: { base, tag: version } };
	},
	version: ({ data: { tag } }) => tag,
	urls: ({ data: { base, tag } }) => [
		`${base}/skywire-installer-${tag}-windows-386.msi`,
		`${base}/skywire-installer-${tag}-windows-amd64.msi`,
		`${base}/skywire-installer-${tag}-windows-arm64.msi`,
	],
});
