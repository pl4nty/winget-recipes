import { defineShard } from 'anthelion';
import { compareVersions, match } from 'anthelion/helpers';

const base = 'https://desktopclient.ott.sky.com/skygodesktop';
const apps = [
	['GB', 'SkyGo'],
	['DE', 'SkyGo'],
	['IT', 'SkyGo'],
	['AT', 'SkyX'],
] as const;

// Sky's update API needs a client certificate and the download pages link unversioned installers,
// so read ProductVersion from the version resource at the start of each installer.
async function productVersion(country: string, app: string) {
	const response = await fetch(`${base}/${country}/${app}Installer.exe`, { headers: { range: 'bytes=0-1048575' } });
	if (response.status !== 206) throw new Error(`${country} installer returned ${response.status}`);
	const text = Buffer.from(await response.arrayBuffer()).toString('utf16le');
	return match(text, /ProductVersion\0+(\d+(?:\.\d+)+)/).groups[0];
}

export default defineShard(async () => {
	const versions = await Promise.all(apps.map(([country, app]) => productVersion(country, app)));
	// Countries update on different days. The oldest of their versions is available in all of them.
	const version = versions.sort(compareVersions)[0]!;
	const short = version.replace(/\.0$/, '');
	return {
		version,
		urls: () => apps.map(([country, app]) => `${base}/${country}/production/${short}/${app}_production_${short}_${country.toLowerCase()}_production.exe`),
	};
});
