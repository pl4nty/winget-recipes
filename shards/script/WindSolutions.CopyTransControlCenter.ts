import { defineShard } from 'anthelion';
import { komac } from 'anthelion/config';
import { match } from 'anthelion/helpers';
import ky from 'ky';

const installer = {
	url: 'https://www.copytrans.net/bin/Install_CopyTransControlCenter.exe',
	architecture: 'x64' as const,
};

export default defineShard(async () => {
	const state = (await ky.head(installer.url)).headers.get('etag');
	if (!state) throw new Error('No ETag header found');

	// The ProductVersion is 5.0.0.4; the vendor and winget-pkgs write that as 5.004.
	const { installers, versions } = await komac.analyzeInstaller(installer);
	const { groups } = match(
		versions.product ?? installers[0]?.versions.product,
		/^(\d+\.\d\.\d\.\d)$/,
		'No ProductVersion like 5.0.0.4 found',
	);
	const [major, ...rest] = groups[0].split('.');

	return {
		version: `${major}.${rest.join('')}`,
		urls: () => [installer],
		state,
		releaseNotes: { releaseNotesUrl: 'https://www.copytrans.net/support/installation-guide/' },
		replace: true,
	};
});
