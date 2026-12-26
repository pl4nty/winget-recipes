import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// Upstream keeps the leading "v" in PackageVersion (v1.48.0), which JSON shards
// always strip, so the latest release tag is read from GitHub's redirect as is.
export default defineShard(async () => {
	const response = await fetch('https://github.com/hrzlgnm/mdns-tui-browser/releases/latest', {
		method: 'HEAD',
		redirect: 'manual',
	});
	const location = response.headers.get('location') ?? '';
	const {
		captures: { tag },
	} = match(location, /\/releases\/tag\/(?<tag>v\d+(?:\.\d+)+)$/, 'No stable mdns-tui-browser release found');

	return {
		version: tag,
		urls: () => [
			`https://github.com/hrzlgnm/mdns-tui-browser/releases/download/${tag}/mdns-tui-browser-${tag}-Windows-x86_64.zip`,
		],
		releaseNotes: { source: 'github', owner: 'hrzlgnm', repo: 'mdns-tui-browser', tag, cleanup: false },
	};
});
