import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import { sortVersions } from 'anthelion/strategies';

// realvnc.com blocks the bot, so read the newest release from the help center's release notes. The manifests use
// 7.20.0.14 for the installer's ProductVersion "7.20.0 (r14)", which is in the version resource at the end of the file.
export default defineShard(async () => {
	const { version: release } = await sortVersions({
		url: 'https://help.realvnc.com/api/v2/help_center/en-us/sections/26441349091101/articles.json?per_page=100&sort_by=created_at&sort_order=desc',
		regex: /"title":"RealVNC Server (?:[\d.]+ ?\/ ?)?(\d+(?:\.\d+)+)"/,
	});
	const url = `https://downloads.realvnc.com/download/file/vnc.files/VNC-Server-${release}-Windows.exe`;
	const response = await fetch(url, { headers: { range: 'bytes=-1048576' } });
	if (response.status !== 206) throw new Error(`${url} returned ${response.status}`);
	const {
		groups: [version, build],
	} = match(Buffer.from(await response.arrayBuffer()).toString('utf16le'), /ProductVersion\0+(\d+(?:\.\d+)+) \(r(\d+)\)/);
	return { version: `${version}.${build}`, urls: () => [url] };
});
