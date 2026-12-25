import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const architectures = { x86: 'x86', arm64: 'arm64', x64: 'amd64' } as const;

// The Remote Tools are not rebuilt for every Visual Studio update, so the channel version can be newer than
// the installer. Its ProductVersion (18.0.12510.0) holds the build number, and the release it shipped with
// is the first Stable release with that build number or a higher one (18.13.1 is 12511.8).
export default defineShard(async () => {
	const installers = await Promise.all(
		Object.entries(architectures).map(async ([architecture, name]) => {
			const { url } = await fetch(`https://aka.ms/vs/18/release/RemoteTools.${name}ret.enu.exe`, { method: 'HEAD' });
			return { url, architecture: architecture as keyof typeof architectures };
		}),
	);

	// The version resource is at the start of the file, so the whole installer is not needed.
	const head = await fetch(installers[0]!.url, { headers: { range: 'bytes=0-2097151' } });
	const resource = Buffer.from(await head.arrayBuffer()).toString('utf16le');
	const build = Number(match(resource, /ProductVersion\0+18\.0\.(\d+)\.\d+/, 'No ProductVersion found').groups[0]);

	const history = await fetch('https://learn.microsoft.com/en-us/visualstudio/releases/2026/release-history');
	const release = [
		...(await history.text()).matchAll(
			/<td>Stable<\/td>\s*<td>(18\.\d+\.\d+)<\/td>(?:(?!<\/tr>)[\s\S])*?<td>(\d+)\.\d+<\/td>\s*<\/tr>/g,
		),
	]
		.map(([, version, number]) => ({ version: version!, build: Number(number) }))
		.filter((release) => release.build >= build)
		.sort((a, b) => a.build - b.build)[0];
	if (!release) throw new Error(`No Visual Studio release found for build ${build}`);

	return { version: release.version, urls: () => installers };
});
