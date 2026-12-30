import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('RamSoft.DicomProxy', (version) => [
	`https://software.ramsoft.com/dicomproxy/DICOM-PROXY-${version}.EXE`,
]);
