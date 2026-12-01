import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import ky from 'ky';

// The release notes page lists every build of the version, newest first, each under a
// "Version x.y Build n" heading. Only the newest build's section becomes the release notes.
async function newestBuildNotes(url: string) {
	const page = await ky(url, { timeout: 60_000 }).text();
	const heading = /<h1[^>]*>\s*<span[^>]*>Version \d+\.\d+ Build \d+[\s\S]*?<\/h1>/;
	const first = heading.exec(page);
	if (!first) {
		throw new Error('No "Version x.y Build n" heading on the SDR-Radio release notes page');
	}
	const start = first.index + first[0].length;
	const next = page.indexOf('<h1', start);
	return page.slice(start, next === -1 ? undefined : next);
}

// The "Release" section of the download page (before the "Beta" section) lists the current
// release. The manifests use only its 64-bit zip on the site's webhost, not the Dropbox exes.
export default defineShard(async () => {
	const page = await ky('https://www.sdr-radio.com/download', {
		timeout: 60_000,
	}).text();
	const start = page.indexOf('id="Release"');
	const end = page.indexOf('id="Beta"', start);
	if (start === -1) {
		throw new Error('Release section not found on the SDR-Radio download page');
	}
	const section = page.slice(start, end === -1 ? undefined : end);

	const {
		captures: { zip, version },
	} = match(
		section,
		/href="(?<zip>https:\/\/irp\.cdn-website\.com\/[^"]+\/SDR-Radio(?: |%20)V(?<version>\d+\.\d+)[^"]*64-bit[^"]*\.zip)"/,
		'64-bit release zip not found',
	);
	const {
		captures: { notes },
	} = match(section, /href="(?<notes>\/v\d+-\d+-release-notes)"/, 'Release notes link not found');

	const releaseNotesUrl = `https://www.sdr-radio.com${notes}`;

	return {
		version: version!,
		urls: () => [
			{ url: encodeURI(decodeURI(zip!)), architecture: 'x64' as const },
		],
		releaseNotes: {
			source: 'html',
			sourceUrl: `data:text/html,${encodeURIComponent(await newestBuildNotes(releaseNotesUrl))}`,
			releaseNotesUrl,
			cleanup: false,
		},
	};
});
