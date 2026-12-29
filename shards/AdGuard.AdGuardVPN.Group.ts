export default {
	// Releases are tagged with the product version (v2.9.0) while the package is
	// versioned with the build number from the asset name
	// (AdGuardVpn-2.9.0-.2004.exe -> 2.9.2004.0, AdGuardVpn-2.10.2.2318.exe ->
	// 2.10.2318.0). The one installer serves both x64 and x86.
	'AdGuard.AdGuardVPN': defineShard({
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
	}),
	// Anchors drop the dots and may leave out parts (version-29beta1).
	'AdGuard.AdGuardVPN.Beta': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: ['https://static.adguard-vpn.com/windows/beta/installer.exe'],
		state: {
			source: 'response-header',
			url: 'https://static.adguard-vpn.com/windows/beta/installer.exe',
			header: 'etag',
		},
		replace: true,
		releaseNotes: ({ version }) => {
			const anchor = version
				.split('.')
				.map((part) => `(?:${part})?`)
				.join('');

			return {
				source: 'html',
				sourceUrl: 'https://adguard-vpn.com/en/versions/windows/beta.html',
				regex: new RegExp(
					String.raw`id="version-${anchor}(?:beta\d*)?"[\s\S]*?(<div class="version__desc"[\s\S]*?)(?=<div class="version">|</section>)`,
					'i',
				),
				releaseNotesUrl: 'https://adguard-vpn.com/en/versions/windows/beta.html',
				cleanup: false,
			};
		},
	}),
};
