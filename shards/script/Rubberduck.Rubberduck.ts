import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Releases are tagged v2.5.91 while the setup carries the package version, e.g. Rubberduck.Setup.2.5.9.6316.exe.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'rubberduck-vba',
		repo: 'Rubberduck',
		useLatestEndpoint: true,
		assetRegex: '^Rubberduck\\.Setup\\.\\d+(?:\\.\\d+)+\\.exe$',
	});
	const [url] = release.urls();
	const version = url?.match(/Rubberduck\.Setup\.(\d+(?:\.\d+)+)\.exe$/)?.[1];
	if (!url || !version) throw new Error(`No setup in Rubberduck release ${release.rawTag}`);

	return {
		version,
		// The add-in supports 32-bit and 64-bit Office, so the setup also runs on x86 Windows.
		urls: () => [{ url, architecture: 'x86' }],
		releaseNotes: { source: 'github', owner: 'rubberduck-vba', repo: 'Rubberduck', tag: release.rawTag },
	};
});
