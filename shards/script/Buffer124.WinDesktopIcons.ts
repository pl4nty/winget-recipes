import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// Upstream keeps the leading "v" in PackageVersion (v1.0.0), which JSON shards
// always strip, so the latest release tag is read from GitHub's redirect as is.
export default defineShard(async () => {
	const response = await fetch('https://github.com/Buffer124/win-desktop-icons/releases/latest', { method: 'HEAD', redirect: 'manual' });
	const location = response.headers.get('location') ?? '';
	const {
		captures: { tag },
	} = match(location, /\/releases\/tag\/(?<tag>v\d+(?:\.\d+)+)$/, 'No stable win-desktop-icons release found');

	return {
		version: tag,
		urls: () => [{ url: `https://github.com/Buffer124/win-desktop-icons/releases/download/${tag}/show-icons.exe`, architecture: 'x64' }],
		releaseNotes: { releaseNotesUrl: `https://github.com/Buffer124/win-desktop-icons/releases/tag/${tag}` },
	};
});
