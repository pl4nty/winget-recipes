import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { match } from 'anthelion/helpers';
import ky from 'ky';

const installer = { url: 'https://www.qsl.net/yo3dmu/ANT/PstRotatorAz.exe', architecture: 'x86' as const };

export default defineShard(async () => {
	const state = (await ky.head(installer.url)).headers.get('etag');
	if (!state) throw new Error('No ETag header found');

	// The installer has no version resource or DisplayVersion; only its DisplayName has the version ("PstRotatorAz 15.18").
	const { installers } = await komac.analyzeInstaller(installer);
	const displayName = installers.flatMap((i) => i.appsAndFeaturesEntries).find((e) => e.displayName)?.displayName;
	const { groups } = match(displayName, /^PstRotatorAz (\d+(?:\.\d+)+)$/, 'No version in the DisplayName');

	return {
		version: groups[0],
		urls: () => [installer],
		state,
		releaseNotes: { releaseNotesUrl: 'https://www.qsl.net/yo3dmu/index_Page346.htm' },
		replace: true,
	};
});
