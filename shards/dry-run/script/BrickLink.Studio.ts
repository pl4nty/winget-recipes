import { defineShard } from 'anthelion';

export default defineShard(async () => {
	// The patch log lists releases oldest first as "0 <version>" lines; a leading "-" marks one that is not out yet.
	// The "All-In-One Version" section after it belongs to another channel.
	const log = await fetch('https://studio.download.bricklink.info/Studio2.0/version_Patch_OpenBeta.txt').then((response) =>
		response.text(),
	);
	const [patches] = log.split(/^All-In-One Version/im);
	const version = [...patches.matchAll(/^0 (\d+(?:\.\d+)+_\d+)\s*$/gim)].at(-1)?.[1];
	if (!version) throw new Error('Studio version not found in the patch log');

	return {
		version,
		urls: () => [`https://studio.download.bricklink.info/Studio2.0/Archive/${version}/Studio+2.0.exe`],
	};
});
