import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import ky from 'ky';

// Launchpad redirects each release file to its permanent launchpadlibrarian.net URL, which winget-pkgs uses.
const resolve = async (url: string) => {
	const location = (await ky.head(url, { redirect: 'manual', throwHttpErrors: false })).headers.get('location');
	if (!location) throw new Error(`No redirect location found for ${url}`);
	return location;
};

export default defineShard(async () => {
	const {
		captures: { series, version },
	} = match(
		await ky('https://launchpad.net/nitroshare/+download').text(),
		/launchpad\.net\/nitroshare\/(?<series>[^/]+)\/(?<version>\d+(?:\.\d+)+)\/\+download\/nitroshare-\k<version>-windows-x86_64\.exe"/,
		'No Windows installer found on the NitroShare download page',
	);
	const base = `https://launchpad.net/nitroshare/${series}/${version}`;

	return {
		version: version!,
		urls: () =>
			Promise.all(['x86_64', 'x86'].map((arch) => resolve(`${base}/+download/nitroshare-${version}-windows-${arch}.exe`))),
		releaseNotes: { releaseNotesUrl: base },
	};
});
