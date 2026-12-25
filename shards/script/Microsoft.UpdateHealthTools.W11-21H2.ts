import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { msDownloadCenter } from 'anthelion/strategies';

const nestedInstallerMatches = ['Windows 11 21H2/UpdHealthTools.msi'];

// The Download Center version is the zip's, so read the version from the Windows 11 21H2 msi in it
// (4.71.0.0 is packaged as 4.71).
export default defineShard(async () => {
	const { urls } = await msDownloadCenter({ id: 103324 });
	const url = urls[0]!;
	const state = (await fetch(url, { method: 'HEAD' })).headers.get('etag');
	if (!state) throw new Error(`No ETag header found for ${url}`);

	const { installers } = await komac.analyzeInstaller({ url, nestedInstallerMatches });
	const version = installers
		.flatMap((installer) => installer.appsAndFeaturesEntries)
		.find((entry) => entry.displayVersion)?.displayVersion;
	if (!version) throw new Error(`No display version found in ${url}`);

	return {
		version: version.replace(/(?:\.0){1,2}$/, ''),
		urls: () => [{ url, architecture: 'x64', nestedInstallerMatches }],
		state,
		releaseNotes: {
			releaseNotesUrl:
				'https://support.microsoft.com/en-us/servicing/os/windows-10/2020/11/kb4023057-update-health-tools-windows-update-service-components',
		},
	};
});
