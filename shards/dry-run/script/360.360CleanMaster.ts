import { defineShard } from 'anthelion';

// 360's update cabinet holds one MSZIP-compressed INI whose [360App1] section names the
// current installer version.
export default defineShard(async () => {
	const response = await fetch('https://ini.update.360safe.com/v3/360csaupd_manual.cab');
	if (!response.ok) throw new Error(`360 update cabinet returned ${response.status}`);
	const cab = new Uint8Array(await response.arrayBuffer());
	const view = new DataView(cab.buffer);
	if (view.getUint32(0, true) !== 0x4643534d) throw new Error('Not a cabinet file');
	// First CFFOLDER follows the 36-byte header; it points at the first CFDATA block.
	const dataOffset = view.getUint32(36, true);
	const compressedSize = view.getUint16(dataOffset + 4, true);
	// Skip the CFDATA header (8 bytes) and the MSZIP "CK" signature.
	const block = cab.subarray(dataOffset + 10, dataOffset + 8 + compressedSize);
	const ini = await new Response(new Blob([block]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
	const version = /\[360App1\][^[]*?^ver=(\d+(?:\.\d+)+)/im.exec(ini)?.[1];
	if (!version) throw new Error('360 Clean Master version not found');

	return {
		version,
		urls: () => ['https://down.360safe.com/360CleanMasterPC/Setup_360CleanMaster.exe'],
	};
});
