// Tags name only the month (may2026) and the file version can be a day late (2026.5.8.1), so winget-pkgs uses the
// date in the release title (May 7, 2026).
const directXTex = (tool: 'texassemble' | 'texconv' | 'texdiag') =>
	defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'microsoft',
				repo: 'DirectXTex',
				useLatestEndpoint: true,
				assetRegex: new RegExp(`^${tool}(?:_arm64)?\\.exe$`, 'i'),
			});
			const date = new Date(`${/[A-Z][a-z]+ \d{1,2}, \d{4}/.exec(release.title ?? '')?.[0]} UTC`);
			if (Number.isNaN(date.getTime()))
				throw new Error(`No release date in title "${release.title}"`);

			return {
				version: `${date.getUTCFullYear()}.${date.getUTCMonth() + 1}.${date.getUTCDate()}`,
				data: { release },
			};
		},
		urls: ({ data: { release } }) => release.urls(),
		releaseNotes: ({ data: { release } }) => ({
			source: 'github',
			owner: 'microsoft',
			repo: 'DirectXTex',
			tag: release.rawTag,
		}),
	});

export default {
	'Microsoft.DirectXTex.Texassemble': directXTex('texassemble'),
	'Microsoft.DirectXTex.Texconv': directXTex('texconv'),
	'Microsoft.DirectXTex.Texdiag': directXTex('texdiag'),
};
