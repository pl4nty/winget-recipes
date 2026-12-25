import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { match } from 'anthelion/helpers';
import ky from 'ky';

const installer = { url: 'https://pstrotator.com/ANT/PstRotator.exe', architecture: 'x86' as const };

export default defineShard(async () => {
	const state = (await ky.head(installer.url)).headers.get('last-modified');
	if (!state) throw new Error('No Last-Modified header found');

	// The installer has no version resource or DisplayVersion; only its DisplayName has the version ("PstRotator 17.87").
	const { installers } = await komac.analyzeInstaller(installer);
	const displayName = installers.flatMap((i) => i.appsAndFeaturesEntries).find((e) => e.displayName)?.displayName;
	const { groups } = match(displayName, /^PstRotator (\d+(?:\.\d+)+)$/, 'No version in the DisplayName');

	return {
		version: groups[0],
		urls: () => [installer],
		state,
		replace: true,
	};
});
