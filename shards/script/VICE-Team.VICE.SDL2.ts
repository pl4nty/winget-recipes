import { defineShard } from 'anthelion';
import { sourceforge } from 'anthelion/strategies';

// winget-pkgs files VICE under the SourceForge file version (3.10), but its GitHub release tag always has three parts (3.10.0).
export default defineShard(async () => {
	const { version } = await sourceforge({ project: 'vice-emu', file: 'SDL2VICE-{version}-win64.zip' });
	const tag = version.split('.').length === 2 ? `${version}.0` : version;

	return {
		version,
		urls: () => [`https://github.com/VICE-Team/svn-mirror/releases/download/${tag}/SDL2VICE-${version}-win64.zip`],
	};
});
