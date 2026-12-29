// Releases are tagged with the product version (v2.9.0) while the package is
// versioned with the build number from the asset name
// (AdGuardVpn-2.9.0-.2004.exe -> 2.9.2004.0, AdGuardVpn-2.10.2.2318.exe ->
// 2.10.2318.0). The one installer serves both x64 and x86.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'AdguardTeam',
			repo: 'AdGuardVPNForWindows',
		});

		const [url] = release
			.urls()
			.filter((url) => /\/AdGuardVpn-\d+\.\d+\.\d+-?\.\d+\.exe$/i.test(url));
		if (!url)
			throw new Error(`No installer in ${release.rawTag}: ${release.assetNames().join(', ')}`);
		const {
			groups: [major, minor, build],
		} = Anthelion.match(url, /AdGuardVpn-(\d+)\.(\d+)\.\d+-?\.(\d+)\.exe$/i);

		return { version: `${major}.${minor}.${build}.0`, data: { url, release } };
	},
	urls: ({ data: { url } }) => [
		{ url, overrides: { Architecture: 'x64' } },
		{ url, overrides: { Architecture: 'x86' } },
	],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'AdguardTeam',
		repo: 'AdGuardVPNForWindows',
		tag: release.rawTag,
	}),
});
