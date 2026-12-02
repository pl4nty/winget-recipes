import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// Upstream keeps the leading "v" in PackageVersion (v1.0), which JSON shards
// always strip, so the latest release tag is read from GitHub's redirect as is.
export default defineShard(async () => {
	const response = await fetch('https://github.com/FireBlade211/ClipboardEdit/releases/latest', { method: 'HEAD', redirect: 'manual' });
	const location = response.headers.get('location') ?? '';
	const {
		captures: { tag },
	} = match(location, /\/releases\/tag\/(?<tag>v\d+(?:\.\d+)+)$/, 'No stable ClipboardEdit release found');

	return {
		version: tag,
		urls: () => [`https://github.com/FireBlade211/ClipboardEdit/releases/download/${tag}/ClipboardEdit.zip`],
		releaseNotes: { source: 'github', owner: 'FireBlade211', repo: 'ClipboardEdit', tag, cleanup: false },
	};
});
