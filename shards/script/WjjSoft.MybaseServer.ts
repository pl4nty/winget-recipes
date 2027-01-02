import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import ky from 'ky';

const changelog = 'https://www.wjjsoft.com/mybase_server_v8_changelog.html';

// The changelog lists the newest version first and leaves out a zero patch (8.3 is 8.3.0, file Ver830).
// Betas are written "8.1 Beta", so they do not match.
export default defineShard(async () => {
	const {
		captures: { listed },
	} = match(
		await ky(changelog).text(),
		/Version (?<listed>\d\.\d(?:\.\d)?)\s*\(/,
		'No version found in the Mybase Server changelog',
	);
	const version = listed!.length === 3 ? `${listed}.0` : listed!;
	const name = `Mybase-Server-Ver${version.replaceAll('.', '')}-Win64`;

	return {
		version,
		urls: () => [
			{ url: `https://www.wjjsoft.com/downloads/${name}.zip`, nestedInstallerMatches: [`${name}-RunAsAdmin.exe`] },
		],
		releaseNotes: { releaseNotesUrl: changelog },
	};
});
